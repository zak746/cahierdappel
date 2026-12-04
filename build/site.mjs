import { aLireAussi } from './contenu-plus.mjs';
/** Configuration commune + gabarit des pages statiques — Cahier d'Appel. */

export const SITE = {
  origin: 'https://cahierdappel.fr',
  nom: 'Cahier d’Appel',
  nomLong: 'Cahier d’Appel — calcul des statistiques de présence',
  langue: 'fr',
  auteur: 'Cahier d’Appel',
  dateMaj: '2026-12-02'
};

export const url = (p = '/') => SITE.origin + p;
export const BUILD_ID = Date.now().toString(36);

export function slugify(s) {
  return String(s)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export { CSS } from './site-css.mjs';

const NAV = [
  ['/', 'Calculateur'],
  ['/par-eleve/', 'Par élève'],
  ['/registre-appel-imprimer/', 'À imprimer'],
  ['/cahier-appel-excel/', 'Excel'],
  ['/remplir-cahier-appel/', 'Guides'],
  ['/absenteisme-scolaire/', 'Absentéisme']
];

const NAV_GROUPES = {
  '/remplir-cahier-appel/': ['/remplir-cahier-appel/', '/formule-cahier-appel/', '/calcul-registre-appel/', '/cahier-appel-maternelle/', '/interpreter-taux-presence/', '/statistiques-annee/'],
  '/absenteisme-scolaire/': ['/absenteisme-scolaire/', '/signalement-absenteisme-scolaire/', '/justificatif-absence-ecole/', '/taux-absenteisme-scolaire/', '/billet-de-retard-ecole/'],
  '/registre-appel-imprimer/': ['/registre-appel-imprimer/', '/cahier-appel-en-ligne/']
};

function navHtml(pathCourant) {
  const liens = NAV.map(([href, nom]) => {
    const groupe = NAV_GROUPES[href];
    const actif = href === pathCourant || (groupe && groupe.includes(pathCourant));
    return `<a href="${href}"${actif ? ' class="site-nav-current" aria-current="page"' : ''}>${nom}</a>`;
  }).join('\n        ');
  return `<div class="site-nav-row">
      <a class="site-brand" href="/">Cahier <span>d’Appel</span></a>
      <div class="site-nav-sep"></div>
      <nav class="site-nav" id="site-nav" aria-label="Navigation principale">
        ${liens}
      </nav>
      ${BOUTON_THEME}
      ${BOUTON_MENU}
    </div>`;
}

export const BOUTON_MENU = `<button class="nav-burger" id="nav-burger" type="button"
        aria-expanded="false" aria-controls="site-nav" aria-label="Ouvrir le menu">
        <svg class="ouvrir" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        <svg class="fermer" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>`;

export const SCRIPT_MENU = `<script>
document.addEventListener('click', function (e) {
  var b = document.getElementById('nav-burger');
  var nav = document.getElementById('site-nav');
  if (!b || !nav) return;
  if (e.target.closest('#nav-burger')) {
    var ouvert = nav.classList.toggle('ouvert');
    b.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
    b.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
    return;
  }
  if (nav.classList.contains('ouvert') && !e.target.closest('#site-nav')) {
    nav.classList.remove('ouvert');
    b.setAttribute('aria-expanded', 'false');
  }
});
</script>`;

export const BOUTON_THEME = `<button class="theme-toggle" id="theme-toggle" type="button"
        aria-label="Basculer entre le thème clair et sombre" title="Thème clair / sombre">
        <svg class="soleil" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
        <svg class="lune" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
      </button>`;

export const PUB = { client: 'ca-pub-5665574369534333', slotGauche: '', slotDroite: '' };
const pubActive = () => Boolean(PUB.client && PUB.slotGauche && PUB.slotDroite);

export const PUB_HTML = !pubActive() ? '' : ['gauche', 'droite'].map((cote) => {
  const slot = cote === 'gauche' ? PUB.slotGauche : PUB.slotDroite;
  return `<aside class="pub pub-${cote}" aria-hidden="true" data-nosnippet>
  <span class="pub-etiquette">Publicité</span>
  <ins class="adsbygoogle" style="display:inline-block;width:160px;height:600px"
       data-ad-client="${PUB.client}" data-ad-slot="${slot}"></ins>
</aside>`;
}).join('\n');

export const SCRIPT_ADSENSE = PUB.client
  ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${PUB.client}" crossorigin="anonymous"></script>`
  : '';

export const CONSENTEMENT_HTML = '';

export const SCRIPT_CONSENTEMENT = `<script>
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('#rouvrir-consentement, [data-rouvrir-consent]');
  if (!a) return;
  e.preventDefault();
  window.googlefc = window.googlefc || {};
  window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
  window.googlefc.callbackQueue.push(function () { window.googlefc.showRevocationMessage(); });
});
</script>`;

export const SCRIPT_PUB = '';

export const SCRIPT_THEME_INLINE =
  `<script>(function(){try{var t=localStorage.getItem('cahierdappel-theme');` +
  `if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t);}catch(e){}})();</script>`;

export const SCRIPT_THEME = `<script>
document.addEventListener('click', function (e) {
  if (!e.target.closest || !e.target.closest('#theme-toggle')) return;
  var r = document.documentElement;
  var sombreActuel = r.getAttribute('data-theme')
    ? r.getAttribute('data-theme') === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  var suivant = sombreActuel ? 'light' : 'dark';
  r.setAttribute('data-theme', suivant);
  try { localStorage.setItem('cahierdappel-theme', suivant); } catch (err) {}
});
</script>`;

export function articleJsonLd({ path, headline, description, datePublished = '2026-08-13', dateModified = SITE.dateMaj }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    inLanguage: 'fr',
    datePublished,
    dateModified,
    author: { '@type': 'Organization', name: SITE.nom, url: `${SITE.origin}/a-propos/` },
    publisher: { '@type': 'Organization', name: SITE.nom, url: `${SITE.origin}/` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url(path) },
    image: url('/assets/og-cahierdappel.png')
  };
}

export function outilJsonLd({ path, name, description, features = [] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url: url(path),
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Tout navigateur web',
    inLanguage: 'fr',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }
  };
  if (features.length) data.featureList = features;
  return data;
}

function breadcrumbHtml(crumbs) {
  if (!crumbs?.length) return '';
  const items = crumbs
    .map((c, i) =>
      i === crumbs.length - 1
        ? `<li aria-current="page">${c.nom}</li>`
        : `<li><a href="${c.href}">${c.nom}</a></li>`
    )
    .join('');
  return `<nav class="crumb" aria-label="Fil d’Ariane"><ol>${items}</ol></nav>`;
}

function breadcrumbJsonLd(crumbs) {
  if (!crumbs?.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.nom,
      item: url(c.href)
    }))
  };
}

export function layout(o) {
  const canonical = url(o.path);
  const jsonLd = [breadcrumbJsonLd(o.crumbs), ...(o.jsonLd || [])].filter(Boolean);
  const ld = jsonLd
    .map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`)
    .join('\n');

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${o.title}</title>
<meta name="description" content="${o.description}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="${o.robots || 'index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1'}">
<meta name="author" content="${SITE.auteur}">
<meta property="og:type" content="${o.ogType || 'website'}">
<meta property="og:site_name" content="${SITE.nomLong}">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${o.title}">
<meta property="og:description" content="${o.description}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${url('/assets/og-cahierdappel.png')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${o.title}">
<meta name="twitter:description" content="${o.description}">
<meta name="twitter:image" content="${url('/assets/og-cahierdappel.png')}">
<meta name="theme-color" content="#f5f5f7">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap">
<link rel="stylesheet" href="/assets/site.css?v=${BUILD_ID}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
${SCRIPT_THEME_INLINE}
${SCRIPT_ADSENSE}
${ld}
</head>
<body>
<a class="skip" href="#contenu">Aller au contenu</a>
${CONSENTEMENT_HTML}
${PUB_HTML}
<div class="shell">
<header class="site">
  ${navHtml(o.path)}
</header>
</div>
<div class="shell shell-main">
<main class="site" id="contenu">
${breadcrumbHtml(o.crumbs)}
${o.body}
${aLireAussi(o.path)}
</main>
</div>
<div class="shell">
<footer class="site">
    <div class="cols">
      <div>
        <h2>Calculateurs</h2>
        <ul>
          <li><a href="/">Calcul classe entière</a></li>
          <li><a href="/par-eleve/">Suivi par élève</a></li>
          <li><a href="/statistiques-annee/">Statistiques de l’année</a></li>
          <li><a href="/taux-absenteisme-scolaire/">Taux d’absentéisme DEPP</a></li>
          <li><a href="/cahier-appel-maternelle/">Calculateur maternelle (PS)</a></li>
        </ul>
      </div>
      <div>
        <h2>Modèles &amp; outils</h2>
        <ul>
          <li><a href="/registre-appel-imprimer/">Registre et feuille à imprimer</a></li>
          <li><a href="/cahier-appel-excel/">Cahier d’appel Excel gratuit</a></li>
          <li><a href="/cahier-appel-en-ligne/">Cahier d’appel en ligne</a></li>
          <li><a href="/billet-de-retard-ecole/">Billets de retard à imprimer</a></li>
          <li><a href="/justificatif-absence-ecole/">Générateur mot d’absence</a></li>
        </ul>
      </div>
      <div>
        <h2>Guides pratiques</h2>
        <ul>
          <li><a href="/formule-cahier-appel/">La formule officielle</a></li>
          <li><a href="/remplir-cahier-appel/">Remplir le cahier d’appel</a></li>
          <li><a href="/calcul-registre-appel/">Arrêter le registre journalier</a></li>
          <li><a href="/interpreter-taux-presence/">Interpréter le taux de présence</a></li>
          <li><a href="/absenteisme-scolaire/">Seuil des 4 demi-journées</a></li>
          <li><a href="/signalement-absenteisme-scolaire/">Signalement à l’inspection</a></li>
        </ul>
      </div>
      <div>
        <h2>Le site</h2>
        <ul>
          <li><a href="/a-propos/">À propos &amp; méthodologie</a></li>
          <li><a href="/mentions-legales/">Mentions légales</a></li>
          <li><a href="/mentions-legales/#contact">Contact</a></li>
          <li><a href="/confidentialite/">Confidentialité</a></li>
          <li><a href="#" data-rouvrir-consent>Gérer mes cookies</a></li>
        </ul>
      </div>
    </div>
    <p class="legal">© ${new Date().getFullYear()} ${SITE.nomLong} — Outil indépendant, non affilié à
    l’Éducation nationale. Aucune donnée de classe n’est envoyée sur un serveur. Vérifiez toujours vos résultats
    face aux consignes de votre académie avant un envoi officiel.</p>
</footer>
</div>
${SCRIPT_THEME}
${SCRIPT_MENU}
${SCRIPT_CONSENTEMENT}
${SCRIPT_PUB}
</body>
</html>`;
}
