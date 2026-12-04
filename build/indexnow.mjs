#!/usr/bin/env node
/**
 * IndexNow incrémental — script commun à tous les sites (copie identique dans chaque dépôt :
 * fiches-malines, cahierdappel, lesmotsfleches, ergotested). Node ≥ 18, aucune dépendance.
 *
 * Principe : le site en ligne sert de référence. Après chaque déploiement (et chaque jour en filet de sécurité),
 * le script lit le sitemap public, télécharge chaque page, calcule l'empreinte de son contenu textuel principal
 * (<main> ou <body>, sans scripts ni styles) et ne signale à IndexNow que :
 *   - les URL nouvelles (absentes de l'état précédent) ;
 *   - les URL dont le contenu textuel a changé ;
 *   - les URL retirées du sitemap ou passées en 404/410 (une seule fois).
 * Une URL inchangée n'est jamais renvoyée. L'état n'est mis à jour que pour les URL acceptées par IndexNow.
 *
 * Usage :
 *   node scripts/indexnow.mjs --host exemple.fr --key <clé> [--sitemap URL] [--etat .indexnow/etat.json]
 *                             [--simulation] [--initialiser]
 *   Variables équivalentes : INDEXNOW_HOST, INDEXNOW_KEY, INDEXNOW_SITEMAP, INDEXNOW_ETAT.
 *   --simulation  : calcule et affiche ce qui serait envoyé, sans rien envoyer ni écrire.
 *   --initialiser : enregistre l'état actuel sans rien envoyer (site déjà signalé auparavant).
 *
 * Nouveau site : générer une clé (32 caractères hexadécimaux), publier <clé>.txt à la racine (contenu = la clé),
 * copier ce script et le workflow .github/workflows/indexnow.yml, renseigner host et key.
 */
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, renameSync, writeFileSync, existsSync, appendFileSync } from 'node:fs';
import { dirname } from 'node:path';

const args = process.argv.slice(2);
const opt = (nom, env) => {
  const i = args.indexOf(`--${nom}`);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : process.env[env];
};
const drapeau = (nom) => args.includes(`--${nom}`);

const HOTE = opt('host', 'INDEXNOW_HOST');
const CLE = opt('key', 'INDEXNOW_KEY');
const SITEMAP = opt('sitemap', 'INDEXNOW_SITEMAP') || `https://${HOTE}/sitemap.xml`;
const FICHIER_ETAT = opt('etat', 'INDEXNOW_ETAT') || '.indexnow/etat.json';
const SIMULATION = drapeau('simulation');
const INITIALISER = drapeau('initialiser');
const API = 'https://api.indexnow.org/indexnow';
const UA = `IndexNowSync/1.0 (+https://${HOTE}/)`;
const LOT_MAX = 10000; // limite IndexNow par requête

if (!HOTE || !CLE || !/^[a-zA-Z0-9-]{8,128}$/.test(CLE)) {
  console.error('Paramètres manquants : --host et --key (8 à 128 caractères a-z, A-Z, 0-9, -).');
  process.exit(2);
}

const attendre = (ms) => new Promise((r) => setTimeout(r, ms));

async function telecharger(url, { essais = 3, delai = 2000 } = {}) {
  for (let n = 1; ; n++) {
    try {
      const rep = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'manual', signal: AbortSignal.timeout(20000) });
      if (rep.status >= 500 && n < essais) throw new Error(`HTTP ${rep.status}`);
      return { statut: rep.status, texte: rep.status === 200 ? await rep.text() : '' };
    } catch (e) {
      if (n >= essais) return { statut: 0, texte: '', erreur: String(e.message || e) };
      await attendre(delai * n);
    }
  }
}

/** Empreinte du contenu utile : titre, description, canonical et texte de <main> (ou <body>). */
function empreinte(html) {
  const meta = (re) => (html.match(re) || [])[1] || '';
  const titre = meta(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const description = meta(/<meta\s+name=["']description["']\s+content=["']([^"']*)/i);
  const canonical = meta(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)/i);
  const robots = meta(/<meta\s+name=["']robots["']\s+content=["']([^"']*)/i);
  let corps = (html.match(/<main[\s>][\s\S]*<\/main>/i) || html.match(/<body[\s>][\s\S]*<\/body>/i) || [html])[0];
  corps = corps
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|template|svg)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<img\b[^>]*\balt=["']([^"']*)["'][^>]*>/gi, ' [img:$1] ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return createHash('sha256').update([titre, description, canonical, robots, corps].join('\n')).digest('hex').slice(0, 24);
}

async function lireSitemap(url, vus = new Set()) {
  if (vus.has(url)) return [];
  vus.add(url);
  const { statut, texte } = await telecharger(url);
  if (statut !== 200) throw new Error(`Sitemap illisible (${statut}) : ${url}`);
  const locs = [...texte.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, '&'));
  if (/<sitemapindex[\s>]/i.test(texte)) {
    const enfants = [];
    for (const l of locs) enfants.push(...(await lireSitemap(l, vus)));
    return enfants;
  }
  return locs;
}

async function enParallele(elements, travail, n = 4) {
  const resultats = new Array(elements.length);
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < elements.length) {
      const k = i++;
      resultats[k] = await travail(elements[k]);
    }
  }));
  return resultats;
}

async function soumettre(urls) {
  const acceptees = [];
  for (let d = 0; d < urls.length; d += LOT_MAX) {
    const lot = urls.slice(d, d + LOT_MAX);
    const corps = JSON.stringify({ host: HOTE, key: CLE, keyLocation: `https://${HOTE}/${CLE}.txt`, urlList: lot });
    for (let essai = 1; ; essai++) {
      let statut = 0;
      let detail;
      try {
        const rep = await fetch(API, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json; charset=utf-8', 'User-Agent': UA },
          body: corps,
          signal: AbortSignal.timeout(30000),
        });
        statut = rep.status;
        if (statut === 200 || statut === 202) {
          console.log(`IndexNow : lot de ${lot.length} URL accepté (HTTP ${statut}).`);
          acceptees.push(...lot);
          break;
        }
        if (statut === 429) {
          const pause = Number(rep.headers.get('retry-after')) * 1000 || 30000 * essai;
          if (essai < 4) { console.warn(`IndexNow : quota atteint (429), nouvel essai dans ${pause / 1000} s.`); await attendre(pause); continue; }
        } else if (statut >= 500 && essai < 4) { await attendre(10000 * essai); continue; }
        detail = (await rep.text()).slice(0, 300);
      } catch (e) {
        detail = String(e.message || e);
        if (essai < 4) { await attendre(10000 * essai); continue; }
      }
      const raisons = { 400: 'requête invalide', 403: 'clé non valide ou fichier de clé introuvable', 422: 'URL hors domaine ou clé incohérente', 429: 'trop de requêtes' };
      console.error(`IndexNow : échec du lot (HTTP ${statut} ${raisons[statut] || ''}) ${detail}`);
      break;
    }
  }
  return acceptees;
}

function resumeGithub(lignes) {
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, lignes.join('\n') + '\n');
}

// ------------------------------------------------------------------------------------------------ exécution
const cle = await telecharger(`https://${HOTE}/${CLE}.txt`);
if (cle.statut !== 200 || cle.texte.trim() !== CLE) {
  console.error(`Fichier de clé absent ou incorrect : https://${HOTE}/${CLE}.txt (HTTP ${cle.statut}). Rien n'est envoyé.`);
  process.exit(1);
}

const etat = existsSync(FICHIER_ETAT) ? JSON.parse(readFileSync(FICHIER_ETAT, 'utf8')) : { urls: {} };
const premierPassage = Object.keys(etat.urls).length === 0;
const urlsSitemap = [...new Set(await lireSitemap(SITEMAP))].filter((u) => {
  try { return new URL(u).hostname === HOTE; } catch { return false; }
});
if (urlsSitemap.length === 0) { console.error('Sitemap vide : rien à faire.'); process.exit(1); }

const pages = await enParallele(urlsSitemap, async (url) => {
  const r = await telecharger(url);
  return { url, statut: r.statut, h: r.statut === 200 ? empreinte(r.texte) : `HTTP${r.statut}` };
});

const aujourdhui = new Date().toISOString().slice(0, 10);
const aEnvoyer = [];
const nouvelEtat = { urls: {} };
const compte = { nouvelles: 0, modifiees: 0, retirees: 0, inchangees: 0, injoignables: 0 };

for (const p of pages) {
  const avant = etat.urls[p.url];
  if (p.statut === 0 || p.statut >= 500) {
    compte.injoignables++;
    if (avant) nouvelEtat.urls[p.url] = avant; // on réessaiera au prochain passage
    continue;
  }
  if (avant && avant.h === p.h) { compte.inchangees++; nouvelEtat.urls[p.url] = avant; continue; }
  if (!avant) compte.nouvelles++; else if (p.statut === 404 || p.statut === 410) compte.retirees++; else compte.modifiees++;
  aEnvoyer.push(p.url);
  nouvelEtat.urls[p.url] = { h: p.h, d: aujourdhui, _attente: true };
}
for (const [url, avant] of Object.entries(etat.urls)) {
  if (nouvelEtat.urls[url]) continue;
  if (avant.h === 'RETIREE') continue; // déjà signalée comme retirée
  compte.retirees++;
  aEnvoyer.push(url);
  nouvelEtat.urls[url] = { h: 'RETIREE', d: aujourdhui, _attente: true };
}

const bilan = `${HOTE} : ${urlsSitemap.length} URL au sitemap — ${compte.nouvelles} nouvelles, ${compte.modifiees} modifiées, ` +
  `${compte.retirees} retirées, ${compte.inchangees} inchangées, ${compte.injoignables} injoignables.`;
console.log(bilan);
if (premierPassage) console.log('Premier passage : aucun état précédent, toutes les URL publiques sont signalées une fois.');

let acceptees = [];
if (SIMULATION) {
  console.log(`Simulation : ${aEnvoyer.length} URL seraient envoyées.`);
  aEnvoyer.slice(0, 20).forEach((u) => console.log('  ' + u));
  process.exit(0);
} else if (INITIALISER) {
  acceptees = aEnvoyer;
  console.log('Initialisation : état enregistré sans envoi.');
} else if (aEnvoyer.length) {
  acceptees = await soumettre(aEnvoyer);
} else {
  console.log('Rien de nouveau : aucune requête envoyée.');
}

const ok = new Set(acceptees);
for (const url of aEnvoyer) {
  if (ok.has(url)) delete nouvelEtat.urls[url]._attente;
  else if (etat.urls[url]) nouvelEtat.urls[url] = etat.urls[url];
  else delete nouvelEtat.urls[url];
}
nouvelEtat.maj = new Date().toISOString();
nouvelEtat.hote = HOTE;
mkdirSync(dirname(FICHIER_ETAT), { recursive: true });
writeFileSync(FICHIER_ETAT + '.tmp', JSON.stringify(nouvelEtat, null, 0));
renameSync(FICHIER_ETAT + '.tmp', FICHIER_ETAT);

resumeGithub([`### IndexNow`, bilan, `Envoyées et acceptées : ${acceptees.length} / ${aEnvoyer.length}`]);
if (acceptees.length < aEnvoyer.length) {
  console.error(`${aEnvoyer.length - acceptees.length} URL non acceptées : elles seront renvoyées au prochain passage.`);
  process.exit(1);
}
