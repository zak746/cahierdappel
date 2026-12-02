/**
 * Contrôle des pages générées — Cahier d'Appel.
 *
 *   node build/validate-site.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const ignored = new Set(['.git', 'dist', 'node_modules', 'tmp']);
const htmlFiles = [];
const failures = [];

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory() && ignored.has(entry.name)) continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(fullPath);
    else if (entry.name.endsWith('.html')) htmlFiles.push(fullPath);
  }
}

function targetFor(urlPath) {
  const clean = decodeURIComponent(urlPath.split(/[?#]/)[0]).replace(/^\/+/, '');
  if (!clean) return path.join(root, 'index.html');
  if (path.extname(clean)) return path.join(root, clean);
  return path.join(root, clean, 'index.html');
}

function urlPathForFile(relative) {
  if (relative === 'index.html') return '/';
  if (relative.endsWith('/index.html')) return '/' + relative.slice(0, -'index.html'.length);
  return '/' + relative;
}

walk(root);

let checkedReferences = 0;
let checkedInlineScripts = 0;
let checkedQuestions = 0;
let checkedJsonLd = 0;
const missing = new Set();
const titres = new Map();
const descriptions = new Map();
const h1s = new Map();
const incomingLinks = new Map();

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const relative = path.relative(root, file).replaceAll('\\', '/');
  const pageUrlPath = urlPathForFile(relative);

  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1Matches.length !== 1) failures.push(`${relative}: ${h1Matches.length} balise(s) h1`);
  else {
    const h1Text = h1Matches[0][1].replace(/<[^>]+>/g, '').trim();
    h1s.set(h1Text, [...(h1s.get(h1Text) || []), relative]);
  }
  if (!/<meta\s+name="viewport"/i.test(html)) failures.push(`${relative}: viewport absent`);
  if (!/rel="canonical"/i.test(html)) failures.push(`${relative}: canonical absent`);

  const titre = (html.match(/<title>([^<]*)<\/title>/i) || [, ''])[1];
  const description = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [, ''])[1];
  if (titre.length < 8) failures.push(`${relative}: titre HTML absent`);
  if (titre.length > 60) failures.push(`${relative}: titre de ${titre.length} caractères (max 60)`);
  if (!description) failures.push(`${relative}: description absente`);
  else if (description.length > 160) failures.push(`${relative}: description de ${description.length} caractères (max 160)`);
  if (titre) titres.set(titre, [...(titres.get(titre) || []), relative]);
  if (description) descriptions.set(description, [...(descriptions.get(description) || []), relative]);

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  if (new Set(ids).size !== ids.length) failures.push(`${relative}: identifiant HTML dupliqué`);

  const imagesSansDimension = [...html.matchAll(/<img\b([^>]*)>/gi)]
    .filter((m) => !/\bwidth\s*=/i.test(m[1]) || !/\bheight\s*=/i.test(m[1])).length;
  if (imagesSansDimension) failures.push(`${relative}: ${imagesSansDimension} image(s) sans width/height`);

  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attributes = match[1];
    if (/\bsrc\s*=/i.test(attributes)) continue;
    if (/\btype\s*=\s*["']application\/ld\+json["']/i.test(attributes)) {
      checkedJsonLd += 1;
      let donnees;
      try {
        donnees = JSON.parse(match[2]);
      } catch (error) {
        failures.push(`${relative}: données structurées illisibles (${error.message})`);
        continue;
      }
      if (donnees['@type'] === 'FAQPage') {
        for (const question of donnees.mainEntity || []) {
          checkedQuestions += 1;
          if (!html.includes(question.name)) {
            failures.push(`${relative}: question balisée absente du texte visible — « ${question.name.slice(0, 50)}… »`);
          }
        }
      }
      continue;
    }
    checkedInlineScripts += 1;
    try {
      new Function(match[2]);
    } catch (error) {
      failures.push(`${relative}: script inline invalide (${error.message})`);
    }
  }

  for (const match of html.matchAll(/\s(?:href|src)="(\/[^"#]*)"/g)) {
    const reference = match[1];
    if (reference.includes("'") || reference.includes('+')) continue;
    checkedReferences += 1;
    if (!fs.existsSync(targetFor(reference))) missing.add(`${relative} -> ${reference}`);
    else if (reference !== pageUrlPath && !path.extname(reference.split(/[?#]/)[0])) {
      incomingLinks.set(reference, (incomingLinks.get(reference) || 0) + 1);
    }
  }
}

for (const item of missing) failures.push(`Référence interne absente: ${item}`);

for (const [valeur, pages] of titres) {
  if (pages.length > 1) failures.push(`Titre dupliqué sur ${pages.length} pages: « ${valeur.slice(0, 50)}… » (${pages.join(', ')})`);
}
for (const [valeur, pages] of descriptions) {
  if (pages.length > 1) failures.push(`Description dupliquée sur ${pages.length} pages: ${pages.join(', ')}`);
}
for (const [valeur, pages] of h1s) {
  if (pages.length > 1) failures.push(`H1 dupliqué sur ${pages.length} pages: « ${valeur.slice(0, 50)}… » (${pages.join(', ')})`);
}

/* Contrôle des pages orphelines (hors 404.html) */
for (const file of htmlFiles) {
  const relative = path.relative(root, file).replaceAll('\\', '/');
  if (relative === '404.html') continue;
  const p = urlPathForFile(relative);
  if ((incomingLinks.get(p) || 0) === 0) {
    failures.push(`Page orpheline (0 lien interne entrant): ${p}`);
  }
}

/* Contrôle du sitemap.xml */
const sitemapPath = path.join(root, 'sitemap.xml');
let sitemapUrls = 0;
if (!fs.existsSync(sitemapPath)) {
  failures.push('sitemap.xml absent');
} else {
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  sitemapUrls = locs.length;
  for (const loc of locs) {
    const u = new URL(loc);
    if (!fs.existsSync(targetFor(u.pathname))) {
      failures.push(`URL du sitemap introuvable sur disque: ${loc}`);
    }
  }
}

const cssPath = path.join(root, 'assets', 'site.css');
if (fs.existsSync(cssPath)) {
  const css = fs.readFileSync(cssPath, 'utf8');
  const ouvrantes = (css.match(/{/g) || []).length;
  const fermantes = (css.match(/}/g) || []).length;
  if (ouvrantes !== fermantes) failures.push(`assets/site.css: ${ouvrantes} accolades ouvrantes pour ${fermantes} fermantes`);
  for (const match of css.matchAll(/url\(['"]?(\/[^)'"?#]+)['"]?\)/g)) {
    checkedReferences += 1;
    if (!fs.existsSync(targetFor(match[1]))) failures.push(`Asset CSS absent: ${match[1]}`);
  }
}

console.log(JSON.stringify({
  htmlPages: htmlFiles.length,
  sitemapUrls,
  checkedReferences,
  checkedInlineScripts,
  checkedJsonLd,
  checkedQuestions,
  missingReferences: missing.size,
  failures,
}, null, 2));

if (failures.length) process.exitCode = 1;
