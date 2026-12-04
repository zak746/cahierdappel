/**
 * Générateur statique — Cahier d'Appel.
 *
 *   node build/generate.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PLUS } from './contenu-plus.mjs';
import { SITE, url, layout, CSS, articleJsonLd, outilJsonLd } from './site.mjs';
import {
  pageExcel,
  pageMaternelle,
  pageJustificatif,
  pageSignalement,
  pageEnLigne,
  pageBilletRetard,
  pageTauxAbsenteisme,
  pageAPropos
} from './pages-nouvelles.mjs';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const OUT = ROOT;

function ecrire(relPath, html) {
  const dest = path.join(OUT, relPath, 'index.html');
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html, 'utf8');
}

/* ================= FAQ par page (schema.org FAQPage) ================= */
const FAQ_PAR_PAGE = {
  accueil: [
    {
      q: 'Comment calculer le pourcentage de présence dans le cahier d’appel ?',
      r: 'On divise le nombre de demi-journées de présence réelle par le nombre de demi-journées possibles (nombre d’élèves × nombre de demi-journées de la période), puis on multiplie par 100. On peut aussi faire 100 − le pourcentage d’absence.'
    },
    {
      q: 'Comment calculer le pourcentage d’absence dans le cahier d’appel ?',
      r: 'On divise le nombre total de demi-journées d’absence par le nombre de demi-journées possibles, puis on multiplie par 100. Une journée d’absence complète compte pour 2 demi-journées.'
    },
    {
      q: 'Qu’est-ce qu’une « demi-journée possible » ?',
      r: 'C’est le nombre d’élèves multiplié par le nombre de demi-journées de classe sur la période concernée (en général 2 demi-journées par jour complet d’école). C’est le nombre maximum théorique de présences si personne n’était absent.'
    },
    {
      q: 'Faut-il compter les retards comme des absences ?',
      r: 'Non : un retard n’est pas une demi-journée d’absence tant que l’élève est bien présent en classe ce jour-là. Seule une absence complète sur la demi-journée doit être comptée.'
    },
    {
      q: 'À quelle fréquence doit-on remplir ces statistiques ?',
      r: 'La plupart des académies demandent un calcul en fin de mois et un cumul en fin d’année scolaire. Utilisez l’outil « Statistiques de l’année » pour cumuler plusieurs périodes automatiquement.'
    },
    {
      q: 'Cahier d’appel ou registre d’appel : quelle différence ?',
      r: 'Aucune différence de fond : « registre d’appel » (ou registre d’appel journalier) est le terme administratif officiel, « cahier d’appel » est le nom courant employé par les enseignants. Le calcul du pourcentage de présence est exactement le même dans les deux cas.'
    }
  ],

  parEleve: [
    {
      q: 'Comment calculer le taux d’absence d’un seul élève ?',
      r: 'On divise ses demi-journées d’absence par le nombre de demi-journées de classe de la période, puis on multiplie par 100. Pour un élève seul, le dénominateur est simplement le nombre de demi-journées d’école de la période.'
    },
    {
      q: 'Pourquoi le pourcentage d’un élève diffère-t-il de celui de la classe ?',
      r: 'Le taux de la classe rapporte toutes les absences à l’effectif entier : une absence longue d’un seul élève y est diluée. Le taux individuel fait ressortir les situations que la moyenne de classe masque.'
    },
    {
      q: 'À partir de quel seuil individuel faut-il signaler un élève ?',
      r: 'Le signalement ne se déclenche pas sur un pourcentage mais sur un décompte : quatre demi-journées d’absence sans motif légitime dans le même mois. La colonne « Dont injustifiées » ci-dessus vous alerte automatiquement dès ce seuil.'
    },
    {
      q: 'Faut-il distinguer les absences justifiées des absences non justifiées ?',
      r: 'Oui pour la procédure administrative, qui ne considère que les absences sans motif légitime. Pour le taux de présence, on compte en général toutes les absences réelles.'
    },
    {
      q: 'Combien de demi-journées compter pour un élève arrivé en cours d’année ?',
      r: 'On ne compte que les demi-journées écoulées depuis son inscription. Compter la période entière gonflerait artificiellement son taux d’absence.'
    }
  ],

  statsAnnee: [
    {
      q: 'Comment cumuler les pourcentages de présence de plusieurs périodes ?',
      r: 'On n’additionne pas les pourcentages et on n’en fait pas la moyenne : cela fausse le résultat dès que les mois n’ont pas la même durée. On additionne les demi-journées d’absence d’un côté, les demi-journées possibles de l’autre, et on calcule un seul pourcentage sur ces totaux.'
    },
    {
      q: 'Pourquoi la moyenne des pourcentages mensuels est-elle fausse ?',
      r: 'Parce qu’elle donne le même poids à un mois court avec deux semaines de vacances qu’à un mois complet de quatre semaines. Seul le cumul pondéré des demi-journées donne le taux annuel exact.'
    },
    {
      q: 'Combien de demi-journées compte une année scolaire ?',
      r: 'En France, l’année scolaire compte 36 semaines, soit généralement autour de 288 demi-journées en semaine de 4 jours (144 jours) ou environ 324 demi-journées en semaine de 4,5 jours, moins les jours fériés. Saisissez vos chiffres mois par mois pour rester exact.'
    },
    {
      q: 'Faut-il refaire le calcul à chaque fin de période ?',
      r: 'La plupart des écoles demandent un relevé en fin de mois et un cumul en fin d’année. Utilisez le bouton de pré-remplissage des 10 mois puis exportez votre bilan en CSV pour le conserver.'
    }
  ],

  formule: [
    {
      q: 'Quelle est la formule du pourcentage de présence ?',
      r: 'Pourcentage de présence = (demi-journées possibles − demi-journées d’absence) ÷ demi-journées possibles × 100. Les demi-journées possibles valent : nombre d’élèves × nombre de demi-journées de classe de la période.'
    },
    {
      q: 'Comment calculer les présences possibles dans le mois ?',
      r: 'Multipliez le nombre d’élèves inscrits par le nombre de demi-journées où la classe a effectivement eu lieu dans le mois (2 par journée complète, 1 par mercredi matin en semaine de 4,5 jours, hors vacances et jours fériés).'
    },
    {
      q: 'Pourquoi calculer en demi-journées et non en journées ?',
      r: 'Parce que l’appel se fait deux fois par jour et qu’un élève peut manquer la matinée tout en étant présent l’après-midi. La demi-journée est aussi l’unité officielle du signalement d’absentéisme.'
    },
    {
      q: 'Une journée entière d’absence compte pour combien ?',
      r: 'Pour deux demi-journées. Compter une journée complète pour une seule unité divise mécaniquement le taux d’absence par deux.'
    },
    {
      q: 'Comment vérifier que mon résultat est cohérent ?',
      r: 'Deux contrôles simples : le taux de présence et le taux d’absence totalisent toujours 100 %, et le total d’absences ne peut jamais dépasser les demi-journées possibles.'
    }
  ],

  remplir: [
    {
      q: 'Que doit-on inscrire dans le cahier d’appel chaque jour ?',
      r: 'Les élèves absents à chacune des deux demi-journées, ainsi que le motif dès qu’il est connu. Le cahier sert de preuve de l’appel : il se remplit au moment même de l’appel, jamais reconstitué en fin de semaine.'
    },
    {
      q: 'Comment noter un élève arrivé en retard ?',
      r: 'On le note présent, avec une mention de retard (R). Un retard n’est pas une demi-journée d’absence dès lors que l’élève assiste à la demi-journée, et il n’entre pas dans le calcul des absences.'
    },
    {
      q: 'Comment noter une absence justifiée par les parents ?',
      r: 'On indique l’absence et son motif. Elle reste comptabilisée dans le taux de présence mensuel de la classe, mais n’entre pas dans le seuil des quatre demi-journées sans motif légitime.'
    },
    {
      q: 'Que faire en cas d’erreur dans le cahier d’appel ?',
      r: 'On barre proprement sans blanco ni surcharge, on écrit la correction à côté et on la date. Une rature lisible vaut toujours mieux qu’une case repassée.'
    },
    {
      q: 'Le cahier d’appel peut-il être tenu au format numérique ?',
      r: 'De nombreuses écoles utilisent un outil numérique ou un tableur, souvent complété par une impression mensuelle signée ou un support papier pour les sorties et remplacements. Vérifiez les consignes de votre circonscription.'
    }
  ],

  imprimer: [
    {
      q: 'Comment imprimer ou enregistrer en PDF une grille d’appel vierge ?',
      r: 'Choisissez le mode (grille mensuelle ou feuille d’appel rapide), ajustez le nombre d’élèves et le mois, puis cliquez sur « Imprimer / Enregistrer en PDF ». Sélectionnez « Enregistrer au format PDF » dans votre navigateur si vous souhaitez conserver un fichier PDF.'
    },
    {
      q: 'Pourquoi la grille mensuelle s’imprime-t-elle en paysage ?',
      r: 'Parce qu’un mois compte jusqu’à 46 demi-journées : en portrait, les cases deviennent trop étroites pour être cochées à la main. Le mode « Feuille d’appel rapide » bascule quant à lui en format portrait.'
    },
    {
      q: 'Peut-on écrire ou coller les noms des élèves avant d’imprimer ?',
      r: 'Oui : vous pouvez saisir directement chaque nom dans la première colonne du tableau, ou coller votre liste complète en une seule fois dans le champ dédié. Tout reste dans votre navigateur, sans envoi sur un serveur.'
    },
    {
      q: 'Les bordures du tableau n’apparaissent pas à l’impression, que faire ?',
      r: 'Vérifiez que l’option « Graphiques d’arrière-plan » est cochée dans la fenêtre d’impression du navigateur. Les bordures sont forcées en noir 1 px afin de rester nettes sur toute imprimante.'
    }
  ],

  registre: [
    {
      q: 'Que signifie « arrêter le registre d’appel journalier » en fin de mois ?',
      r: 'Arrêter le registre consiste à clôturer la page mensuelle : vérifier les cases, calculer les totaux d’absences par élève et pour la classe, reporter les présences possibles, les présences effectives et le pourcentage de présence, puis faire viser le registre par la direction.'
    },
    {
      q: 'Le registre d’appel journalier est-il obligatoire ?',
      r: 'Oui. L’appel se fait à chaque demi-journée de classe et doit être consigné. Le registre atteste de cette obligation et peut être demandé lors d’une inspection ou en cas de litige.'
    },
    {
      q: 'Quels chiffres l’administration attend-elle exactement ?',
      r: 'Le plus souvent : l’effectif inscrit, le nombre de demi-journées de classe, le total des demi-journées d’absence et le pourcentage de présence qui en découle, parfois complétés par la distinction justifié / non justifié.'
    },
    {
      q: 'Combien de temps faut-il conserver le registre d’appel ?',
      r: 'Les registres font partie des archives publiques de l’école et se conservent plusieurs années selon le tableau de gestion de votre académie. Remettez toujours le registre terminé à la direction en fin d’année.'
    }
  ],

  absenteisme: [
    {
      q: 'À combien d’heures correspondent 4 demi-journées d’absence ?',
      r: 'En école primaire (24 h par semaine sur 4 jours), 4 demi-journées représentent 2 journées complètes, soit environ 12 heures de classe. En collège et au lycée, une demi-journée vaut généralement 3 à 4 heures selon l’emploi du temps, soit 12 à 16 heures — sachant qu’une seule heure manquée sans motif sur une demi-journée suffit à compter la demi-journée dans le décompte réglementaire.'
    },
    {
      q: 'À partir de combien d’absences parle-t-on d’absentéisme scolaire ?',
      r: 'Le seuil légal de référence (article L131-8 du Code de l’éducation) est de 4 demi-journées d’absence sans motif légitime ni excuses valables dans le même mois.'
    },
    {
      q: 'Les absences justifiées comptent-elles dans le seuil des 4 demi-journées ?',
      r: 'Non. Seules les absences sans motif légitime déclenchent la procédure. Une maladie signalée par la famille reste comptée dans le taux de présence de la classe, mais pas dans le signalement.'
    },
    {
      q: 'Quel est le rôle de l’enseignant dans la procédure ?',
      r: 'Tenir l’appel et le registre au jour le jour, alerter la famille dès les premières absences non justifiées et prévenir la direction lorsque le seuil approche ou est atteint. La transmission officielle à l’IEN ou à la DSDEN relève de la direction.'
    },
    {
      q: 'Comment repérer un absentéisme qui s’installe ?',
      r: 'Le suivi mensuel par élève (en séparant les absences injustifiées) révèle immédiatement les situations masquées par la moyenne globale de la classe.'
    }
  ],

  interpreter: [
    {
      q: 'Qu’est-ce qu’un bon taux de présence pour une classe ?',
      r: 'Une classe se situe couramment entre 94 et 97 % de présence sur un mois sans épidémie. En dessous de 90 %, il faut examiner la répartition par élève pour distinguer une vague de maladie d’un absentéisme concentré.'
    },
    {
      q: 'Un taux de présence de 95 % est-il inquiétant ?',
      r: 'Pas en soi : sur un mois de 20 jours, 95 % correspond en moyenne à deux demi-journées d’absence par élève. Le chiffre devient un signal d’alerte lorsqu’il baisse mois après mois ou cache quelques absences longues.'
    },
    {
      q: 'Pourquoi regarder la répartition et pas seulement la moyenne ?',
      r: 'Deux classes à 93 % peuvent refléter deux réalités opposées : une épidémie bénigne répartie sur tous les élèves, ou deux élèves absents plusieurs semaines. Le suivi individuel tranche immédiatement.'
    },
    {
      q: 'Comment comparer deux mois de durée différente ?',
      r: 'Toujours par le pourcentage de présence, jamais par le nombre brut de demi-journées d’absence : 20 absences sur un mois de 18 demi-journées et sur un mois de 40 demi-journées ne représentent pas du tout la même proportion.'
    }
  ]
};

function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.nomLong,
    alternateName: ['Cahier d’Appel', 'Calcul cahier d’appel'],
    url: `${SITE.origin}/`,
    inLanguage: 'fr'
  };
}

function faq(cle) {
  const liste = FAQ_PAR_PAGE[cle];
  if (!liste) throw new Error(`FAQ inconnue : ${cle}`);
  return liste;
}

function faqHtml(cle) {
  return `<div class="faq">
${faq(cle).map((f) => `<details><summary>${f.q}</summary><p>${f.r}</p></details>`).join('\n')}
</div>`;
}

function faqJsonLd(cle) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq(cle).map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.r }
    }))
  };
}

/* ================= ACCUEIL / Calcul classe entière ================= */
function pageAccueil() {
  const title = 'Calcul cahier d’appel : % de présence gratuit en ligne';
  const description = 'Calculez en 5 secondes le pourcentage de présence et d’absence du cahier ou registre d’appel (classe, par élève, cumul annuel). Gratuit, sans inscription.';

  const body = `<div class="intro-calc">
<div class="intro"><p class="eyebrow">CALCUL DE PRÉSENCE ET D’ABSENCE</p>
<h1>Calcul cahier d’appel : pourcentage de présence en 5 secondes</h1></div>
<p class="lede">Saisissez le nombre d’élèves, les demi-journées de classe et le total des absences :
le pourcentage de présence et d’absence de votre classe s’affiche instantanément. Fonctionne pour le cahier
comme pour le registre d’appel journalier, 100 % gratuit et sans inscription.</p>

<div class="calc" id="calc-classe">
  <div class="calc-champs">
    <div class="calc-champ">
      <label for="cc-eleves">Nombre d’élèves</label>
      <input type="number" id="cc-eleves" min="1" value="25" inputmode="numeric">
    </div>
    <div class="calc-champ">
      <label for="cc-demijournees">Demi-journées de classe sur la période</label>
      <input type="number" id="cc-demijournees" min="1" value="36" inputmode="numeric">
    </div>
    <div class="calc-champ">
      <label for="cc-absences">Total des demi-journées d’absence</label>
      <input type="number" id="cc-absences" min="0" value="0" inputmode="numeric">
    </div>
  </div>
  <div class="calc-presets" aria-label="Raccourcis demi-journées">
    <span>Mois type :</span>
    <button type="button" class="preset-btn" data-dj="20">10 j. (20 ½-j.)</button>
    <button type="button" class="preset-btn" data-dj="28">14 j. (28 ½-j.)</button>
    <button type="button" class="preset-btn" data-dj="32">16 j. (32 ½-j.)</button>
    <button type="button" class="preset-btn" data-dj="36">18 j. (36 ½-j.)</button>
    <button type="button" class="preset-btn" data-dj="40">20 j. (40 ½-j.)</button>
  </div>
  <p class="calc-alerte-msg" id="cc-alerte">Attention : le nombre d’absences dépasse les demi-journées possibles. Vérifiez votre saisie.</p>
  <div class="calc-resultats">
    <div class="calc-resultat"><b>Demi-journées possibles</b><span id="cc-possibles">900</span></div>
    <div class="calc-resultat"><b>Présences réelles</b><span id="cc-reelles">900</span></div>
    <div class="calc-resultat accent"><b>% de présence</b><span id="cc-pct-presence">100 %</span></div>
    <div class="calc-resultat"><b>% d’absence</b><span id="cc-pct-absence">0 %</span></div>
  </div>
  <div class="calc-actions">
    <button type="button" class="calc-btn secondaire" id="cc-copier">Copier le bilan</button>
    <span class="calc-feedback" id="cc-fb" aria-live="polite"></span>
  </div>
</div>
</div>

<h2>Tous les outils du cahier d’appel</h2>
<p>Besoin de suivre chaque enfant, de cumuler les mois de l’année ou d’imprimer une grille vierge ? Accédez
directement à nos outils gratuits :</p>
<div class="calc-actions">
  <a class="calc-btn" href="/par-eleve/">Suivi par élève →</a>
  <a class="calc-btn secondaire" href="/statistiques-annee/">Statistiques de l’année →</a>
  <a class="calc-btn secondaire" href="/registre-appel-imprimer/">Registre à imprimer (PDF) →</a>
  <a class="calc-btn secondaire" href="/cahier-appel-excel/">Modèle Excel gratuit →</a>
</div>

${PLUS.accueil}

<h2>Questions fréquentes</h2>
${faqHtml('accueil')}

<script>
(function () {
  var e = document.getElementById('cc-eleves'), d = document.getElementById('cc-demijournees'), a = document.getElementById('cc-absences');
  var possibles = document.getElementById('cc-possibles'), reelles = document.getElementById('cc-reelles'),
      pctP = document.getElementById('cc-pct-presence'), pctA = document.getElementById('cc-pct-absence'),
      alerte = document.getElementById('cc-alerte'), fb = document.getElementById('cc-fb');
  function calc() {
    var nE = Math.max(0, parseInt(e.value, 10) || 0);
    var nD = Math.max(0, parseInt(d.value, 10) || 0);
    var nA = Math.max(0, parseInt(a.value, 10) || 0);
    var poss = nE * nD;
    alerte.classList.toggle('visible', poss > 0 && nA > poss);
    var nABorne = Math.min(nA, poss);
    var reel = Math.max(0, poss - nABorne);
    var pa = poss > 0 ? (nABorne / poss) * 100 : 0;
    var pp = poss > 0 ? 100 - pa : 100;
    possibles.textContent = poss.toLocaleString('fr-FR');
    reelles.textContent = reel.toLocaleString('fr-FR');
    pctA.textContent = pa.toFixed(2).replace('.00', '') + ' %';
    pctP.textContent = pp.toFixed(2).replace('.00', '') + ' %';
  }
  [e, d, a].forEach(function (el) { el.addEventListener('input', calc); });
  document.querySelectorAll('.preset-btn[data-dj]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      d.value = btn.getAttribute('data-dj');
      calc();
    });
  });
  document.getElementById('cc-copier').addEventListener('click', function () {
    var txt = 'Bilan cahier d’appel — Effectif : ' + e.value + ' | Demi-journées : ' + d.value +
      ' | Possibles : ' + possibles.textContent + ' | Absences : ' + a.value +
      ' | Présences réelles : ' + reelles.textContent +
      ' | Présence : ' + pctP.textContent + ' | Absence : ' + pctA.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { fb.textContent = 'Bilan copié.'; });
    }
  });
  calc();
})();
</script>`;

  return layout({
    path: '/',
    title,
    description,
    body,
    ogType: 'website',
    jsonLd: [
      siteJsonLd(),
      outilJsonLd({
        path: '/',
        name: 'Calculateur de cahier d’appel',
        description,
        features: [
          'Pourcentage de présence et d’absence d’une classe',
          'Suivi du taux d’absence élève par élève',
          'Cumul des statistiques sur l’année scolaire',
          'Grille de registre d’appel à imprimer et modèle Excel'
        ]
      }),
      faqJsonLd('accueil')
    ]
  });
}

/* ================= PAR ÉLÈVE ================= */
function pageParEleve() {
  const path = '/par-eleve/';
  const title = 'Suivi d’absence par élève : calculateur individuel gratuit';
  const description = 'Calculez le pourcentage de présence élève par élève et repérez automatiquement le seuil des 4 demi-journées non justifiées. Gratuit, 100 % local.';

  const body = `<div class="intro-calc">
<div class="intro"><p class="eyebrow">SUIVI INDIVIDUEL</p>
<h1>Suivi d’absence par élève : taux individuel et alerte seuil</h1></div>
<p class="lede">Saisissez chaque élève avec ses demi-journées d’absence totales et non justifiées : le
pourcentage individuel se calcule automatiquement, avec une alerte visuelle dès le seuil légal de 4
demi-journées sans motif.</p>

<div class="calc">
  <div class="calc-champs" style="grid-template-columns:1fr">
    <div class="calc-champ">
      <label for="pe-demijournees">Demi-journées de classe sur la période (identique pour tous les élèves)</label>
      <input type="number" id="pe-demijournees" min="1" value="36" inputmode="numeric" style="max-width:220px">
    </div>
  </div>

  <div class="scroll-x">
  <table class="tableau-eleves" id="pe-tableau">
    <thead>
      <tr><th>Élève</th><th>Abs. totales (½ j.)</th><th>Dont injustifiées</th><th>% présence</th><th>Statut</th><th></th></tr>
    </thead>
    <tbody id="pe-corps"></tbody>
  </table>
  </div>
  <div class="calc-actions">
    <button type="button" class="calc-btn secondaire" id="pe-ajouter">+ Ajouter un élève</button>
    <button type="button" class="calc-btn secondaire" id="pe-csv">Exporter en CSV</button>
  </div>

  <div class="calc-resultats" style="margin-top:24px">
    <div class="calc-resultat"><b>Élèves suivis</b><span id="pe-n">0</span></div>
    <div class="calc-resultat accent"><b>% de présence moyen</b><span id="pe-moyenne">—</span></div>
    <div class="calc-resultat"><b>Élèves ≥ 4 ½ j. injustifiées</b><span id="pe-alertes">0</span></div>
  </div>
</div>
</div>

<h2>Pourquoi suivre les absences élève par élève ?</h2>
<p>Le calcul global de la classe masque souvent des situations individuelles qui méritent une vigilance rapide.
Ce tableau permet à la fois de mesurer l’assiduité de chaque élève et d’identifier en un coup d’œil ceux qui
atteignent le seuil de 4 demi-journées non justifiées dans le mois.</p>

${PLUS.parEleve}

<h2>Questions fréquentes</h2>
${faqHtml('parEleve')}

<script>
(function () {
  var corps = document.getElementById('pe-corps');
  var demiJ = document.getElementById('pe-demijournees');

  function ligne(nom) {
    var tr = document.createElement('tr');
    tr.innerHTML = '<td><input type="text" class="pe-nom" placeholder="Nom de l’élève" value="' + (nom || '') + '"></td>' +
      '<td><input type="number" class="pe-absences" min="0" value="0" inputmode="numeric"></td>' +
      '<td><input type="number" class="pe-injust" min="0" value="0" inputmode="numeric"></td>' +
      '<td class="pct pe-pct">100 %</td>' +
      '<td class="pe-statut"><span class="badge badge-ok">OK</span></td>' +
      '<td><button type="button" class="suppr" aria-label="Supprimer">×</button></td>';
    corps.appendChild(tr);
    tr.querySelector('.pe-absences').addEventListener('input', recalc);
    tr.querySelector('.pe-injust').addEventListener('input', recalc);
    tr.querySelector('.suppr').addEventListener('click', function () { tr.remove(); recalc(); });
  }

  function recalc() {
    var lignes = corps.querySelectorAll('tr');
    var nD = Math.max(0, parseInt(demiJ.value, 10) || 0);
    var total = 0, n = 0, alertes = 0;
    lignes.forEach(function (tr) {
      var abs = Math.max(0, parseInt(tr.querySelector('.pe-absences').value, 10) || 0);
      var inj = Math.max(0, parseInt(tr.querySelector('.pe-injust').value, 10) || 0);
      var pct = nD > 0 ? Math.max(0, 100 - (abs / nD) * 100) : 100;
      tr.querySelector('.pe-pct').textContent = pct.toFixed(1).replace('.0', '') + ' %';
      var st = tr.querySelector('.pe-statut');
      if (inj >= 4) {
        alertes++;
        st.innerHTML = '<span class="badge badge-alerte">Seuil 4 ½-j.</span>';
      } else if (inj >= 2) {
        st.innerHTML = '<span class="badge badge-neutre">Vigilance</span>';
      } else {
        st.innerHTML = '<span class="badge badge-ok">OK</span>';
      }
      total += pct; n++;
    });
    document.getElementById('pe-n').textContent = n;
    document.getElementById('pe-moyenne').textContent = n > 0 ? (total / n).toFixed(1).replace('.0', '') + ' %' : '—';
    document.getElementById('pe-alertes').textContent = alertes;
  }

  document.getElementById('pe-ajouter').addEventListener('click', function () { ligne(''); recalc(); });
  document.getElementById('pe-csv').addEventListener('click', function () {
    var lignes = ['Élève;Demi-journées classe;Absences totales;Absences injustifiées;% présence'];
    var nD = Math.max(0, parseInt(demiJ.value, 10) || 0);
    corps.querySelectorAll('tr').forEach(function (tr) {
      var nom = (tr.querySelector('.pe-nom').value || '').replace(/"/g, '""');
      var abs = tr.querySelector('.pe-absences').value || '0';
      var inj = tr.querySelector('.pe-injust').value || '0';
      var pct = tr.querySelector('.pe-pct').textContent;
      lignes.push('"' + nom + '";' + nD + ';' + abs + ';' + inj + ';' + pct);
    });
    var blob = new Blob(['\\uFEFF' + lignes.join('\\r\\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'suivi-absences-par-eleve.csv';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  });
  demiJ.addEventListener('input', recalc);

  ['Élève 1', 'Élève 2', 'Élève 3'].forEach(ligne);
  recalc();
})();
</script>`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Par élève', href: path }],
    jsonLd: [
      outilJsonLd({
        path,
        name: 'Calculateur d’absences par élève',
        description,
        features: ['Calcul individuel par élève', 'Alerte automatique au seuil des 4 demi-journées non justifiées', 'Export CSV local']
      }),
      faqJsonLd('parEleve')
    ]
  });
}

/* ================= STATISTIQUES ANNÉE ================= */
function pageStatsAnnee() {
  const path = '/statistiques-annee/';
  const title = 'Statistiques cahier d’appel : cumul annuel par mois';
  const description = 'Cumulez les demi-journées possibles et les absences de septembre à juin pour obtenir les statistiques annuelles exactes de votre cahier d’appel.';

  const body = `<div class="intro-calc">
<div class="intro"><p class="eyebrow">CUMUL SUR L’ANNÉE</p>
<h1>Statistiques cahier d’appel : cumul de présence sur l’année</h1></div>
<p class="lede">Saisissez les demi-journées possibles et les absences de chaque mois : le cumul pondéré et le
pourcentage de présence annuel se calculent automatiquement, prêts pour le bilan de fin d’année.</p>

<div class="calc">
  <div class="scroll-x">
  <table class="tableau-eleves tableau-annee" id="an-tableau">
    <thead>
      <tr><th>Période</th><th>Demi-j. possibles</th><th>Absences</th><th>% présence</th><th></th></tr>
    </thead>
    <tbody id="an-corps"></tbody>
  </table>
  </div>
  <div class="calc-actions">
    <button type="button" class="calc-btn secondaire" id="an-ajouter">+ Ajouter une période</button>
    <button type="button" class="calc-btn secondaire" id="an-annee">Pré-remplir 10 mois (Sept. → Juin)</button>
    <button type="button" class="calc-btn secondaire" id="an-csv">Exporter le bilan CSV</button>
  </div>

  <div class="calc-resultats" style="margin-top:24px">
    <div class="calc-resultat"><b>Demi-journées possibles (année)</b><span id="an-possibles">0</span></div>
    <div class="calc-resultat"><b>Absences (année)</b><span id="an-absences">0</span></div>
    <div class="calc-resultat accent"><b>% de présence annuel</b><span id="an-pct-presence">100 %</span></div>
    <div class="calc-resultat"><b>% d’absence annuel</b><span id="an-pct-absence">0 %</span></div>
  </div>
</div>
</div>

<h2>Pourquoi cumuler mois par mois plutôt que tout recompter en juin ?</h2>
<p>La majorité des enseignants arrêtent leur registre d’appel chaque fin de mois. Saisir les chiffres période par
période permet de repérer immédiatement une anomalie et de disposer à la fois du détail mensuel et du cumul annuel
exact lors du conseil d’école.</p>

${PLUS.statsAnnee}

<h2>Questions fréquentes</h2>
${faqHtml('statsAnnee')}

<script>
(function () {
  var corps = document.getElementById('an-corps');
  var compteur = 0;

  function ligne(nom) {
    compteur++;
    var tr = document.createElement('tr');
    tr.innerHTML =
      '<td><input type="text" class="an-nom" value="' + (nom || 'Période ' + compteur) + '"></td>' +
      '<td><input type="number" class="an-possibles" min="0" value="0" inputmode="numeric"></td>' +
      '<td><input type="number" class="an-absences" min="0" value="0" inputmode="numeric"></td>' +
      '<td class="pct an-pct">—</td>' +
      '<td><button type="button" class="suppr" aria-label="Supprimer">×</button></td>';
    corps.appendChild(tr);
    tr.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', recalc); });
    tr.querySelector('.suppr').addEventListener('click', function () { tr.remove(); recalc(); });
  }

  function recalc() {
    var lignes = corps.querySelectorAll('tr');
    var totalPoss = 0, totalAbs = 0;
    lignes.forEach(function (tr) {
      var poss = Math.max(0, parseInt(tr.querySelector('.an-possibles').value, 10) || 0);
      var abs = Math.max(0, parseInt(tr.querySelector('.an-absences').value, 10) || 0);
      totalPoss += poss;
      totalAbs += abs;
      tr.querySelector('.an-pct').textContent = poss > 0
        ? Math.max(0, 100 - (abs / poss) * 100).toFixed(1).replace('.0', '') + ' %'
        : '—';
    });
    var pa = totalPoss > 0 ? Math.min(100, (totalAbs / totalPoss) * 100) : 0;
    var pp = totalPoss > 0 ? 100 - pa : 100;
    document.getElementById('an-possibles').textContent = totalPoss.toLocaleString('fr-FR');
    document.getElementById('an-absences').textContent = totalAbs.toLocaleString('fr-FR');
    document.getElementById('an-pct-absence').textContent = pa.toFixed(2).replace('.00', '') + ' %';
    document.getElementById('an-pct-presence').textContent = pp.toFixed(2).replace('.00', '') + ' %';
  }

  document.getElementById('an-ajouter').addEventListener('click', function () { ligne(); recalc(); });
  document.getElementById('an-annee').addEventListener('click', function () {
    corps.innerHTML = '';
    compteur = 0;
    ['Septembre', 'Octobre', 'Novembre', 'Décembre', 'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin'].forEach(ligne);
    recalc();
  });
  document.getElementById('an-csv').addEventListener('click', function () {
    var lignes = ['Période;Demi-journées possibles;Absences;% présence'];
    corps.querySelectorAll('tr').forEach(function (tr) {
      var nom = (tr.querySelector('.an-nom').value || '').replace(/"/g, '""');
      lignes.push('"' + nom + '";' + (tr.querySelector('.an-possibles').value || 0) + ';' + (tr.querySelector('.an-absences').value || 0) + ';' + tr.querySelector('.an-pct').textContent);
    });
    lignes.push('"TOTAL ANNUEL";' + document.getElementById('an-possibles').textContent.replace(/\\s/g, '') + ';' + document.getElementById('an-absences').textContent.replace(/\\s/g, '') + ';' + document.getElementById('an-pct-presence').textContent);
    var blob = new Blob(['\\uFEFF' + lignes.join('\\r\\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'statistiques-cahier-appel-annee.csv';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  });
  ['Septembre', 'Octobre', 'Novembre'].forEach(ligne);
  recalc();
})();
</script>`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Statistiques de l’année', href: path }],
    jsonLd: [
      outilJsonLd({
        path,
        name: 'Calculateur de statistiques annuelles du cahier d’appel',
        description,
        features: ['Cumul pondéré sur 10 mois scolaires', 'Export CSV pour le conseil d’école']
      }),
      faqJsonLd('statsAnnee')
    ]
  });
}

/* ================= FORMULE (page explicative) ================= */
function pageFormule() {
  const path = '/formule-cahier-appel/';
  const title = 'Formule cahier d’appel : calculer présences possibles et %';
  const description = 'La méthode officielle pas à pas pour calculer les présences possibles, le pourcentage de présence et d’absence du cahier d’appel, avec tableau et exemple.';

  const body = `<p class="eyebrow">MÉTHODE OFFICIELLE</p>
<h1>La formule officielle du cahier d’appel, expliquée pas à pas</h1>
<p class="lede">Tout le calcul du cahier d’appel repose sur une seule unité : la <strong>demi-journée</strong>.
Voici les formules exactes, les repères de demi-journées par mois et un exemple complet.</p>

<h2>1. Compter les demi-journées possibles</h2>
<p>Une journée complète de classe compte pour <strong>2 demi-journées</strong> (matin + après-midi), et une
matinée seule (mercredi en semaine de 4,5 jours) pour <strong>1 demi-journée</strong> :</p>
<div class="callout"><p><strong>Demi-journées possibles = nombre d’élèves × nombre de demi-journées de classe sur la période</strong></p></div>

<h2>2. Compter les demi-journées d’absence</h2>
<p>Additionnez toutes les demi-journées d’absence de tous les élèves sur le mois. Un élève absent toute la
journée compte pour <strong>2</strong> ; absent uniquement l’après-midi, il compte pour <strong>1</strong>.</p>

<h2>3. Calculer les pourcentages</h2>
<div class="callout">
<p><strong>% d’absence = (demi-journées d’absence ÷ demi-journées possibles) × 100</strong></p>
<p><strong>% de présence = (présences réelles ÷ demi-journées possibles) × 100 = 100 − % d’absence</strong></p>
</div>

<h2>Exemple pas à pas</h2>
<p>Une classe de <strong>25 élèves</strong>, sur un mois de <strong>20 jours complets</strong> (soit 40
demi-journées), a cumulé <strong>18 demi-journées d’absence</strong> au total.</p>
<ul>
<li>Demi-journées possibles : 25 × 40 = <strong>1 000</strong></li>
<li>Présences réelles : 1 000 − 18 = <strong>982</strong></li>
<li>% d’absence : (18 ÷ 1 000) × 100 = <strong>1,8 %</strong></li>
<li>% de présence : 100 − 1,8 = <strong>98,2 %</strong></li>
</ul>
<div class="calc-actions">
  <a class="calc-btn" href="/">Faire ce calcul automatiquement →</a>
  <a class="calc-btn secondaire" href="/cahier-appel-excel/">Formules prêtes sur Excel →</a>
</div>

${PLUS.formule}

<h2>Questions fréquentes</h2>
${faqHtml('formule')}`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'La formule', href: path }],
    jsonLd: [
      articleJsonLd({ path, headline: title, description }),
      faqJsonLd('formule')
    ]
  });
}

/* ================= REMPLIR LE CAHIER D'APPEL (guide) ================= */
function pageRemplir() {
  const path = '/remplir-cahier-appel/';
  const title = 'Cahier d’appel enseignant : comment le remplir sans erreur';
  const description = 'Guide pratique pour remplir le cahier d’appel enseignant : codes de pointage par demi-journée, retards, absences justifiées, sorties et bilans de fin de mois.';

  const body = `<p class="eyebrow">GUIDE PRATIQUE ENSEIGNANT</p>
<h1>Comment remplir le cahier d’appel enseignant : le guide complet</h1>
<p class="lede">Ce qu’il faut noter à chaque demi-journée, quels codes utiliser, comment gérer retards, sorties
scolaires et arrivées en cours de mois, et comment préparer le bilan mensuel.</p>

<h2>Ce qu’on note à chaque demi-journée</h2>
<p>Le registre d’appel est tenu <strong>deux fois par jour</strong> : à l’ouverture du matin puis à celle de
l’après-midi. À chaque appel, on relève les élèves absents. C’est ce double relevé quotidien qui impose de tout
compter ensuite en <strong>demi-journées</strong> et jamais en journées.</p>
<div class="callout"><p>Une journée d’école = 2 demi-journées. Un élève absent toute la journée compte donc pour
<strong>2 demi-journées d’absence</strong>, et non 1.</p></div>

<h2>Codes de pointage usuels dans le cahier d’appel</h2>
<div class="scroll-x">
<table class="tableau-info">
<thead><tr><th>Situation</th><th>Notation courante</th><th>Impact sur le calcul</th></tr></thead>
<tbody>
<tr><td><strong>Élève présent</strong></td><td>Case vide (ou trait vertical selon l’école)</td><td>Compte comme présence réelle.</td></tr>
<tr><td><strong>Absence non justifiée</strong></td><td><code>/</code> puis <code>X</code> ou <code>AI</code></td><td>Compte en absence + entre dans le seuil des 4 ½ j.</td></tr>
<tr><td><strong>Absence justifiée</strong></td><td><code>M</code> (maladie) ou <code>AJ</code></td><td>Compte en absence de classe, exclue du seuil des 4 ½ j.</td></tr>
<tr><td><strong>Retard</strong></td><td><code>R</code> (+ heure d’arrivée en marge)</td><td>Ne compte pas comme absence (<a href="/billet-de-retard-ecole/">voir billets de retard</a>).</td></tr>
<tr><td><strong>Aménagement PS maternelle</strong></td><td><code>Am</code> (après-midi)</td><td>Absent physiquement, exclu de l’absentéisme (<a href="/cahier-appel-maternelle/">voir maternelle</a>).</td></tr>
</tbody>
</table>
</div>

<h2>Cas particuliers fréquents en classe</h2>
<ul>
<li><strong>Sortie scolaire ou classe découverte</strong> : les élèves participants sont notés présents ; un élève
qui reste à la maison sans motif légitime est absent.</li>
<li><strong>Prise en charge RASED, UPE2A ou décloisonnement</strong> : l’élève est dans l’école sous responsabilité
scolaire, il est donc <strong>présent</strong>.</li>
<li><strong>APC (activités pédagogiques complémentaires)</strong> : hors temps de classe obligatoire, elles font
l’objet d’une liste dédiée et n’entrent pas dans le registre d’appel journalier.</li>
<li><strong>Élève arrivé ou radié en cours de mois</strong> : inscrivez la date d’entrée ou de radiation en face de
son nom et barrez les cases hors inscription.</li>
</ul>

<h2>Absences justifiées ou non justifiées</h2>
<p>Pour le pourcentage mensuel de la classe, on compte <strong>toutes</strong> les demi-journées d’absence afin de
refléter le temps réellement passé en classe. La distinction entre motif légitime et absence injustifiée
(<a href="/justificatif-absence-ecole/">article L131-8</a>) sert quant à elle au déclenchement du suivi
d’<a href="/absenteisme-scolaire/">absentéisme scolaire</a>.</p>

<h2>Ce qu’on calcule en fin de mois et en fin d’année</h2>
<p>Chaque fin de mois, on arrête le registre en calculant les demi-journées possibles, le total d’absences et le
pourcentage de présence (voir <a href="/calcul-registre-appel/">comment arrêter le registre journalier</a>). En fin
d’année, on cumule les demi-journées de tous les mois sans faire la moyenne des pourcentages.</p>
<div class="calc-actions">
  <a class="calc-btn" href="/">Faire le calcul du mois →</a>
  <a class="calc-btn secondaire" href="/registre-appel-imprimer/">Imprimer une grille vierge →</a>
  <a class="calc-btn secondaire" href="/statistiques-annee/">Cumul annuel →</a>
</div>

<h2>Questions fréquentes</h2>
${faqHtml('remplir')}`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Remplir le cahier d’appel', href: path }],
    jsonLd: [
      articleJsonLd({ path, headline: title, description }),
      faqJsonLd('remplir')
    ]
  });
}

/* ================= REGISTRE & FEUILLE D'APPEL À IMPRIMER ================= */
function pageImprimer() {
  const path = '/registre-appel-imprimer/';
  const title = 'Registre et feuille d’appel à imprimer (PDF vierge gratuit)';
  const description = 'Imprimez ou enregistrez en PDF un registre d’appel mensuel ou une feuille d’appel de classe vierge (matin/après-midi, noms saisissables). Gratuit.';

  const body = `<div class="intro-calc">
<div class="intro"><p class="eyebrow">MODÈLE VIERGE OU NOMINATIF — PDF</p>
<h1>Registre et feuille d’appel à imprimer : grille vierge ou nominative</h1></div>
<p class="lede">Choisissez entre le <strong>registre mensuel (A4 paysage)</strong> ou la <strong>feuille d’appel
rapide (A4 portrait — sortie, APC, remplacement)</strong>, saisissez vos élèves si besoin, puis imprimez ou
enregistrez en PDF en un clic.</p>

<div class="calc">
  <div class="tabs" role="tablist" aria-label="Format de feuille">
    <button type="button" class="tab-btn actif" id="tab-mensuel" role="tab" aria-selected="true">Registre mensuel (paysage)</button>
    <button type="button" class="tab-btn" id="tab-rapide" role="tab" aria-selected="false">Feuille / liste d’appel (portrait)</button>
  </div>
  <div class="calc-champs">
    <div class="calc-champ">
      <label for="im-classe">Classe (facultatif)</label>
      <input type="text" id="im-classe" placeholder="Ex. CE1 — Salle 4">
    </div>
    <div class="calc-champ">
      <label for="im-ens">Enseignant(e) (facultatif)</label>
      <input type="text" id="im-ens" placeholder="Nom ou laisser vide">
    </div>
    <div class="calc-champ">
      <label for="im-mois">Mois / contexte</label>
      <input type="text" id="im-mois" placeholder="Ex. Janvier 2027">
    </div>
    <div class="calc-champ">
      <label for="im-eleves">Nombre de lignes élèves</label>
      <input type="number" id="im-eleves" min="1" max="40" value="25" inputmode="numeric">
    </div>
    <div class="calc-champ" id="im-champ-jours">
      <label for="im-jours">Nombre de jours de classe</label>
      <input type="number" id="im-jours" min="1" max="23" value="18" inputmode="numeric">
    </div>
  </div>
  <div class="calc-champ" style="margin-top:10px">
    <label for="im-liste">Pré-remplir les noms des élèves (facultatif — 1 nom par ligne, 100 % local)</label>
    <textarea id="im-liste" placeholder="Laissez vide pour une grille vierge, ou collez votre liste d’élèves ici. Vous pouvez aussi cliquer directement dans la colonne Élève ci-dessous."></textarea>
  </div>
  <div class="calc-actions">
    <button type="button" class="calc-btn" id="im-imprimer">Imprimer / Enregistrer en PDF</button>
    <a class="calc-btn secondaire" href="/cahier-appel-excel/">Version Excel modifiable →</a>
  </div>
</div>
</div>

<div class="grille-zone mode-paysage" id="im-zone">
  <div class="grille-entete">
    <div><span>Classe</span><b id="ge-classe"></b></div>
    <div><span>Enseignant</span><b id="ge-ens"></b></div>
    <div><span>Période</span><b id="ge-mois"></b></div>
  </div>
  <div class="scroll-x"><table class="grille" id="im-grille"></table></div>
  <p class="grille-note" id="im-note">M = matin · A = après-midi. Laisser vide si présent ; cocher les cases d’<strong>absence</strong> (/ ou X) ; R = retard. Total = nombre de demi-journées d’absence sur le mois.</p>
</div>

<h2>Comment utiliser cette grille ou liste d’appel</h2>
<p>En mode <strong>registre mensuel</strong>, imprimez une feuille par mois en début de période : en fin de mois,
additionnez la colonne <em>Total</em> pour calculer votre pourcentage en cinq secondes sur le
<a href="/">calculateur de présence</a>. En mode <strong>feuille d’appel rapide</strong>, obtenez immédiatement une
liste propre avec cases à cocher (Matin, Après-midi, Cantine, Sortie / Observation) idéale pour un remplaçant ou
une sortie scolaire.</p>
<div class="calc-actions no-print">
  <a class="calc-btn" href="/">Calculer le pourcentage du mois →</a>
  <a class="calc-btn secondaire" href="/remplir-cahier-appel/">Guide de remplissage →</a>
</div>

${PLUS.imprimer}

<h2>Questions fréquentes</h2>
${faqHtml('imprimer')}

<script>
(function () {
  var nbE = document.getElementById('im-eleves'), nbJ = document.getElementById('im-jours');
  var inClasse = document.getElementById('im-classe'), inEns = document.getElementById('im-ens'), inMois = document.getElementById('im-mois');
  var inListe = document.getElementById('im-liste');
  var table = document.getElementById('im-grille'), zone = document.getElementById('im-zone'), note = document.getElementById('im-note');
  var champJours = document.getElementById('im-champ-jours');
  var tabMensuel = document.getElementById('tab-mensuel'), tabRapide = document.getElementById('tab-rapide');
  var mode = 'mensuel';

  function escAttr(s) {
    return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function majEntete() {
    document.getElementById('ge-classe').textContent = inClasse.value.trim();
    document.getElementById('ge-ens').textContent = inEns.value.trim();
    document.getElementById('ge-mois').textContent = inMois.value.trim();
  }

  function construire() {
    majEntete();
    var nomsSaisis = inListe.value.split(/\\r?\\n/).map(function (s) { return s.trim(); }).filter(Boolean);
    var e = Math.min(40, Math.max(1, parseInt(nbE.value, 10) || 1));
    if (nomsSaisis.length > e) e = Math.min(40, nomsSaisis.length);

    if (mode === 'mensuel') {
      zone.classList.add('mode-paysage');
      champJours.style.display = '';
      var j = Math.min(23, Math.max(1, parseInt(nbJ.value, 10) || 1));
      var h1 = '<tr><th rowspan="2" class="col-nom">Élève</th>';
      var h2 = '<tr>';
      for (var d = 1; d <= j; d++) {
        h1 += '<th colspan="2">' + d + '</th>';
        h2 += '<th>M</th><th>A</th>';
      }
      h1 += '<th rowspan="2" class="col-total">Total</th></tr>';
      h2 += '</tr>';
      var corps = '';
      for (var n = 0; n < e; n++) {
        var val = nomsSaisis[n] ? escAttr(nomsSaisis[n]) : '';
        corps += '<tr><td class="col-nom"><input type="text" aria-label="Nom élève ' + (n + 1) + '" value="' + val + '"></td>';
        for (var k = 0; k < j * 2; k++) corps += '<td></td>';
        corps += '<td class="col-total"></td></tr>';
      }
      table.innerHTML = '<thead>' + h1 + h2 + '</thead><tbody>' + corps + '</tbody>';
      note.innerHTML = 'M = matin · A = après-midi. Laisser vide si présent ; cocher les cases d’<strong>absence</strong> (/ ou X) ; R = retard. Total = demi-journées d’absence sur le mois.';
    } else {
      zone.classList.remove('mode-paysage');
      champJours.style.display = 'none';
      var h = '<tr><th style="width:32px">N°</th><th class="col-nom" style="width:34%">Nom et prénom de l’élève</th><th>Matin</th><th>Après-midi</th><th>Cantine</th><th>Sortie / APC</th><th style="width:24%">Observations</th></tr>';
      var corpsR = '';
      for (var m = 0; m < e; m++) {
        var valR = nomsSaisis[m] ? escAttr(nomsSaisis[m]) : '';
        corpsR += '<tr><td>' + (m + 1) + '</td><td class="col-nom"><input type="text" aria-label="Nom élève ' + (m + 1) + '" value="' + valR + '"></td><td></td><td></td><td></td><td></td><td></td></tr>';
      }
      table.innerHTML = '<thead>' + h + '</thead><tbody>' + corpsR + '</tbody>';
      note.innerHTML = 'Feuille d’appel rapide (format portrait) — utilisable pour une journée de remplacement, une sortie scolaire, l’APC ou le pointage cantine.';
    }
  }

  tabMensuel.addEventListener('click', function () {
    mode = 'mensuel';
    tabMensuel.classList.add('actif'); tabMensuel.setAttribute('aria-selected', 'true');
    tabRapide.classList.remove('actif'); tabRapide.setAttribute('aria-selected', 'false');
    construire();
  });
  tabRapide.addEventListener('click', function () {
    mode = 'rapide';
    tabRapide.classList.add('actif'); tabRapide.setAttribute('aria-selected', 'true');
    tabMensuel.classList.remove('actif'); tabMensuel.setAttribute('aria-selected', 'false');
    construire();
  });

  [nbE, nbJ, inClasse, inEns, inMois, inListe].forEach(function (i) { i.addEventListener('input', construire); });
  document.getElementById('im-imprimer').addEventListener('click', function () { window.print(); });
  construire();
})();
</script>`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Registre à imprimer', href: path }],
    jsonLd: [
      outilJsonLd({
        path,
        name: 'Générateur de registre et feuille d’appel à imprimer (PDF)',
        description,
        features: ['Grille mensuelle A4 paysage', 'Feuille d’appel rapide A4 portrait', 'Saisie nominative directe sans stockage serveur']
      }),
      faqJsonLd('imprimer')
    ]
  });
}

/* ================= CALCUL REGISTRE D'APPEL ================= */
function pageRegistre() {
  const path = '/calcul-registre-appel/';
  const title = 'Registre d’appel journalier : comment l’arrêter et calculer';
  const description = 'Comment arrêter un registre d’appel journalier en fin de mois, vérifier vos totaux, faire viser par la direction et archiver le registre officiel.';

  const body = `<p class="eyebrow">REGISTRE D’APPEL JOURNALIER</p>
<h1>Registre d’appel journalier : comment l’arrêter et ce que contrôle l’administration</h1>
<p class="lede">Le registre d’appel journalier est le document officiel de suivi de la fréquentation scolaire.
Voici comment l’arrêter proprement chaque fin de mois, qui le contrôle et combien de temps le conserver.</p>

<h2>Registre d’appel ou cahier d’appel ?</h2>
<p>C’est le même document. <strong>Registre d’appel journalier</strong> est l’intitulé administratif employé dans
les textes et lors des inspections ; <strong>cahier d’appel</strong> est l’usage courant en salle des maîtres. Le
calcul par demi-journée est rigoureusement identique dans les deux cas.</p>
<div class="calc-actions">
  <a class="calc-btn" href="/">Calculer les pourcentages du mois →</a>
  <a class="calc-btn secondaire" href="/registre-appel-imprimer/">Registre vierge à imprimer →</a>
</div>

<h2>Comment arrêter un registre d’appel journalier en fin de mois ?</h2>
<p>« Arrêter » le registre consiste à clôturer officiellement la page du mois écoulé en quatre étapes :</p>
<ol>
<li><strong>Contrôler les relevés quotidiens</strong> : vérifiez qu’aucune demi-journée de classe n’a été oubliée
et que les mouvements d’effectifs (élèves arrivés ou radiés en cours de mois) sont bien datés.</li>
<li><strong>Totaliser les absences</strong> : comptez les demi-journées d’absence de chaque élève dans la colonne
de droite, puis additionnez l’ensemble pour obtenir le total d’absences de la classe.</li>
<li><strong>Compléter le bloc récapitulatif</strong> : reportez le nombre de jours et de demi-journées de classe,
les <strong>présences possibles</strong> (effectif × demi-journées), les <strong>présences effectives</strong>
(possibles − absences) et le <strong>taux de fréquentation</strong> (présences effectives ÷ possibles × 100).</li>
<li><strong>Clôturer à l’encre et faire viser</strong> : renseignez les totaux proprement sans correcteur blanc,
signez la page puis présentez le registre au directeur ou à la directrice d’école pour visa.</li>
</ol>

<h2>Ce que le registre doit obligatoirement faire apparaître</h2>
<ul>
<li>La <strong>liste nominative</strong> actualisée des élèves inscrits dans la classe.</li>
<li>Le relevé de présence <strong>par demi-journée</strong> (matin et après-midi).</li>
<li>Les <strong>absences</strong>, avec la distinction entre absences justifiées et non justifiées.</li>
<li>Les <strong>totaux arrêtés</strong> permettant d’établir les statistiques mensuelles et annuelles.</li>
</ul>

<h2>Qui le tient, qui le contrôle et combien de temps le conserver ?</h2>
<p>Le registre est tenu au jour le jour par l’enseignant de la classe, sous la responsabilité du directeur d’école.
Il peut être consulté lors d’une inspection de circonscription et constitue une pièce probante en cas de
<a href="/signalement-absenteisme-scolaire/">signalement d’absentéisme</a> ou de litige avec une famille.</p>
<p>En tant qu’archive publique de l’école, un registre d’appel ne se jette pas en fin d’année : remettez-le à la
direction, qui le conserve selon le délai fixé par les archives départementales et votre académie (en pratique
plusieurs années).</p>

<h2>Vérifier la cohérence avant transmission</h2>
<p>Lors d’un contrôle, l’anomalie la plus fréquente est un décalage entre les demi-journées possibles, le total des
absences et le pourcentage affiché — presque toujours lié à un comptage en journées au lieu de demi-journées.
Vérifiez vos formules sur <a href="/formule-cahier-appel/">la page dédiée</a> ou automatisez l’arrêt mensuel sur
<a href="/cahier-appel-excel/">notre modèle Excel</a>.</p>

<h2>Questions fréquentes</h2>
${faqHtml('registre')}`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Registre d’appel', href: path }],
    jsonLd: [
      articleJsonLd({ path, headline: title, description }),
      faqJsonLd('registre')
    ]
  });
}

/* ================= ABSENTÉISME : SEUILS ET PROCÉDURE ================= */
function pageAbsenteisme() {
  const path = '/absenteisme-scolaire/';
  const title = '4 demi-journées d’absence : seuil, heures et procédure';
  const description = 'Absentéisme scolaire : à combien d’heures correspondent 4 demi-journées d’absence ? Seuil légal, absences justifiées, étapes et rôle de l’enseignant.';

  const body = `<p class="eyebrow">SUIVI ET RÉGLEMENTATION</p>
<h1>Absentéisme scolaire : le seuil des 4 demi-journées (heures et procédure)</h1>
<p class="lede">À combien d’heures correspondent 4 demi-journées d’absence, quelles absences entrent dans le
décompte légal, et comment réagir dans le cadre du cahier d’appel ?</p>

<div class="callout"><p><strong>En bref :</strong> le seuil réglementaire d’absentéisme est fixé à
<strong>4 demi-journées d’absence sans motif légitime dans un même mois</strong> (article L131-8 du Code de
l’éducation), soit <strong>2 journées complètes</strong> ou environ <strong>12 heures</strong> en école primaire.</p></div>

<h2>4 demi-journées d’absence : combien d’heures et de jours ?</h2>
<div class="scroll-x">
<table class="tableau-info">
<thead><tr><th>Niveau</th><th>Équivalence en jours</th><th>Équivalence indicative en heures</th><th>Précision importante</th></tr></thead>
<tbody>
<tr><td><strong>Maternelle &amp; Élémentaire</strong> (semaine 4 jours, 24 h)</td><td>2 journées complètes</td><td><strong>12 heures</strong> (3 h par demi-journée)</td><td>En semaine 4,5 jours, une matinée dure environ 3 h à 3 h 30.</td></tr>
<tr><td><strong>Collège &amp; Lycée</strong></td><td>2 journées complètes</td><td><strong>12 à 16 heures</strong> (3 à 4 h par ½ j.)</td><td>Même 1 heure manquée sans motif sur une demi-journée suffit à compter 1 demi-journée au sens légal.</td></tr>
</tbody>
</table>
</div>

<h2>Obligation d’instruction et distinction justifié / non justifié</h2>
<p>En France, l’instruction est obligatoire de <strong>3 à 16 ans</strong> (dès la Petite Section de
<a href="/cahier-appel-maternelle/">maternelle</a>). Les responsables légaux doivent faire connaître sans délai le
motif de chaque absence. Seules les absences <strong>sans motif légitime ni excuses valables</strong>
(<a href="/justificatif-absence-ecole/">voir les 4 motifs reconnus par l’article L131-8</a>) entrent dans le seuil
des 4 demi-journées.</p>

<h2>La progression de la procédure</h2>
<ol>
<li><strong>Relevé dans le registre</strong> : chaque absence est notée demi-journée par demi-journée avec le motif
reçu ou l’absence de justification.</li>
<li><strong>Contact immédiat de la famille</strong> : l’école ou la vie scolaire sollicite les parents dès la
première absence non justifiée.</li>
<li><strong>À partir de 4 demi-journées non justifiées dans le mois</strong> : convocation des parents, réunion de
l’équipe éducative (1er degré) ou de la commission éducative (2nd degré) et formalisation d’un plan de retour en
classe.</li>
<li><strong>Transmission à l’IEN / DSDEN</strong> : si les absences persistent (notamment vers 10 demi-journées), un
signalement officiel est transmis à l’inspection académique. Consultez notre
<a href="/signalement-absenteisme-scolaire/">guide complet du signalement à l’inspection académique</a>.</li>
</ol>

<h2>Trois réflexes pour votre cahier d’appel</h2>
<ul>
<li><strong>Tenir le registre au jour le jour</strong> : une reconstitution a posteriori est contestable.</li>
<li><strong>Séparer justifié et non justifié</strong> dès la saisie : c’est ce sous-total qui déclenche l’alerte
(utilisez notre <a href="/par-eleve/">suivi par élève avec alerte automatique</a>).</li>
<li><strong>Conserver une trace des justificatifs et des appels</strong> : indispensable si le dossier doit être
transmis à l’IEN ou à la DSDEN.</li>
</ul>
<div class="calc-actions">
  <a class="calc-btn" href="/signalement-absenteisme-scolaire/">Préparer un signalement →</a>
  <a class="calc-btn secondaire" href="/justificatif-absence-ecole/">Motifs légitimes &amp; modèles →</a>
  <a class="calc-btn secondaire" href="/taux-absenteisme-scolaire/">Calculer le taux DEPP →</a>
</div>

<h2>Retards, absences annoncées et sorties anticipées</h2>
<p>Un <strong>retard</strong> n’est pas compté comme une demi-journée d’absence si l’élève suit bien la
demi-journée (<a href="/billet-de-retard-ecole/">voir la réglementation des retards</a>). En revanche, une absence
annoncée à l’avance par les parents (vacances hors congés scolaires, par exemple) n’est pas automatiquement
justifiée : c’est la légitimité du motif qui prévaut, pas le fait d’avoir prévenu.</p>

<h2>Questions fréquentes</h2>
${faqHtml('absenteisme')}`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Absentéisme scolaire', href: path }],
    jsonLd: [
      articleJsonLd({ path, headline: title, description }),
      faqJsonLd('absenteisme')
    ]
  });
}

/* ================= INTERPRÉTER LE TAUX ================= */
function pageInterpreter() {
  const path = '/interpreter-taux-presence/';
  const title = 'Taux de présence scolaire : repères et interprétation';
  const description = 'Comment lire et interpréter un taux de présence de classe : ordres de grandeur (90 %, 95 %, 97 %), pièges de la moyenne et comparaison entre deux mois.';

  const body = `<p class="eyebrow">LIRE SES CHIFFRES</p>
<h1>Taux de présence scolaire : comment l’interpréter sans se tromper</h1>
<p class="lede">Un pourcentage seul ne suffit pas à poser un diagnostic. Voici les repères usuels d’une classe,
ce que la moyenne globale dissimule et comment comparer deux mois rigoureusement.</p>

<h2>Repères de lecture d’un taux de présence de classe</h2>
<div class="scroll-x">
<table class="tableau-info">
<thead><tr><th>Taux mensuel de classe</th><th>Lecture habituelle</th><th>Action conseillée</th></tr></thead>
<tbody>
<tr><td><strong>97 % et plus</strong></td><td>Assiduité très élevée (mois calme, peu de maladies).</td><td>Rien à signaler ; vérifier toutefois qu’un élève isolé ne concentre pas les absences.</td></tr>
<tr><td><strong>94 % à 97 %</strong></td><td>Profil courant d’une classe en période ordinaire.</td><td>Suivi mensuel standard du registre.</td></tr>
<tr><td><strong>90 % à 94 %</strong></td><td>Fréquent en hiver (épidémies saisonnières) ou en Petite Section aménagée.</td><td>Contextualiser en conseil d’école ; vérifier le <a href="/cahier-appel-maternelle/">taux hors aménagement PS</a> si besoin.</td></tr>
<tr><td><strong>En dessous de 90 %</strong></td><td>Épisode épidémique fort ou absentéisme concentré sur plusieurs élèves.</td><td>Contrôler immédiatement le <a href="/par-eleve/">détail par élève</a> et le <a href="/taux-absenteisme-scolaire/">taux d’absentéisme DEPP</a>.</td></tr>
</tbody>
</table>
</div>

<h2>Ce qu’une moyenne de classe cache toujours</h2>
<p>Deux classes affichant toutes les deux <strong>95 % de présence</strong> peuvent correspondre à deux réalités
opposées : des absences courtes réparties sur toute la classe (grippe saisonnière), ou deux élèves absents plus de
dix demi-journées chacun. La moyenne est identique, la suite à donner ne l’est pas.</p>
<div class="calc-actions">
  <a class="calc-btn" href="/par-eleve/">Analyser la répartition par élève →</a>
  <a class="calc-btn secondaire" href="/taux-absenteisme-scolaire/">Taux d’absentéisme DEPP →</a>
</div>

<h2>L’effet trompeur des périodes courtes</h2>
<p>Plus la période est courte, plus le taux fluctue. Sur une semaine de 8 demi-journées avec 20 élèves (160
demi-journées possibles), une seule journée d’absence d’un élève fait chuter le taux de plus d’un point. Ne
comparez jamais un taux hebdomadaire à un taux mensuel ou trimestriel.</p>

<h2>Comparer deux mois correctement</h2>
<p>Deux mois scolaires n’ont presque jamais le même nombre de jours travaillés. Comparez toujours les
<strong>pourcentages</strong>, jamais les volumes bruts d’absences. Et pour établir un bilan trimestriel ou annuel,
cumulez les demi-journées sur <a href="/statistiques-annee/">l’outil Statistiques de l’année</a> plutôt que de
faire la moyenne des pourcentages mensuels.</p>

<h2>Questions fréquentes</h2>
${faqHtml('interpreter')}`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Interpréter le taux', href: path }],
    jsonLd: [
      articleJsonLd({ path, headline: title, description }),
      faqJsonLd('interpreter')
    ]
  });
}

/* ================= Pages légales ================= */
function pageMentionsLegales() {
  const path = '/mentions-legales/';
  const title = 'Mentions légales — Cahier d’Appel';
  const description = 'Mentions légales de Cahier d’Appel : éditeur, hébergeur Cloudflare, indépendance vis-à-vis de l’Éducation nationale et portée des calculateurs.';

  const body = `<p class="eyebrow">INFORMATIONS LÉGALES</p>
<h1>Mentions légales</h1>
<p>Site édité à titre personnel. Conformément à la loi n° 2004-575 du 21 juin 2004 pour la confiance dans
l’économie numérique (LCEN), les informations d’identification de l’éditeur, personne physique, sont tenues à la
disposition de l’hébergeur.</p>
<h2 id="contact">Contact</h2>
<p>Une question, une erreur dans un calcul ou une suggestion d’outil ? Écrivez à
<a href="mailto:contact@fichesmalines.fr">contact@fichesmalines.fr</a> (même éditeur que Fiches Malines).
Nous répondons généralement sous quelques jours.</p>
<p><strong>Hébergement :</strong> Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis.</p>
<h2>Responsabilité et contenu</h2>
<p>Cahier d’Appel est un outil indépendant, non affilié au ministère de l’Éducation nationale ni à aucune académie.
Les calculateurs, modèles et synthèses réglementaires sont fournis à titre indicatif : vérifiez toujours vos
résultats et formulaires face aux consignes officielles de votre circonscription ou de votre DSDEN avant tout envoi
administratif.</p>
<p>Pour en savoir plus sur nos sources et notre fonctionnement sans collecte de données d’élèves, consultez les
pages <a href="/a-propos/">À propos</a> et <a href="/confidentialite/">Confidentialité</a>.</p>`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Mentions légales', href: path }]
  });
}

function pageConfidentialite() {
  const path = '/confidentialite/';
  const title = 'Confidentialité — Cahier d’Appel';
  const description = 'Politique de confidentialité de Cahier d’Appel : aucune donnée de classe n’est envoyée sur un serveur, tout reste dans le navigateur de l’enseignant.';

  const body = `<p class="eyebrow">DONNÉES PERSONNELLES</p>
<h1>Confidentialité</h1>
<p>Ce site ne demande aucune inscription. Les chiffres, listes d’élèves et modèles que vous saisissez dans les
calculateurs et générateurs restent exclusivement dans votre navigateur : ils ne sont jamais envoyés à un serveur,
ni enregistrés en base de données, ni partagés avec un tiers. Si vous rechargez la page, les valeurs saisies sont
effacées.</p>
<h2>Cookies publicitaires</h2>
<p>Le site est gratuit et financé par la publicité, diffusée par <strong>Google AdSense</strong>. Pour les
visiteurs de l’Espace économique européen, du Royaume-Uni et de la Suisse, le consentement est recueilli par le
message RGPD de Google, une plateforme de gestion du consentement certifiée : vous pouvez
<strong>autoriser</strong>, <strong>refuser</strong> ou <strong>personnaliser</strong> les finalités.</p>
<p>Si vous refusez, Google peut afficher des annonces non personnalisées, sans cookie publicitaire de ciblage, et
l’ensemble des outils fonctionne à l’identique. Vous pouvez modifier votre choix à tout moment via le lien
« Gérer mes cookies » en pied de page.</p>
<h2>Google et ses partenaires</h2>
<p>Google et ses partenaires publicitaires peuvent utiliser des cookies pour diffuser des annonces en fonction de
vos visites sur ce site et sur d’autres sites. Pour en savoir plus, consultez
<a href="https://policies.google.com/technologies/partner-sites" rel="noopener">la façon dont Google utilise les
données</a> et <a href="https://adssettings.google.com" rel="noopener">les paramètres des annonces Google</a>.</p>`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Confidentialité', href: path }]
  });
}

/* ================= Génération ================= */
let pages = 0;
// 9 pages existantes optimisées
ecrire('', pageAccueil()); pages++;
ecrire('par-eleve', pageParEleve()); pages++;
ecrire('statistiques-annee', pageStatsAnnee()); pages++;
ecrire('formule-cahier-appel', pageFormule()); pages++;
ecrire('remplir-cahier-appel', pageRemplir()); pages++;
ecrire('registre-appel-imprimer', pageImprimer()); pages++;
ecrire('calcul-registre-appel', pageRegistre()); pages++;
ecrire('absenteisme-scolaire', pageAbsenteisme()); pages++;
ecrire('interpreter-taux-presence', pageInterpreter()); pages++;

// 7 nouvelles pages SEO validées (>= 81/100) + À propos
ecrire('cahier-appel-excel', pageExcel()); pages++;
ecrire('cahier-appel-maternelle', pageMaternelle()); pages++;
ecrire('justificatif-absence-ecole', pageJustificatif()); pages++;
ecrire('signalement-absenteisme-scolaire', pageSignalement()); pages++;
ecrire('cahier-appel-en-ligne', pageEnLigne()); pages++;
ecrire('billet-de-retard-ecole', pageBilletRetard()); pages++;
ecrire('taux-absenteisme-scolaire', pageTauxAbsenteisme()); pages++;
ecrire('a-propos', pageAPropos()); pages++;

// Pages légales
ecrire('mentions-legales', pageMentionsLegales()); pages++;
ecrire('confidentialite', pageConfidentialite()); pages++;

const urls = [
  { loc: url('/'), priority: '1.0' },
  { loc: url('/registre-appel-imprimer/'), priority: '0.9' },
  { loc: url('/cahier-appel-excel/'), priority: '0.9' },
  { loc: url('/par-eleve/'), priority: '0.9' },
  { loc: url('/statistiques-annee/'), priority: '0.9' },
  { loc: url('/calcul-registre-appel/'), priority: '0.9' },
  { loc: url('/formule-cahier-appel/'), priority: '0.8' },
  { loc: url('/remplir-cahier-appel/'), priority: '0.8' },
  { loc: url('/cahier-appel-maternelle/'), priority: '0.8' },
  { loc: url('/justificatif-absence-ecole/'), priority: '0.8' },
  { loc: url('/signalement-absenteisme-scolaire/'), priority: '0.8' },
  { loc: url('/cahier-appel-en-ligne/'), priority: '0.8' },
  { loc: url('/absenteisme-scolaire/'), priority: '0.8' },
  { loc: url('/billet-de-retard-ecole/'), priority: '0.7' },
  { loc: url('/taux-absenteisme-scolaire/'), priority: '0.7' },
  { loc: url('/interpreter-taux-presence/'), priority: '0.7' },
  { loc: url('/a-propos/'), priority: '0.5' }
];

/* ---------- Assets ---------- */
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'assets', 'site.css'), CSS, 'utf8');

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#5856d6"/><rect x="16" y="12" width="32" height="40" rx="4" fill="none" stroke="#fff" stroke-width="4"/><line x1="22" y1="24" x2="34" y2="24" stroke="#fff" stroke-width="4" stroke-linecap="round"/><line x1="22" y1="32" x2="34" y2="32" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M22 40l4 4 8-8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
fs.writeFileSync(path.join(OUT, 'assets', 'favicon.svg'), favicon, 'utf8');

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#f5f5f7"/><rect x="0" y="0" width="1200" height="630" fill="none" stroke="#5856d6" stroke-width="16"/><text x="600" y="290" font-size="76" text-anchor="middle" fill="#1d1d1f" font-family="-apple-system,'Plus Jakarta Sans',sans-serif" font-weight="800">Cahier d’Appel</text><text x="600" y="365" font-size="30" text-anchor="middle" fill="#5856d6" font-family="-apple-system,'Plus Jakarta Sans',sans-serif" font-weight="600">Calcul du pourcentage de présence, gratuit et instantané</text></svg>`;
fs.writeFileSync(path.join(OUT, 'assets', 'og-cahierdappel.svg'), og, 'utf8');

/* ---------- Page 404 ---------- */
fs.writeFileSync(path.join(OUT, '404.html'), layout({
  path: '/404.html',
  title: 'Page introuvable — Cahier d’Appel',
  description: 'Cette adresse ne correspond à aucune page du site. Accédez au calculateur de pourcentage de présence, au modèle Excel et au registre d’appel à imprimer.',
  robots: 'noindex,follow',
  crumbs: null,
  body: `<h1>Page introuvable</h1>
<p class="lede">Cette adresse ne correspond à aucune page du site. Voici les outils et les guides disponibles.</p>
<ul class="liens-404">
  <li><a href="/"><b>Calculateur classe</b><span>Pourcentage de présence et d’absence immédiat</span></a></li>
  <li><a href="/par-eleve/"><b>Suivi par élève</b><span>Taux individuel et alerte seuil 4 demi-journées</span></a></li>
  <li><a href="/statistiques-annee/"><b>Statistiques annuelles</b><span>Cumul pondéré mois par mois de septembre à juin</span></a></li>
  <li><a href="/registre-appel-imprimer/"><b>Registre à imprimer (PDF)</b><span>Grille mensuelle paysage ou liste d’appel rapide</span></a></li>
  <li><a href="/cahier-appel-excel/"><b>Cahier d’appel Excel</b><span>Fichier .xls et .csv prêt avec formules NB.SI</span></a></li>
  <li><a href="/cahier-appel-en-ligne/"><b>Appel en ligne</b><span>Pointage du jour 100 % local et comparatif ONDE</span></a></li>
  <li><a href="/cahier-appel-maternelle/"><b>Maternelle (PS)</b><span>Calculateur spécial aménagement d’après-midi</span></a></li>
  <li><a href="/remplir-cahier-appel/"><b>Remplir le cahier</b><span>Codes de pointage, retards, sorties et erreurs</span></a></li>
  <li><a href="/formule-cahier-appel/"><b>La formule officielle</b><span>Présences possibles et tableau par mois</span></a></li>
  <li><a href="/calcul-registre-appel/"><b>Arrêter le registre</b><span>Clôture mensuelle, visa et conservation</span></a></li>
  <li><a href="/absenteisme-scolaire/"><b>Seuil 4 demi-journées</b><span>Équivalence en heures et procédure légale</span></a></li>
  <li><a href="/signalement-absenteisme-scolaire/"><b>Signalement IEN / DSDEN</b><span>Étapes 1er/2nd degré et fiche de suivi imprimable</span></a></li>
  <li><a href="/justificatif-absence-ecole/"><b>Mot d’absence</b><span>Générateur à copier/imprimer et art. L131-8</span></a></li>
  <li><a href="/billet-de-retard-ecole/"><b>Billets de retard</b><span>Planche de 4 coupons A4 et réglementation</span></a></li>
  <li><a href="/taux-absenteisme-scolaire/"><b>Taux d’absentéisme DEPP</b><span>Double calculateur Éducation nationale vs classe</span></a></li>
  <li><a href="/interpreter-taux-presence/"><b>Interpréter le taux</b><span>Ordres de grandeur et comparaison entre mois</span></a></li>
</ul>`
}), 'utf8');

/* ---------- robots.txt + sitemap.xml ---------- */
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${url('/sitemap.xml')}\n`, 'utf8');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${SITE.dateMaj}</lastmod><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), sitemapXml, 'utf8');

console.log(`${pages} pages générées (+ 404.html, sitemap.xml, robots.txt).`);
