/**
 * Contenus complémentaires et moteur de maillage interne par clusters thématiques — Cahier d'Appel.
 */

export const PLUS = {
  accueil: `<h2>Comment utiliser le calculateur du cahier d’appel</h2>
<p>Trois chiffres suffisent, tous disponibles en bas de votre cahier ou registre d’appel :</p>
<ol>
<li><strong>Le nombre d’élèves inscrits</strong> dans la classe sur la période (pour les arrivées ou départs en
cours de mois, voir les cas particuliers ci-dessous).</li>
<li><strong>Le nombre de demi-journées de classe</strong> sur la période : une journée complète compte pour
2 demi-journées, une matinée seule (mercredi en semaine à 4,5 jours) pour 1.</li>
<li><strong>Le total des demi-journées d’absence</strong> de tous les élèves, justifiées ou non.</li>
</ol>
<p>Le calculateur renvoie immédiatement les demi-journées possibles, les présences réelles, le pourcentage
de présence et le pourcentage d’absence : ce sont exactement les chiffres à reporter en bas de page du registre
ou dans le relevé mensuel transmis à la direction.</p>

<h2>Exemple chiffré : un mois de classe en élémentaire</h2>
<p>Une classe de CM1 de <strong>24 élèves</strong> a eu classe <strong>16 jours</strong> en novembre, dont
quatre mercredis matin : 12 journées complètes (24 demi-journées) et 4 matinées (4 demi-journées), soit
<strong>28 demi-journées</strong> de classe. Les absences cumulées du mois s’élèvent à <strong>21 demi-journées</strong>.</p>
<ul>
<li>Demi-journées possibles : 24 × 28 = <strong>672</strong></li>
<li>Présences réelles : 672 − 21 = <strong>651</strong></li>
<li>Pourcentage d’absence : 21 ÷ 672 × 100 = <strong>3,13 %</strong></li>
<li>Pourcentage de présence : <strong>96,88 %</strong></li>
</ul>

<h2>Les cas particuliers à ne pas oublier</h2>
<ul>
<li><strong>Élève arrivé ou radié en cours de mois</strong> : il ne compte que pour les demi-journées où il était
inscrit. Calculez ses demi-journées possibles à part puis ajoutez-les au total (le
<a href="/statistiques-annee/">cumul sur plusieurs périodes</a> gère aussi ces variations d’effectif).</li>
<li><strong>Petite Section de maternelle avec aménagement d’après-midi</strong> : la règle est spécifique depuis le
décret n° 2019-826 ; utilisez le <a href="/cahier-appel-maternelle/">calculateur dédié à la maternelle</a>.</li>
<li><strong>Sortie scolaire ou classe transplantée</strong> : l’élève qui y participe est présent ; celui qui reste à la
maison sans motif est absent.</li>
<li><strong>Retard</strong> : un retard se note à part (voir le <a href="/billet-de-retard-ecole/">billet de retard</a>)
et n’entre pas dans le pourcentage d’absence.</li>
<li><strong>Jour de grève sans accueil</strong> : la demi-journée n’est pas une demi-journée de classe pour les élèves
concernés ; elle n’est pas comptée dans les demi-journées possibles.</li>
</ul>
<p>Pour détailler la méthode, consultez <a href="/formule-cahier-appel/">la formule officielle du cahier d’appel</a> ;
pour automatiser ces calculs sur tableur, téléchargez notre <a href="/cahier-appel-excel/">modèle de cahier d’appel Excel</a>.</p>`,

  parEleve: `<h2>Comment lire le pourcentage d’absence d’un élève</h2>
<p>Le pourcentage individuel suit exactement la même logique que celui de la classe, rapporté à un seul enfant :</p>
<div class="callout"><p><strong>% d’absence de l’élève = demi-journées d’absence ÷ demi-journées de classe de la période × 100</strong></p></div>
<p>Sur un mois de <strong>40 demi-journées</strong>, un élève absent <strong>6 demi-journées</strong> affiche 15 %
d’absence (85 % de présence). Le même volume sur un trimestre de 120 demi-journées ne représente plus que 5 %.
Précisez toujours la période lorsque vous partagez un taux individuel avec la direction ou la famille.</p>

<h2>Quand un suivi individuel doit-il alerter ?</h2>
<p>Le pourcentage ne suffit pas à déclencher une procédure : seule compte la nature des absences. Dès
<strong>4 demi-journées d’absence sans motif légitime dans le même mois</strong>, la situation doit être portée à
la connaissance de la direction (voir <a href="/absenteisme-scolaire/">le seuil des 4 demi-journées</a> et la
<a href="/signalement-absenteisme-scolaire/">procédure de signalement à l’inspection académique</a>).</p>
<ul>
<li><strong>Absences ponctuelles et justifiées</strong> (maladie, rendez-vous médical) : simple suivi, sans signalement.</li>
<li><strong>Absences récurrentes le même jour</strong> (lundi matin, vendredi après-midi) : à repérer tôt pour ouvrir
le dialogue avec la famille.</li>
<li><strong>Taux de présence inférieur à 90 % sur un trimestre</strong> : échange conseillé avec les responsables,
même si les absences sont justifiées (voir <a href="/justificatif-absence-ecole/">les motifs légitimes</a>).</li>
</ul>

<h2>Bonnes pratiques de suivi mensuel</h2>
<p>Faites le point chaque fin de mois en distinguant les absences totales et la colonne <strong>injustifiées</strong>
ci-dessus : le calculateur vous alerte automatiquement dès qu’un élève atteint 4 demi-journées non justifiées.
Pour le bilan cumulé de la classe, utilisez les <a href="/statistiques-annee/">statistiques annuelles</a> et
<a href="/taux-absenteisme-scolaire/">le calcul du taux d’absentéisme DEPP</a>.</p>`,

  statsAnnee: `<h2>Pourquoi cumuler les demi-journées au lieu de faire la moyenne des pourcentages ?</h2>
<p>C’est l’erreur la plus fréquente dans les bilans de fin d’année. Les mois scolaires n’ont pas tous la même
durée : décembre, février ou avril comportent souvent deux fois moins de demi-journées que mars ou janvier en
raison des vacances. Faire la moyenne arithmétique des pourcentages mensuels donne le même poids à un mois court
qu’à un mois complet, ce qui fausse le taux annuel.</p>
<p>La méthode juste consiste à additionner les <strong>demi-journées possibles</strong> de chaque période d’un côté,
les <strong>demi-journées d’absence</strong> de l’autre, puis à calculer un unique pourcentage sur ces totaux. C’est
ce que fait automatiquement le tableau ci-dessus.</p>

<h2>Exemple sur un trimestre</h2>
<ul>
<li>Septembre : 600 demi-journées possibles, 9 absences (1,5 %)</li>
<li>Octobre : 750 demi-journées possibles, 30 absences (4,0 %)</li>
<li>Novembre : 700 demi-journées possibles, 14 absences (2,0 %)</li>
</ul>
<p>La moyenne simple des trois taux donnerait 2,50 %. Le vrai taux trimestriel est de
53 ÷ 2 050 × 100 = <strong>2,59 %</strong> d’absence, soit <strong>97,41 % de présence</strong>. L’écart se creuse
fortement dès qu’un mois court connaît une épidémie.</p>

<h2>Exploiter le bilan annuel en conseil d’école</h2>
<p>Le cumul annuel sert au rapport d’activité, au conseil d’école et au suivi pluriannuel de l’assiduité.
Comparez l’évolution d’une période à l’autre pour repérer les creux saisonniers (épidémies hivernales, veilles de
vacances). Pour obtenir chaque ligne mensuelle, partez du <a href="/">calculateur mensuel de la classe</a>, puis
exportez votre synthèse CSV ci-dessus.</p>`,

  formule: `<h2>Comment calculer les présences possibles dans le mois</h2>
<p>Les présences possibles (ou demi-journées possibles) d’un mois se déterminent en deux étapes :</p>
<ol>
<li><strong>Compter les demi-journées réellement travaillées dans le mois</strong> : 2 par journée complète, 1 par
matinée seule, 0 pour les week-ends, vacances, jours fériés, ponts et demi-journées banalisées sans élèves.</li>
<li><strong>Multiplier par le nombre d’élèves inscrits</strong>. En cas d’arrivée ou de radiation en cours de mois,
calculez les demi-journées possibles de l’élève concerné au prorata de sa présence sur les listes.</li>
</ol>
<p>Exemple : 25 élèves, 18 jours de classe dont 4 mercredis matin = 14 journées complètes (28 demi-journées) +
4 matinées (4 demi-journées) = <strong>32 demi-journées</strong>. Présences possibles : 25 × 32 = <strong>800</strong>.
Avec 24 demi-journées d’absence, les présences réelles atteignent <strong>776</strong>, soit <strong>97 % de présence</strong>.</p>

<h2>Repères : combien de demi-journées de classe dans un mois ?</h2>
<p>À titre de vérification rapide (à ajuster selon votre zone de vacances et les jours fériés) :</p>
<div class="scroll-x">
<table class="tableau-info">
<thead><tr><th>Type de mois scolaire</th><th>Semaine de 4 jours (L-M-J-V)</th><th>Semaine de 4,5 jours (+ mercredi matin)</th></tr></thead>
<tbody>
<tr><td>Mois complet sans vacances (4 semaines pleines)</td><td>16 à 18 jours = <strong>32 à 36 demi-journées</strong></td><td>20 à 22 jours = <strong>36 à 40 demi-journées</strong></td></tr>
<tr><td>Mois avec 1 semaine de vacances</td><td>12 à 14 jours = <strong>24 à 28 demi-journées</strong></td><td>15 à 17 jours = <strong>27 à 31 demi-journées</strong></td></tr>
<tr><td>Mois avec 2 semaines de vacances (décembre, février, avril)</td><td>8 à 10 jours = <strong>16 à 20 demi-journées</strong></td><td>10 à 12 jours = <strong>18 à 22 demi-journées</strong></td></tr>
</tbody>
</table>
</div>

<h2>Les 4 erreurs qui faussent le calcul</h2>
<ul>
<li><strong>Compter en journées au lieu de demi-journées</strong> : le décompte d’absences est divisé par deux.</li>
<li><strong>Oublier de retirer un jour férié ou un pont</strong> : les présences possibles sont gonflées artificiellement.</li>
<li><strong>Inclure les retards dans les absences</strong> : un retard n’est pas une demi-journée d’absence.</li>
<li><strong>Faire la moyenne des pourcentages mensuels</strong> : additionnez toujours les demi-journées sur
<a href="/statistiques-annee/">les statistiques annuelles</a>.</li>
</ul>
<p>Pour la clôture mensuelle du registre officiel et le visa de la direction, consultez
<a href="/calcul-registre-appel/">comment arrêter le registre d’appel journalier</a>, ou automatisez la formule
sur <a href="/cahier-appel-excel/">notre modèle Excel gratuit</a>.</p>`,

  imprimer: `<h2>Comment remplir la grille ou la feuille d’appel imprimée</h2>
<p>Chaque ligne correspond à un élève et chaque paire de colonnes à une journée de classe (<strong>M</strong> pour le
matin, <strong>A</strong> pour l’après-midi). Adoptez une convention simple et tenez-vous-y toute l’année :</p>
<ul>
<li><strong>Case vide</strong> : élève présent.</li>
<li><strong>Trait vertical ou barre oblique (/)</strong> : absence constatée à l’appel, complétée en <strong>X</strong>
si elle reste non justifiée, ou annotée d’un code court (<strong>M</strong> maladie, <strong>J</strong> justifiée).</li>
<li><strong>R</strong> : retard (ne compte pas dans le total des demi-journées d’absence).</li>
</ul>

<h2>Du papier au pourcentage de fin de mois</h2>
<p>En fin de mois, additionnez la colonne <em>Total</em> de droite pour obtenir le cumul des demi-journées d’absence
de la classe. Reportez ce chiffre dans le <a href="/">calculateur de présence</a> pour obtenir le taux mensuel en
quelques secondes, ou dans le <a href="/par-eleve/">suivi par élève</a> pour repérer le seuil des 4 demi-journées.</p>

<h2>Conseils d’impression et d’export en PDF</h2>
<ul>
<li><strong>Enregistrer en PDF</strong> : cliquez sur « Imprimer / Enregistrer en PDF », puis choisissez
<em>Enregistrer au format PDF</em> comme imprimante de destination.</li>
<li><strong>Orientation automatique</strong> : la grille mensuelle bascule en <strong>A4 paysage</strong> pour que les
colonnes restent lisibles au stylo ; la feuille d’appel rapide (sortie, APC, remplacement) s’imprime en
<strong>A4 portrait</strong>.</li>
<li><strong>Version modifiable sur tableur</strong> : si vous préférez saisir au clavier avec calculs automatiques,
utilisez notre <a href="/cahier-appel-excel/">cahier d’appel Excel gratuit</a> ou le
<a href="/cahier-appel-en-ligne/">cahier d’appel en ligne sans inscription</a>.</li>
</ul>`
};

/* ================= Moteur de clusters thématiques =================
   4 clusters distincts :
   - calcul       : calculateurs et statistiques de présence/absentéisme
   - modeles      : impression PDF, Excel, appel en ligne, billets
   - tenue        : remplissage, formule, arrêt du registre, maternelle, lecture
   - absenteisme  : seuil 4 demi-journées, signalement, justificatifs
*/
export const CATALOGUE = [
  {
    path: '/',
    cluster: 'calcul',
    titre: 'Calculateur cahier d’appel (classe entière)',
    desc: 'Pourcentage de présence et d’absence mensuel instantané.',
    proches: ['/par-eleve/', '/formule-cahier-appel/', '/statistiques-annee/', '/registre-appel-imprimer/', '/cahier-appel-excel/', '/cahier-appel-maternelle/']
  },
  {
    path: '/par-eleve/',
    cluster: 'calcul',
    titre: 'Suivi d’absence par élève',
    desc: 'Taux individuel et alerte automatique au seuil de 4 demi-journées.',
    proches: ['/', '/absenteisme-scolaire/', '/signalement-absenteisme-scolaire/', '/statistiques-annee/', '/interpreter-taux-presence/', '/taux-absenteisme-scolaire/']
  },
  {
    path: '/statistiques-annee/',
    cluster: 'calcul',
    titre: 'Statistiques de présence sur l’année',
    desc: 'Cumul pondéré mois par mois de septembre à juin et export CSV.',
    proches: ['/', '/formule-cahier-appel/', '/interpreter-taux-presence/', '/taux-absenteisme-scolaire/', '/cahier-appel-excel/', '/calcul-registre-appel/']
  },
  {
    path: '/taux-absenteisme-scolaire/',
    cluster: 'calcul',
    titre: 'Taux d’absentéisme scolaire (DEPP)',
    desc: 'Double calculateur : méthode Éducation nationale vs taux d’absence brut.',
    proches: ['/absenteisme-scolaire/', '/signalement-absenteisme-scolaire/', '/interpreter-taux-presence/', '/par-eleve/', '/', '/statistiques-annee/']
  },
  {
    path: '/registre-appel-imprimer/',
    cluster: 'modeles',
    titre: 'Registre et feuille d’appel à imprimer (PDF)',
    desc: 'Grille mensuelle paysage ou liste d’appel rapide avec noms saisissables.',
    proches: ['/cahier-appel-excel/', '/cahier-appel-en-ligne/', '/remplir-cahier-appel/', '/calcul-registre-appel/', '/billet-de-retard-ecole/', '/']
  },
  {
    path: '/cahier-appel-excel/',
    cluster: 'modeles',
    titre: 'Cahier d’appel Excel gratuit (.xls / .csv)',
    desc: 'Générateur de fichier tableur avec formules NB.SI et taux automatiques.',
    proches: ['/registre-appel-imprimer/', '/cahier-appel-en-ligne/', '/formule-cahier-appel/', '/', '/statistiques-annee/', '/remplir-cahier-appel/']
  },
  {
    path: '/cahier-appel-en-ligne/',
    cluster: 'modeles',
    titre: 'Cahier d’appel en ligne et numérique',
    desc: 'Appel rapide du jour 100 % local et comparatif ONDE, Edumoov, papier.',
    proches: ['/registre-appel-imprimer/', '/cahier-appel-excel/', '/remplir-cahier-appel/', '/calcul-registre-appel/', '/', '/cahier-appel-maternelle/']
  },
  {
    path: '/billet-de-retard-ecole/',
    cluster: 'modeles',
    titre: 'Billets de retard école à imprimer',
    desc: 'Planche A4 de 4 coupons personnalisés et réglementation (art. D.411-6).',
    proches: ['/justificatif-absence-ecole/', '/remplir-cahier-appel/', '/registre-appel-imprimer/', '/absenteisme-scolaire/', '/calcul-registre-appel/', '/']
  },
  {
    path: '/formule-cahier-appel/',
    cluster: 'tenue',
    titre: 'La formule officielle du cahier d’appel',
    desc: 'Présences possibles, demi-journées par mois et exemples pas à pas.',
    proches: ['/', '/calcul-registre-appel/', '/statistiques-annee/', '/cahier-appel-excel/', '/cahier-appel-maternelle/', '/interpreter-taux-presence/']
  },
  {
    path: '/remplir-cahier-appel/',
    cluster: 'tenue',
    titre: 'Comment remplir le cahier d’appel enseignant',
    desc: 'Codes de pointage, retards, sorties, APC et erreurs à éviter.',
    proches: ['/calcul-registre-appel/', '/registre-appel-imprimer/', '/cahier-appel-maternelle/', '/cahier-appel-en-ligne/', '/billet-de-retard-ecole/', '/']
  },
  {
    path: '/calcul-registre-appel/',
    cluster: 'tenue',
    titre: 'Arrêter le registre d’appel journalier',
    desc: 'Clôture mensuelle, conservation des archives et contrôles administratifs.',
    proches: ['/remplir-cahier-appel/', '/formule-cahier-appel/', '/registre-appel-imprimer/', '/cahier-appel-en-ligne/', '/', '/absenteisme-scolaire/']
  },
  {
    path: '/cahier-appel-maternelle/',
    cluster: 'tenue',
    titre: 'Cahier d’appel en maternelle (PS, MS, GS)',
    desc: 'Calculateur spécial Petite Section aménagée et décret n° 2019-826.',
    proches: ['/', '/remplir-cahier-appel/', '/absenteisme-scolaire/', '/justificatif-absence-ecole/', '/registre-appel-imprimer/', '/formule-cahier-appel/']
  },
  {
    path: '/interpreter-taux-presence/',
    cluster: 'tenue',
    titre: 'Interpréter un taux de présence scolaire',
    desc: 'Ordres de grandeur, effet des périodes courtes et suivi individuel.',
    proches: ['/taux-absenteisme-scolaire/', '/par-eleve/', '/statistiques-annee/', '/absenteisme-scolaire/', '/', '/formule-cahier-appel/']
  },
  {
    path: '/absenteisme-scolaire/',
    cluster: 'absenteisme',
    titre: 'Absentéisme scolaire : seuil des 4 demi-journées',
    desc: 'Équivalence en heures, cadre légal et rôle de l’enseignant.',
    proches: ['/signalement-absenteisme-scolaire/', '/justificatif-absence-ecole/', '/taux-absenteisme-scolaire/', '/par-eleve/', '/cahier-appel-maternelle/', '/billet-de-retard-ecole/']
  },
  {
    path: '/signalement-absenteisme-scolaire/',
    cluster: 'absenteisme',
    titre: 'Signalement d’absentéisme à l’inspection (IEN / DSDEN)',
    desc: 'Étapes 1er/2nd degré et fiche récapitulative de suivi à imprimer.',
    proches: ['/absenteisme-scolaire/', '/justificatif-absence-ecole/', '/taux-absenteisme-scolaire/', '/par-eleve/', '/calcul-registre-appel/', '/remplir-cahier-appel/']
  },
  {
    path: '/justificatif-absence-ecole/',
    cluster: 'absenteisme',
    titre: 'Justificatif d’absence école et motifs légitimes',
    desc: 'Générateur de mot d’absence à copier/imprimer et article L131-8.',
    proches: ['/absenteisme-scolaire/', '/signalement-absenteisme-scolaire/', '/billet-de-retard-ecole/', '/cahier-appel-maternelle/', '/remplir-cahier-appel/', '/par-eleve/']
  }
];

const INDEX_CATALOGUE = new Map(CATALOGUE.map((p) => [p.path, p]));

/** Bloc « Ressources associées » fondé sur la proximité thématique (cluster + pages ponts). */
export function aLireAussi(path) {
  const courant = INDEX_CATALOGUE.get(path);
  if (!courant) return '';
  const items = courant.proches
    .map((href) => INDEX_CATALOGUE.get(href))
    .filter(Boolean)
    .map((p) => `<li><a href="${p.path}"><b>${p.titre}</b><span>${p.desc}</span></a></li>`)
    .join('\n');
  return `<section class="a-lire" aria-labelledby="a-lire-titre">
<h2 id="a-lire-titre">Outils et guides complémentaires</h2>
<p class="a-lire-intro">Pour aller plus loin sur le même sujet :</p>
<ul>
${items}
</ul>
</section>`;
}
