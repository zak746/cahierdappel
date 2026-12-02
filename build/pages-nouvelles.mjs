/**
 * Nouvelles pages SEO à fort potentiel (notées >= 81/100) + page À propos — Cahier d'Appel.
 * Chaque page possède son outil interactif ou modèle téléchargeable/imprimable,
 * ses propres questions FAQ (visibles + JSON-LD) et des données structurées dédiées.
 */
import { SITE, layout, articleJsonLd, outilJsonLd } from './site.mjs';

export const FAQ_NOUVELLES = {
  excel: [
    {
      q: 'Le fichier téléchargé fonctionne-t-il aussi sur LibreOffice Calc et Google Sheets ?',
      r: 'Oui. Le fichier Excel (.xls) généré ici utilise des formules standards (NB.SI / COUNTIF et SOMME / SUM) reconnues nativement par Microsoft Excel, LibreOffice Calc, Collabora (Apps.education) et Google Sheets.'
    },
    {
      q: 'Quelle lettre saisir dans les cases pour que le total se calcule tout seul ?',
      r: 'Saisissez la lettre A dans chaque demi-journée d’absence (matin ou après-midi). La colonne Total compte automatiquement le nombre de A par élève, et le récapitulatif en bas de feuille met à jour les présences réelles et le pourcentage de présence.'
    },
    {
      q: 'Peut-on pré-remplir la liste des élèves avant de télécharger le fichier ?',
      r: 'Oui : collez les noms de vos élèves (un par ligne) dans le champ prévu ci-dessus. Tout se génère dans votre navigateur ; aucun nom d’élève n’est envoyé sur un serveur.'
    },
    {
      q: 'Un cahier d’appel Excel remplace-t-il le registre papier officiel ?',
      r: 'Il facilite le suivi quotidien et les calculs mensuels, mais beaucoup de circonscriptions demandent encore un registre papier signé ou une impression mensuelle archivée à l’école. Vérifiez la règle en vigueur auprès de votre direction.'
    }
  ],

  maternelle: [
    {
      q: 'L’instruction est-elle obligatoire dès la Petite Section de maternelle ?',
      r: 'Oui. Depuis la rentrée 2019 (loi pour une école de la confiance), l’instruction est obligatoire dès l’âge de 3 ans, c’est-à-dire dès la Petite Section. Les élèves de Toute Petite Section (moins de 3 ans) ne sont pas soumis à cette obligation.'
    },
    {
      q: 'Comment noter dans le cahier d’appel un élève de PS qui ne vient pas l’après-midi ?',
      r: 'Même avec un aménagement officiel d’après-midi (décret n° 2019-826), l’élève n’est pas physiquement sous la responsabilité de l’école l’après-midi : on indique donc son absence sur cette demi-journée avec un code distinct (par exemple « Am »), afin qu’elle ne soit jamais comptée comme absence injustifiée.'
    },
    {
      q: 'Les après-midis aménagés en Petite Section déclenchent-ils un signalement d’absentéisme ?',
      r: 'Non. Dès lors que l’aménagement a été demandé par écrit par la famille, validé après échange avec le directeur et transmis à l’IEN, ces demi-journées ne constituent pas de l’absentéisme injustifié.'
    },
    {
      q: 'Pourquoi le taux de présence brut est-il souvent plus bas en Petite Section ?',
      r: 'Parce que si les après-midis aménagés sont comptés dans les demi-journées d’absence alors que l’élève est inscrit à temps plein, ils abaissent mécaniquement le pourcentage brut. Le calculateur ci-dessus sépare le taux réglementaire brut et le taux d’assiduité corrigé des aménagements.'
    },
    {
      q: 'L’aménagement d’après-midi est-il possible en Moyenne ou Grande Section ?',
      r: 'Non. Le décret n° 2019-826 réserve cet aménagement exclusivement à la Petite Section. En MS et GS, la présence est attendue matin et après-midi, sauf motif médical ou projet d’accueil individualisé (PAI).'
    }
  ],

  justificatif: [
    {
      q: 'Quels sont les quatre motifs légitimes d’absence reconnus par la loi ?',
      r: 'L’article L131-8 du Code de l’éducation retient quatre motifs : la maladie de l’enfant (ou une maladie transmissible dans sa famille), une réunion solennelle de famille, un empêchement résultant de la difficulté accidentelle des communications, et l’absence temporaire des personnes responsables lorsque les enfants les suivent.'
    },
    {
      q: 'Un certificat médical est-il obligatoire dès le premier jour d’absence ?',
      r: 'Non pour une maladie bénigne courante : un mot écrit des responsables légaux suffit généralement. En revanche, un certificat médical est exigé en cas de maladie contagieuse soumise à éviction scolaire (avant le retour en classe) ou lorsque le règlement de l’établissement le prévoit sur des absences prolongées ou répétées.'
    },
    {
      q: 'Dans quel délai les parents doivent-ils justifier une absence ?',
      r: 'Les responsables légaux doivent prévenir l’école sans délai (le matin même par téléphone, messagerie ou ENT) puis confirmer le motif par écrit au retour de l’élève, en pratique sous 48 heures.'
    },
    {
      q: 'Un départ en vacances hors congés scolaires est-il un motif légitime ?',
      r: 'En principe non : les vacances familiales de convenance ne font pas partie des motifs légitimes, même annoncées à l’avance. Seul le cas d’impératifs professionnels majeurs empêchant les responsables de prendre leurs congés pendant les vacances scolaires est apprécié au cas par cas par l’autorité académique.'
    },
    {
      q: 'Une absence justifiée disparaît-elle du taux de présence du cahier d’appel ?',
      r: 'Non. Dans le cahier d’appel, toute absence réelle (justifiée ou non) compte dans le calcul du pourcentage de présence de la classe. La justification évite uniquement qu’elle soit comptabilisée dans le seuil des 4 demi-journées non justifiées.'
    }
  ],

  signalement: [
    {
      q: 'À partir de combien d’absences faut-il envoyer un signalement à l’inspection académique ?',
      r: 'La procédure s’enclenche à partir de 4 demi-journées d’absence sans motif légitime ni excuses valables dans le même mois. Si les démarches internes (contact famille, équipe ou commission éducative) ne suffisent pas ou si les absences persistent, le dossier est transmis à l’IEN (1er degré) ou à la DSDEN (2nd degré).'
    },
    {
      q: 'Qui envoie officiellement la fiche de signalement d’absentéisme ?',
      r: 'Dans le 1er degré, l’enseignant alerte le directeur d’école, qui formalise et transmet le signalement à l’IEN de circonscription (qui relaie à l’IA-DASEN). Dans le 2nd degré, la transmission relève du chef d’établissement avec l’appui de la vie scolaire et du CPE.'
    },
    {
      q: 'Que se passe-t-il au seuil des 10 demi-journées d’absence non justifiées ?',
      r: 'Un renouvellement de signalement est adressé à l’IA-DASEN avec l’ensemble des démarches déjà entreprises. L’autorité académique peut convoquer la famille, prononcer un avertissement formel, mobiliser les services sociaux ou, en dernier recours après échec de l’accompagnement, saisir le procureur de la République.'
    },
    {
      q: 'Où trouver le formulaire officiel de signalement de mon département ?',
      r: 'Chaque DSDEN publie sa propre fiche de signalement (ou un portail dédié) sur l’intranet académique ou le site de circonscription. L’outil imprimable ci-dessus vous permet de préparer proprement l’historique chiffré et la chronologie des démarches à reporter ou joindre au formulaire officiel.'
    },
    {
      q: 'La fiche préparée sur cette page est-elle enregistrée quelque part ?',
      r: 'Non. Toutes les informations saisies restent exclusivement dans votre navigateur et disparaissent dès que vous fermez ou rechargez l’onglet. Aucune donnée personnelle d’élève n’est transmise ni stockée.'
    }
  ],

  enLigne: [
    {
      q: 'ONDE permet-il de faire l’appel quotidien en classe ?',
      r: 'Non. ONDE (Outil Numérique pour la Direction d’École) est réservé à la gestion administrative par la direction (admissions, effectifs, radiations, passages). Il ne propose pas d’interface d’appel quotidien matin/après-midi pour chaque enseignant.'
    },
    {
      q: 'Les noms saisis dans la feuille d’appel en ligne de cette page sont-ils envoyés sur internet ?',
      r: 'Non, jamais. L’outil fonctionne intégralement en local dans votre navigateur. Par défaut, rien n’est conservé après fermeture de la page ; si vous cochez la mémorisation locale, la liste reste uniquement dans le stockage local de votre propre appareil et peut être effacée en un clic.'
    },
    {
      q: 'Un cahier d’appel numérique dispense-t-il d’un registre papier ?',
      r: 'Cela dépend des consignes de votre circonscription. Beaucoup d’écoles utilisent un outil numérique au quotidien et impriment un récapitulatif mensuel signé pour l’archivage physique, tout en gardant une feuille papier prête pour les sorties ou les remplacements.'
    },
    {
      q: 'Quelle solution numérique privilégier pour respecter le RGPD à l’école ?',
      r: 'Privilégiez les outils institutionnels (tableur sur Apps.education.fr, ENT académique) ou des solutions ayant fait l’objet d’un accord de la direction et conformes au RGPD, ou encore un outil 100 % local sans hébergement distant comme celui proposé sur cette page.'
    }
  ],

  billetRetard: [
    {
      q: 'Un retard compte-t-il comme une demi-journée d’absence dans le cahier d’appel ?',
      r: 'Non. Tant que l’élève assiste effectivement à la demi-journée de classe, il est compté présent dans le calcul du pourcentage de présence. Le retard se consigne à part (colonne d’observations ou registre des retards).'
    },
    {
      q: 'Que prévoit la réglementation en cas de retards répétés à l’école ?',
      r: 'La ponctualité découle de l’obligation d’assiduité et est encadrée par le règlement intérieur de l’école (article D.411-6 du Code de l’éducation). En cas de retards fréquents qui perturbent la classe et les apprentissages, le directeur rappelle le règlement par écrit puis peut réunir l’équipe éducative.'
    },
    {
      q: 'Combien de billets de retard tiennent sur une page A4 imprimée ?',
      r: 'La planche générée ci-dessus place exactement 4 billets sur une seule feuille A4 en portrait, avec des bordures nettes prêtes à découper au massicot ou aux ciseaux.'
    },
    {
      q: 'Un enseignant peut-il refuser l’entrée en classe d’un élève en retard ?',
      r: 'En école primaire, un élève soumis à l’obligation scolaire ne peut pas être renvoyé seul dehors : il est accueilli selon les modalités prévues par le règlement intérieur (souvent passage par la direction ou remise du billet de retard), tout en assurant sa sécurité.'
    }
  ],

  tauxAbsenteisme: [
    {
      q: 'Quelle différence entre taux d’absence de la classe et taux d’absentéisme Éducation nationale ?',
      r: 'Le taux d’absence de classe rapporte le total des demi-journées d’absence (justifiées ou non) aux demi-journées possibles. Le taux d’absentéisme de la DEPP (Éducation nationale) mesure la part d’élèves ayant cumulé au moins 4 demi-journées d’absence non justifiées dans le mois.'
    },
    {
      q: 'Qu’est-ce que le taux d’absentéisme lourd ?',
      r: 'Selon les indicateurs ministériels, l’absentéisme lourd correspond à la proportion d’élèves qui cumulent plus de 10 demi-journées d’absence non justifiées sur le même mois.'
    },
    {
      q: 'Pourquoi une classe à 96 % de présence peut-elle avoir un taux d’absentéisme élevé ?',
      r: 'Si 3 élèves sur 25 cumulent chacun 4 demi-journées non justifiées dans un mois de 36 demi-journées, le taux d’absence brut de la classe n’est que de 1,3 %, mais le taux d’absentéisme DEPP atteint déjà 12 % (3 ÷ 25).'
    },
    {
      q: 'Quelles absences faut-il inclure pour calculer le taux d’absentéisme DEPP ?',
      r: 'Uniquement les absences sans motif légitime ni excuses valables. Les absences médicales ou familiales justifiées entrent dans le taux d’absence brut du cahier d’appel, mais pas dans le taux d’absentéisme réglementaire.'
    }
  ]
};

function faqHtml(cle) {
  const liste = FAQ_NOUVELLES[cle];
  return `<div class="faq">
${liste.map((f) => `<details><summary>${f.q}</summary><p>${f.r}</p></details>`).join('\n')}
</div>`;
}

function faqJsonLd(cle) {
  const liste = FAQ_NOUVELLES[cle];
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: liste.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.r }
    }))
  };
}

/* ================= 1. CAHIER D'APPEL EXCEL ================= */
export function pageExcel() {
  const path = '/cahier-appel-excel/';
  const title = 'Cahier d’appel Excel gratuit : modèle et formules prêtes';
  const description = 'Téléchargez un cahier d’appel Excel (.xls / .csv) personnalisé avec formules automatiques NB.SI et taux de présence. Compatible Excel et LibreOffice Calc.';

  const body = `<div class="intro-calc">
<div class="intro"><p class="eyebrow">MODÈLE TABLEUR GRATUIT</p>
<h1>Cahier d’appel Excel gratuit : fichier prêt à télécharger</h1></div>
<p class="lede">Paramétrez votre classe, le mois et le nombre de jours ouvrés, puis téléchargez un vrai
fichier Excel (<code>.xls</code>) contenant déjà les colonnes matin/après-midi et les formules automatiques de
calcul (<code>NB.SI</code>, présences possibles et pourcentage de présence).</p>

<div class="calc">
  <div class="calc-champs">
    <div class="calc-champ">
      <label for="ex-classe">Classe (facultatif)</label>
      <input type="text" id="ex-classe" placeholder="Ex. CM1 — École Pasteur" value="Classe">
    </div>
    <div class="calc-champ">
      <label for="ex-mois">Mois et année</label>
      <input type="text" id="ex-mois" placeholder="Ex. Janvier 2027" value="Mois en cours">
    </div>
    <div class="calc-champ">
      <label for="ex-eleves">Nombre d’élèves (1 à 40)</label>
      <input type="number" id="ex-eleves" min="1" max="40" value="25" inputmode="numeric">
    </div>
    <div class="calc-champ">
      <label for="ex-jours">Jours de classe (1 à 23)</label>
      <input type="number" id="ex-jours" min="1" max="23" value="18" inputmode="numeric">
    </div>
  </div>
  <div class="calc-champ" style="margin-top:12px">
    <label for="ex-noms">Liste des élèves (facultatif — 1 nom par ligne, reste 100 % local)</label>
    <textarea id="ex-noms" placeholder="Laissez vide pour des lignes vierges Élève 1, Élève 2… ou collez votre liste ici."></textarea>
  </div>
  <div class="calc-resultats">
    <div class="calc-resultat"><b>Colonnes demi-j.</b><span id="ex-col">36</span></div>
    <div class="calc-resultat"><b>Présences possibles</b><span id="ex-poss">900</span></div>
    <div class="calc-resultat accent"><b>Formules incluses</b><span>Auto</span></div>
  </div>
  <div class="calc-actions">
    <button type="button" class="calc-btn" id="ex-dl-xls">Télécharger pour Excel / Calc (.xls)</button>
    <button type="button" class="calc-btn secondaire" id="ex-dl-csv">Télécharger en CSV (.csv)</button>
    <span class="calc-feedback" id="ex-fb" aria-live="polite"></span>
  </div>
</div>
</div>

<h2>Comment fonctionne le fichier Excel généré ?</h2>
<p>Le modèle généré s’ouvre directement dans <strong>Microsoft Excel</strong>, <strong>LibreOffice Calc</strong>
et <strong>Google Sheets</strong>. Il comprend une ligne par élève, deux colonnes par journée de classe
(<strong>M</strong> = matin, <strong>A</strong> = après-midi), une colonne de total individuel et un bloc
récapitulatif en bas de tableau.</p>
<ul>
<li>Laissez la cellule vide lorsque l’élève est <strong>présent</strong>.</li>
<li>Saisissez <strong><code>A</code></strong> pour une demi-journée d’absence : le total de l’élève, le total de la
classe, les présences réelles et le <strong>% de présence</strong> se recalculent automatiquement.</li>
<li>Saisissez <strong><code>R</code></strong> pour noter un retard : il reste visible dans la grille sans être
comptabilisé comme une absence.</li>
</ul>

<h2>Les 4 formules Excel à connaître pour personnaliser votre feuille</h2>
<p>Si vous construisez ou adaptez votre propre classeur (pour une classe de 25 élèves en lignes 5 à 29 et
36 demi-journées en colonnes <code>B</code> à <code>AK</code>) :</p>
<div class="scroll-x">
<table class="tableau-info">
<thead><tr><th>Indicateur</th><th>Formule Excel / LibreOffice Calc (français)</th><th>Rôle</th></tr></thead>
<tbody>
<tr><td><strong>Absences d’un élève</strong></td><td><code>=NB.SI(B5:AK5;"A")</code></td><td>Compte les demi-journées marquées <code>A</code> sur la ligne.</td></tr>
<tr><td><strong>Total absences classe</strong></td><td><code>=SOMME(AL5:AL29)</code></td><td>Additionne les absences de tous les élèves du mois.</td></tr>
<tr><td><strong>Présences possibles</strong></td><td><code>=NBVAL(A5:A29)*36</code></td><td>Effectif inscrit × nombre de demi-journées de classe.</td></tr>
<tr><td><strong>% de présence</strong></td><td><code>=(Présences_possibles-Total_absences)/Présences_possibles</code></td><td>À afficher au format pourcentage (<code>0,0 %</code>).</td></tr>
</tbody>
</table>
</div>

<h2>Mise en forme conditionnelle et vérification rapide</h2>
<p>Pour repérer les absences d’un coup d’œil dans Excel ou LibreOffice Calc, sélectionnez la zone de pointage puis
ajoutez deux règles de mise en forme conditionnelle : texte égal à <strong><code>A</code></strong> sur fond rouge
clair, et texte égal à <strong><code>R</code></strong> sur fond jaune pâle. Pensez également à verrouiller la colonne
des totaux et le bloc de synthèse en bas de feuille pour éviter d’effacer une formule par mégarde.</p>
<p>Vous préférez une grille vierge prête à cocher au stylo ou à enregistrer en PDF ? Rendez-vous sur le
<a href="/registre-appel-imprimer/">registre et feuille d’appel à imprimer</a>. Pour vérifier un calcul sans ouvrir
de tableur, utilisez le <a href="/">calculateur en ligne</a>.</p>

<h2>Questions fréquentes</h2>
${faqHtml('excel')}

<script>
(function () {
  var elClasse = document.getElementById('ex-classe');
  var elMois = document.getElementById('ex-mois');
  var elE = document.getElementById('ex-eleves');
  var elJ = document.getElementById('ex-jours');
  var elNoms = document.getElementById('ex-noms');
  var fb = document.getElementById('ex-fb');

  function escXml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getListe() {
    var nb = Math.min(40, Math.max(1, parseInt(elE.value, 10) || 25));
    var j = Math.min(23, Math.max(1, parseInt(elJ.value, 10) || 18));
    var saisis = elNoms.value.split(/\\r?\\n/).map(function (s) { return s.trim(); }).filter(Boolean);
    var noms = [];
    var totalE = saisis.length > 0 ? Math.min(40, Math.max(nb, saisis.length)) : nb;
    for (var i = 0; i < totalE; i++) noms.push(saisis[i] || ('Élève ' + (i + 1)));
    return { noms: noms, j: j, dj: j * 2 };
  }

  function maj() {
    var d = getListe();
    document.getElementById('ex-col').textContent = d.dj;
    document.getElementById('ex-poss').textContent = (d.noms.length * d.dj).toLocaleString('fr-FR');
  }

  function telecharger(contenu, mime, nom) {
    var blob = new Blob([contenu], { type: mime });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = nom;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    fb.textContent = 'Fichier téléchargé : ' + nom;
  }

  function genererXls() {
    var d = getListe();
    var classe = elClasse.value.trim() || 'Classe';
    var mois = elMois.value.trim() || 'Mois';
    var nE = d.noms.length;
    var dj = d.dj;
    var rows = [];
    rows.push('<Row><Cell ss:StyleID="title"><Data ss:Type="String">' + escXml('Cahier d’appel — ' + classe + ' — ' + mois) + '</Data></Cell></Row>');
    rows.push('<Row><Cell ss:StyleID="note"><Data ss:Type="String">Saisissez A pour une demi-journée d’absence, R pour un retard (non compté). Formules automatiques en fin de ligne et en bas de feuille.</Data></Cell></Row>');

    var rJ = '<Row><Cell ss:StyleID="hdr"><Data ss:Type="String">Élève</Data></Cell>';
    for (var day = 1; day <= d.j; day++) {
      rJ += '<Cell ss:StyleID="hdr" ss:MergeAcross="1"><Data ss:Type="String">J' + day + '</Data></Cell>';
    }
    rJ += '<Cell ss:StyleID="hdr"><Data ss:Type="String">Total abs. (½ j.)</Data></Cell><Cell ss:StyleID="hdr"><Data ss:Type="String">% présence</Data></Cell></Row>';
    rows.push(rJ);

    var rMA = '<Row><Cell ss:StyleID="hdr"><Data ss:Type="String">Nom / Prénom</Data></Cell>';
    for (var k = 1; k <= d.j; k++) {
      rMA += '<Cell ss:StyleID="hdr"><Data ss:Type="String">M</Data></Cell><Cell ss:StyleID="hdr"><Data ss:Type="String">A</Data></Cell>';
    }
    rMA += '<Cell ss:StyleID="hdr"><Data ss:Type="String">Auto</Data></Cell><Cell ss:StyleID="hdr"><Data ss:Type="String">Auto</Data></Cell></Row>';
    rows.push(rMA);

    for (var i = 0; i < nE; i++) {
      var r = '<Row><Cell ss:StyleID="nom"><Data ss:Type="String">' + escXml(d.noms[i]) + '</Data></Cell>';
      for (var c = 0; c < dj; c++) r += '<Cell ss:StyleID="cell"><Data ss:Type="String"></Data></Cell>';
      r += '<Cell ss:StyleID="tot" ss:Formula="=COUNTIF(RC[-' + dj + ']:RC[-1],&quot;A&quot;)"><Data ss:Type="Number">0</Data></Cell>';
      r += '<Cell ss:StyleID="pct" ss:Formula="=(' + dj + '-RC[-1])/' + dj + '"><Data ss:Type="Number">1</Data></Cell></Row>';
      rows.push(r);
    }

    var rAbsJ = '<Row><Cell ss:StyleID="totlbl"><Data ss:Type="String">Absents par demi-journée</Data></Cell>';
    for (var col = 0; col < dj; col++) {
      rAbsJ += '<Cell ss:StyleID="tot" ss:Formula="=COUNTIF(R[-' + nE + ']C:R[-1]C,&quot;A&quot;)"><Data ss:Type="Number">0</Data></Cell>';
    }
    rAbsJ += '<Cell ss:StyleID="tot" ss:Formula="=SUM(R[-' + nE + ']C:R[-1]C)"><Data ss:Type="Number">0</Data></Cell>';
    rAbsJ += '<Cell ss:StyleID="pct" ss:Formula="=((' + (nE * dj) + ')-RC[-1])/' + (nE * dj) + '"><Data ss:Type="Number">1</Data></Cell></Row>';
    rows.push(rAbsJ);

    rows.push('<Row></Row>');
    rows.push('<Row><Cell ss:StyleID="totlbl"><Data ss:Type="String">Demi-journées possibles (classe)</Data></Cell><Cell ss:StyleID="tot"><Data ss:Type="Number">' + (nE * dj) + '</Data></Cell></Row>');
    rows.push('<Row><Cell ss:StyleID="totlbl"><Data ss:Type="String">Total demi-journées d’absence</Data></Cell><Cell ss:StyleID="tot" ss:Formula="=R[-3]C[' + dj + ']"><Data ss:Type="Number">0</Data></Cell></Row>');
    rows.push('<Row><Cell ss:StyleID="totlbl"><Data ss:Type="String">Présences réelles</Data></Cell><Cell ss:StyleID="tot" ss:Formula="=R[-2]C-R[-1]C"><Data ss:Type="Number">' + (nE * dj) + '</Data></Cell></Row>');
    rows.push('<Row><Cell ss:StyleID="totlbl"><Data ss:Type="String">Pourcentage de présence</Data></Cell><Cell ss:StyleID="pct" ss:Formula="=R[-1]C/R[-3]C"><Data ss:Type="Number">1</Data></Cell></Row>');
    rows.push('<Row><Cell ss:StyleID="totlbl"><Data ss:Type="String">Pourcentage d’absence</Data></Cell><Cell ss:StyleID="pct" ss:Formula="=R[-3]C/R[-4]C"><Data ss:Type="Number">0</Data></Cell></Row>');

    var cols = '<Column ss:Width="150"/>';
    for (var x = 0; x < dj; x++) cols += '<Column ss:Width="22"/>';
    cols += '<Column ss:Width="76"/><Column ss:Width="76"/>';

    var xml = '<?xml version="1.0" encoding="UTF-8"?>\\n' +
      '<?mso-application progid="Excel.Sheet"?>\\n' +
      '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">\\n' +
      '<Styles>' +
      '<Style ss:ID="title"><Font ss:Bold="1" ss:Size="13"/></Style>' +
      '<Style ss:ID="note"><Font ss:Italic="1" ss:Color="#555555" ss:Size="9"/></Style>' +
      '<Style ss:ID="hdr"><Font ss:Bold="1" ss:Size="9"/><Alignment ss:Horizontal="Center"/><Interior ss:Color="#ECECF5" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1"/></Borders></Style>' +
      '<Style ss:ID="nom"><Font ss:Size="10"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1"/></Borders></Style>' +
      '<Style ss:ID="cell"><Alignment ss:Horizontal="Center"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1"/></Borders></Style>' +
      '<Style ss:ID="tot"><Font ss:Bold="1"/><Alignment ss:Horizontal="Center"/><Interior ss:Color="#F5F5F7" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1"/></Borders></Style>' +
      '<Style ss:ID="totlbl"><Font ss:Bold="1"/><Interior ss:Color="#F5F5F7" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1"/></Borders></Style>' +
      '<Style ss:ID="pct"><Font ss:Bold="1"/><Alignment ss:Horizontal="Center"/><NumberFormat ss:Format="0.0%"/><Interior ss:Color="#F1F0FD" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1"/></Borders></Style>' +
      '</Styles>' +
      '<Worksheet ss:Name="Cahier appel"><Table>' + cols + rows.join('') + '</Table></Worksheet></Workbook>';

    telecharger(xml, 'application/vnd.ms-excel;charset=utf-8', 'cahier-appel-excel.xls');
  }

  function genererCsv() {
    var d = getListe();
    var entete = ['Élève'];
    for (var day = 1; day <= d.j; day++) { entete.push('J' + day + ' Matin', 'J' + day + ' Après-midi'); }
    entete.push('Total absences (1/2 j.)');
    var lignes = [entete.join(';')];
    d.noms.forEach(function (nom) {
      var cells = ['"' + nom.replace(/"/g, '""') + '"'];
      for (var c = 0; c < d.dj; c++) cells.push('');
      cells.push('0');
      lignes.push(cells.join(';'));
    });
    telecharger('\\uFEFF' + lignes.join('\\r\\n'), 'text/csv;charset=utf-8', 'cahier-appel.csv');
  }

  [elE, elJ, elNoms].forEach(function (el) { el.addEventListener('input', maj); });
  document.getElementById('ex-dl-xls').addEventListener('click', genererXls);
  document.getElementById('ex-dl-csv').addEventListener('click', genererCsv);
  maj();
})();
</script>`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Cahier d’appel Excel', href: path }],
    jsonLd: [
      outilJsonLd({
        path,
        name: 'Générateur de cahier d’appel Excel gratuit',
        description,
        features: ['Export .xls avec formules NB.SI automatiques', 'Export CSV UTF-8', 'Liste nominative optionnelle 100 % locale']
      }),
      articleJsonLd({ path, headline: title, description, datePublished: SITE.dateMaj }),
      faqJsonLd('excel')
    ]
  });
}

/* ================= 2. CAHIER D'APPEL MATERNELLE (PS AMÉNAGÉE) ================= */
export function pageMaternelle() {
  const path = '/cahier-appel-maternelle/';
  const title = 'Cahier d’appel maternelle : PS aménagée et calcul présence';
  const description = 'Comment tenir le cahier d’appel en maternelle (PS, MS, GS) et calculer le pourcentage de présence avec aménagement d’après-midi en Petite Section.';

  const body = `<div class="intro-calc">
<div class="intro"><p class="eyebrow">ÉCOLE MATERNELLE — PS, MS, GS</p>
<h1>Cahier d’appel en maternelle : calcul et aménagement Petite Section</h1></div>
<p class="lede">En Petite Section, plusieurs élèves ne reviennent pas l’après-midi dans le cadre d’un aménagement
validé (décret n° 2019-826). Ce calculateur distingue le <strong>taux réglementaire brut</strong> et le
<strong>taux d’assiduité réel</strong> hors après-midis aménagés.</p>

<div class="calc">
  <div class="calc-champs">
    <div class="calc-champ">
      <label for="mat-plein">Élèves à temps plein (matin + après-midi)</label>
      <input type="number" id="mat-plein" min="0" value="18" inputmode="numeric">
    </div>
    <div class="calc-champ">
      <label for="mat-amenage">Élèves PS avec aménagement d’après-midi</label>
      <input type="number" id="mat-amenage" min="0" value="6" inputmode="numeric">
    </div>
    <div class="calc-champ">
      <label for="mat-jours">Jours complets de classe sur la période</label>
      <input type="number" id="mat-jours" min="1" value="16" inputmode="numeric">
    </div>
    <div class="calc-champ">
      <label for="mat-abs">Absences hors aménagement (½ journées)</label>
      <input type="number" id="mat-abs" min="0" value="14" inputmode="numeric">
    </div>
  </div>
  <div class="calc-resultats">
    <div class="calc-resultat"><b>½ j. aménagées (PS)</b><span id="mat-dj-am">96</span></div>
    <div class="calc-resultat"><b>% présence brut (registre)</b><span id="mat-brut">85,7 %</span></div>
    <div class="calc-resultat accent"><b>% assiduité réelle</b><span id="mat-reel">97,9 %</span></div>
    <div class="calc-resultat"><b>Effectif total</b><span id="mat-eff">24</span></div>
  </div>
</div>
</div>

<h2>Obligation d’instruction dès 3 ans : ce qui change pour le cahier d’appel</h2>
<p>Depuis la loi du 26 juillet 2019, l’instruction est obligatoire à partir de 3 ans (Petite Section). Le registre
d’appel de maternelle obéit donc aux mêmes exigences que celui de l’élémentaire : appel deux fois par jour,
comptage en demi-journées et suivi du <a href="/absenteisme-scolaire/">seuil des 4 demi-journées non justifiées</a>.</p>
<p>Seule exception sur l’effectif : les élèves de <strong>Toute Petite Section (TPS, moins de 3 ans)</strong> ne sont
pas soumis à l’obligation scolaire. On relève toutefois leur présence pour des raisons de sécurité et de
responsabilité, en les séparant au besoin des statistiques d’absentéisme obligatoire.</p>

<h2>Comment pointer un aménagement d’après-midi en Petite Section ?</h2>
<p>Le <strong>décret n° 2019-826 du 2 août 2019</strong> autorise un aménagement du temps de présence <strong>uniquement
sur les demi-journées de l’après-midi en Petite Section</strong>, afin de respecter le rythme de sommeil de l’enfant.</p>
<ol>
<li><strong>Demande écrite des parents</strong> remise à la direction de l’école.</li>
<li><strong>Échange avec l’équipe éducative</strong> et avis du directeur d’école.</li>
<li><strong>Transmission à l’IEN</strong> de circonscription et conservation de la décision dans le dossier de l’école.</li>
</ol>
<div class="callout"><p><strong>Règle de pointage dans le registre :</strong> l’élève qui bénéficie d’un aménagement
n’est pas physiquement présent à l’école l’après-midi. Il doit donc être noté <strong>absent</strong> sur cette
demi-journée (pour que le registre reflète la réalité juridique de la surveillance), mais avec un code spécifique
— par exemple <strong><code>Am</code></strong> — afin que ces demi-journées ne soient jamais comptabilisées comme
absences injustifiées.</p></div>

<h2>Pourquoi les deux pourcentages diffèrent-ils autant en PS ?</h2>
<p>Avec 6 élèves sur 24 absents chaque après-midi sur un mois de 16 jours complets, les aménagements représentent à
eux seuls 96 demi-journées non fréquentées. Le taux brut tombe alors autour de 85 %, ce qui peut surprendre en
conseil d’école alors que l’assiduité réelle des familles dépasse 97 %. Présenter les deux chiffres côte à côte
évite toute confusion lors des bilans mensuels ou annuels.</p>
<p>Pour le calcul d’une classe de MS/GS sans aménagement, utilisez le <a href="/">calculateur standard</a> ; pour
gérer les justificatifs des familles, consultez notre <a href="/justificatif-absence-ecole/">guide des motifs légitimes</a>.</p>

<h2>Questions fréquentes</h2>
${faqHtml('maternelle')}

<script>
(function () {
  var p = document.getElementById('mat-plein');
  var a = document.getElementById('mat-amenage');
  var j = document.getElementById('mat-jours');
  var abs = document.getElementById('mat-abs');
  function calc() {
    var nP = Math.max(0, parseInt(p.value, 10) || 0);
    var nA = Math.max(0, parseInt(a.value, 10) || 0);
    var nJ = Math.max(1, parseInt(j.value, 10) || 1);
    var nAbs = Math.max(0, parseInt(abs.value, 10) || 0);
    var eff = nP + nA;
    var possBrut = eff * nJ * 2;
    var djAm = nA * nJ;
    var possReel = Math.max(0, possBrut - djAm);
    var tauxBrut = possBrut > 0 ? Math.max(0, ((possBrut - djAm - nAbs) / possBrut) * 100) : 100;
    var tauxReel = possReel > 0 ? Math.max(0, ((possReel - nAbs) / possReel) * 100) : 100;
    document.getElementById('mat-dj-am').textContent = djAm.toLocaleString('fr-FR');
    document.getElementById('mat-brut').textContent = tauxBrut.toFixed(1).replace('.0', '') + ' %';
    document.getElementById('mat-reel').textContent = tauxReel.toFixed(1).replace('.0', '') + ' %';
    document.getElementById('mat-eff').textContent = eff;
  }
  [p, a, j, abs].forEach(function (el) { el.addEventListener('input', calc); });
  calc();
})();
</script>`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Cahier d’appel maternelle', href: path }],
    jsonLd: [
      outilJsonLd({
        path,
        name: 'Calculateur de présence maternelle (PS aménagée)',
        description,
        features: ['Calcul du taux brut réglementaire', 'Calcul du taux d’assiduité réel hors aménagement PS']
      }),
      articleJsonLd({ path, headline: title, description, datePublished: SITE.dateMaj }),
      faqJsonLd('maternelle')
    ]
  });
}

/* ================= 3. JUSTIFICATIF D'ABSENCE ÉCOLE & MOTIFS LÉGITIMES ================= */
export function pageJustificatif() {
  const path = '/justificatif-absence-ecole/';
  const title = 'Justificatif d’absence école : motifs légitimes et modèle';
  const description = 'Générez un mot d’absence scolaire à copier ou imprimer, et vérifiez les 4 motifs légitimes reconnus par l’article L131-8 du Code de l’éducation.';

  const body = `<div class="intro-calc">
<div class="intro"><p class="eyebrow">MODÈLE &amp; RÉGLEMENTATION</p>
<h1>Justificatif d’absence école : modèle prêt et motifs légitimes</h1></div>
<p class="lede">Rédigez en quelques secondes un mot ou justificatif d’absence conforme pour le cahier de liaison,
l’ENT ou un e-mail à la direction, et vérifiez quels motifs sont légalement reconnus dans le cahier d’appel.</p>

<div class="calc">
  <div class="calc-champs">
    <div class="calc-champ">
      <label for="ju-eleve">Prénom et nom de l’élève</label>
      <input type="text" id="ju-eleve" placeholder="Ex. Léo Martin">
    </div>
    <div class="calc-champ">
      <label for="ju-classe">Classe</label>
      <input type="text" id="ju-classe" placeholder="Ex. CE2 / 6e B">
    </div>
    <div class="calc-champ">
      <label for="ju-motif">Motif de l’absence</label>
      <select id="ju-motif">
        <option value="maladie">Maladie de l’enfant</option>
        <option value="rdv">Rendez-vous médical</option>
        <option value="famille">Événement familial important</option>
        <option value="transport">Empêchement / problème de transport</option>
        <option value="parents">Absence temporaire des responsables</option>
      </select>
    </div>
    <div class="calc-champ">
      <label for="ju-dates">Date(s) ou demi-journée(s)</label>
      <input type="text" id="ju-dates" placeholder="Ex. le mardi 12 janvier (matin)">
    </div>
  </div>
  <div class="calc-champs" style="margin-top:8px">
    <div class="calc-champ">
      <label for="ju-dest">Destinataire</label>
      <input type="text" id="ju-dest" value="Madame, Monsieur l’enseignant(e) / la direction">
    </div>
    <div class="calc-champ">
      <label for="ju-parent">Nom du responsable légal</label>
      <input type="text" id="ju-parent" placeholder="Ex. Mme / M. Martin">
    </div>
  </div>
  <div class="calc-actions">
    <button type="button" class="calc-btn" id="ju-copier">Copier le texte</button>
    <button type="button" class="calc-btn secondaire" id="ju-imprimer">Imprimer le mot</button>
    <span class="calc-feedback" id="ju-fb" aria-live="polite"></span>
  </div>
</div>
</div>

<div class="apercu-doc" id="ju-apercu"></div>

<h2>Les 4 motifs légitimes d’absence (article L131-8 du Code de l’éducation)</h2>
<p>Pour le suivi du <a href="/remplir-cahier-appel/">cahier d’appel</a> et le déclenchement éventuel d’un
<a href="/absenteisme-scolaire/">signalement d’absentéisme</a>, la loi distingue clairement les motifs réputés
légitimes des autres situations :</p>
<div class="scroll-x">
<table class="tableau-info">
<thead><tr><th>Situation</th><th>Statut réglementaire</th><th>Conséquence sur le registre</th></tr></thead>
<tbody>
<tr><td><strong>Maladie de l’enfant</strong> (ou maladie transmissible dans la famille)</td><td><span class="badge badge-ok">Motif légitime</span></td><td>Comptée dans le taux d’absence de la classe, exclue du seuil des 4 ½ j.</td></tr>
<tr><td><strong>Réunion solennelle de famille</strong> (deuil, mariage proche…)</td><td><span class="badge badge-ok">Motif légitime</span></td><td>Exclue du seuil d’absentéisme après information écrite.</td></tr>
<tr><td><strong>Empêchement accidentel des communications</strong> (intempéries, blocage)</td><td><span class="badge badge-ok">Motif légitime</span></td><td>Justifiée dès information de l’école.</td></tr>
<tr><td><strong>Absence temporaire des responsables</strong> (l’enfant les suit)</td><td><span class="badge badge-neutre">Sous appréciation</span></td><td>Doit être signalée en amont ; appréciée par la direction / l’IEN selon le motif.</td></tr>
<tr><td><strong>Vacances hors congés scolaires, convenance personnelle</strong></td><td><span class="badge badge-alerte">Non légitime</span></td><td>Entre dans le décompte des 4 demi-journées non justifiées, même annoncée à l’avance.</td></tr>
</tbody>
</table>
</div>

<h2>Délai de justification et certificat médical</h2>
<ul>
<li><strong>Prévenir sans délai</strong> : la famille avertit l’école dès la première demi-journée manquée, puis
fournit un justificatif écrit au retour (en pratique sous 48 heures).</li>
<li><strong>Certificat médical</strong> : il n’est exigé de plein droit que pour les maladies contagieuses donnant
lieu à éviction scolaire (avant le retour en classe) ou lorsque le règlement intérieur le demande pour une absence
prolongée.</li>
<li><strong>Effet sur le pourcentage de classe</strong> : une absence justifiée reste une absence réelle dans le
calcul mensuel du cahier d’appel ; seule son imputation sur le seuil des 4 demi-journées change.</li>
</ul>

<h2>Questions fréquentes</h2>
${faqHtml('justificatif')}

<script>
(function () {
  var elEleve = document.getElementById('ju-eleve');
  var elClasse = document.getElementById('ju-classe');
  var elMotif = document.getElementById('ju-motif');
  var elDates = document.getElementById('ju-dates');
  var elDest = document.getElementById('ju-dest');
  var elParent = document.getElementById('ju-parent');
  var apercu = document.getElementById('ju-apercu');
  var fb = document.getElementById('ju-fb');

  var PHRASES = {
    maladie: 'en raison d’un problème de santé.',
    rdv: 'en raison d’un rendez-vous médical ne pouvant être pris en dehors du temps scolaire.',
    famille: 'en raison d’un événement familial impératif.',
    transport: 'en raison d’un empêchement accidentel lié aux transports.',
    parents: 'en raison d’une absence temporaire de ses responsables légaux qu’il/elle est tenu(e) de suivre.'
  };

  function maj() {
    var eleve = elEleve.value.trim() || '[Prénom et Nom de l’élève]';
    var classe = elClasse.value.trim() || '[Classe]';
    var dates = elDates.value.trim() || 'le [date]';
    var dest = elDest.value.trim() || 'Madame, Monsieur';
    var parent = elParent.value.trim() || '[Nom et signature du responsable légal]';
    var phrase = PHRASES[elMotif.value] || PHRASES.maladie;
    var auj = new Date().toLocaleDateString('fr-FR');

    var texte = 'Objet : Justification d’absence — ' + eleve + ' (' + classe + ')\\n' +
      'Date : ' + auj + '\\n\\n' +
      dest + ',\\n\\n' +
      'Je vous prie de bien vouloir excuser l’absence de mon enfant ' + eleve +
      ', élève en classe de ' + classe + ', ' + dates + ', ' + phrase + '\\n\\n' +
      'Je veillerai à ce que le travail effectué en classe durant cette absence soit rattrapé dès son retour.\\n\\n' +
      'Je vous prie d’agréer mes salutations distinguées.\\n\\n' +
      parent;
    apercu.textContent = texte;
  }

  [elEleve, elClasse, elMotif, elDates, elDest, elParent].forEach(function (el) {
    el.addEventListener('input', maj);
    el.addEventListener('change', maj);
  });

  document.getElementById('ju-copier').addEventListener('click', function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(apercu.textContent).then(function () {
        fb.textContent = 'Mot d’absence copié.';
      });
    }
  });
  document.getElementById('ju-imprimer').addEventListener('click', function () { window.print(); });
  maj();
})();
</script>`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Justificatif d’absence', href: path }],
    jsonLd: [
      outilJsonLd({
        path,
        name: 'Générateur de mot et justificatif d’absence école',
        description,
        features: ['5 motifs conformes au Code de l’éducation', 'Copie en un clic pour ENT/mail', 'Impression coupon papier']
      }),
      articleJsonLd({ path, headline: title, description, datePublished: SITE.dateMaj }),
      faqJsonLd('justificatif')
    ]
  });
}

/* ================= 4. SIGNALEMENT ABSENTÉISME INSPECTION ACADÉMIQUE ================= */
export function pageSignalement() {
  const path = '/signalement-absenteisme-scolaire/';
  const title = 'Signalement absentéisme à l’inspection académique : guide';
  const description = 'Procédure de signalement d’absentéisme à l’IEN et à la DSDEN (1er et 2nd degré) : seuils 4 et 10 demi-journées, pièces à réunir et fiche de suivi imprimable.';

  const body = `<div class="intro-calc">
<div class="intro"><p class="eyebrow">PROCÉDURE IEN &amp; DSDEN</p>
<h1>Signalement d’absentéisme à l’inspection académique : étapes et fiche</h1></div>
<p class="lede">À partir de 4 demi-journées d’absence non justifiées dans le mois, l’école ou l’établissement
engage un suivi formalisé pouvant mener à un signalement auprès de l’IEN ou de la DSDEN. Voici la procédure
complète et un préparateur imprimable de synthèse (100 % local).</p>

<div class="calc">
  <div class="calc-champs">
    <div class="calc-champ">
      <label for="sig-ecole">École / établissement</label>
      <input type="text" id="sig-ecole" placeholder="Ex. École élémentaire Jean-Jaurès">
    </div>
    <div class="calc-champ">
      <label for="sig-eleve">Élève et classe (usage interne)</label>
      <input type="text" id="sig-eleve" placeholder="Ex. Nom Prénom — CM2">
    </div>
    <div class="calc-champ">
      <label for="sig-periode">Mois / période relevée</label>
      <input type="text" id="sig-periode" placeholder="Ex. Novembre 2026">
    </div>
    <div class="calc-champ">
      <label for="sig-inj">Demi-journées non justifiées</label>
      <input type="number" id="sig-inj" min="0" value="4" inputmode="numeric">
    </div>
    <div class="calc-champ">
      <label for="sig-jus">Demi-journées justifiées</label>
      <input type="number" id="sig-jus" min="0" value="0" inputmode="numeric">
    </div>
    <div class="calc-champ">
      <label for="sig-degre">Niveau</label>
      <select id="sig-degre">
        <option value="1er degré (transmission direction → IEN)">1er degré (direction → IEN)</option>
        <option value="2nd degré (vie scolaire / CPE → DSDEN)">2nd degré (direction / CPE → DSDEN)</option>
      </select>
    </div>
  </div>
  <div class="calc-champ" style="margin-top:10px">
    <label for="sig-demarches">Chronologie des démarches déjà réalisées (appels, mots, courriers, équipe éducative)</label>
    <textarea id="sig-demarches" placeholder="Ex. 05/11 : appel famille sans réponse&#10;09/11 : mot dans le carnet de liaison&#10;18/11 : entretien direction / convocation équipe éducative"></textarea>
  </div>
  <div class="calc-actions">
    <button type="button" class="calc-btn" id="sig-imprimer">Imprimer la fiche récapitulative</button>
  </div>
</div>
</div>

<div class="fiche-imprimable" id="sig-fiche">
  <h3>Fiche préparatoire de suivi d’absentéisme</h3>
  <div class="fiche-grille">
    <div><strong>Établissement :</strong> <span id="sf-ecole">—</span></div>
    <div><strong>Cadre :</strong> <span id="sf-degre">—</span></div>
    <div><strong>Élève / Classe :</strong> <span id="sf-eleve">—</span></div>
    <div><strong>Période :</strong> <span id="sf-periode">—</span></div>
    <div><strong>Absences non justifiées :</strong> <span id="sf-inj">4</span> demi-journées</div>
    <div><strong>Absences justifiées :</strong> <span id="sf-jus">0</span> demi-journées</div>
  </div>
  <p><strong>Palier indicatif :</strong> <span id="sf-palier" class="badge badge-alerte">Seuil 4 ½ j. atteint — entretien &amp; signalement niveau 1</span></p>
  <p style="margin-top:12px"><strong>Historique des démarches :</strong></p>
  <div id="sf-demarches" style="white-space:pre-wrap;min-height:60px;border:1px solid var(--line);border-radius:8px;padding:10px 12px;font-size:.9rem">À compléter avant transmission au formulaire officiel de votre DSDEN.</div>
  <p class="grille-note">Document préparatoire interne, non officiel : reportez ces éléments sur la fiche départementale de votre DSDEN ou de votre circonscription. Aucune donnée n’est enregistrée en ligne.</p>
</div>

<h2>Les étapes réglementaires : 1er degré vs 2nd degré</h2>
<div class="scroll-x">
<table class="tableau-info">
<thead><tr><th>Palier</th><th>1er degré (maternelle et élémentaire)</th><th>2nd degré (collège et lycée)</th></tr></thead>
<tbody>
<tr><td><strong>Dès la 1re absence non justifiée</strong></td><td>Contact immédiat de la famille (téléphone, messagerie, cahier de liaison) pour connaître le motif.</td><td>Appel / SMS de la vie scolaire dans la demi-journée ; suivi CPE.</td></tr>
<tr><td><strong>4 demi-journées non justifiées dans le mois</strong></td><td>Le directeur convoque l’<strong>équipe éducative</strong> avec les parents et formalise un premier signalement à l’<strong>IEN</strong> si le dialogue échoue ou si la situation persiste.</td><td>Convocation de la famille et de la <strong>commission éducative</strong> ; transmission du dossier à la <strong>DSDEN</strong> (IA-DASEN).</td></tr>
<tr><td><strong>10 demi-journées non justifiées (ou récidive)</strong></td><td>Renouvellement du signalement auprès de l’IA-DASEN avec le dossier complet : avertissement officiel, mobilisation des partenaires sociaux.</td><td>Renouvellement auprès de l’IA-DASEN, rappel à la loi, accompagnement social, voire saisine du procureur en dernier recours.</td></tr>
</tbody>
</table>
</div>

<h2>Les 5 blocs attendus dans la fiche académique DSDEN</h2>
<ol>
<li><strong>Identification</strong> : nom, prénom, date de naissance, classe et coordonnées des responsables légaux.</li>
<li><strong>Relevé précis issu du registre d’appel</strong> : décompte exact des demi-journées non justifiées et justifiées sur le mois (utilisez le <a href="/par-eleve/">suivi individuel par élève</a> pour vérifier le compte).</li>
<li><strong>Historique daté des relances</strong> : dates des appels, SMS, courriers, entretiens et convocations restées sans réponse.</li>
<li><strong>Mesures d’accompagnement engagées</strong> : équipe éducative, RASED, psychologue de l’Éducation nationale, médecin ou assistant social scolaire.</li>
<li><strong>Synthèse de l’équipe</strong> : éléments factuels permettant à la DSDEN d’adapter l’accompagnement vers un retour en classe.</li>
</ol>
<p>Pour vérifier quels motifs sont recevables avant de classer une absence comme injustifiée, consultez la liste des
<a href="/justificatif-absence-ecole/">4 motifs légitimes (art. L131-8)</a> et le guide
<a href="/absenteisme-scolaire/">absentéisme : seuil des 4 demi-journées</a>.</p>

<h2>Questions fréquentes</h2>
${faqHtml('signalement')}

<script>
(function () {
  var ids = ['sig-ecole', 'sig-eleve', 'sig-periode', 'sig-inj', 'sig-jus', 'sig-degre', 'sig-demarches'];
  function maj() {
    var inj = Math.max(0, parseInt(document.getElementById('sig-inj').value, 10) || 0);
    var jus = Math.max(0, parseInt(document.getElementById('sig-jus').value, 10) || 0);
    document.getElementById('sf-ecole').textContent = document.getElementById('sig-ecole').value.trim() || '—';
    document.getElementById('sf-eleve').textContent = document.getElementById('sig-eleve').value.trim() || '—';
    document.getElementById('sf-periode').textContent = document.getElementById('sig-periode').value.trim() || '—';
    document.getElementById('sf-degre').textContent = document.getElementById('sig-degre').value;
    document.getElementById('sf-inj').textContent = inj;
    document.getElementById('sf-jus').textContent = jus;
    var dem = document.getElementById('sig-demarches').value.trim();
    document.getElementById('sf-demarches').textContent = dem || 'À compléter avant transmission au formulaire officiel de votre DSDEN.';
    var palier = document.getElementById('sf-palier');
    if (inj >= 10) {
      palier.className = 'badge badge-alerte';
      palier.textContent = 'Palier 10 ½ j. atteint — renouvellement de signalement IA-DASEN';
    } else if (inj >= 4) {
      palier.className = 'badge badge-alerte';
      palier.textContent = 'Seuil 4 ½ j. atteint — équipe éducative & signalement niveau 1';
    } else {
      palier.className = 'badge badge-ok';
      palier.textContent = 'Sous le seuil de 4 ½ j. — suivi interne et contact famille';
    }
  }
  ids.forEach(function (id) {
    var el = document.getElementById(id);
    el.addEventListener('input', maj);
    el.addEventListener('change', maj);
  });
  document.getElementById('sig-imprimer').addEventListener('click', function () { window.print(); });
  maj();
})();
</script>`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Absentéisme', href: '/absenteisme-scolaire/' }, { nom: 'Signalement IEN / DSDEN', href: path }],
    jsonLd: [
      outilJsonLd({
        path,
        name: 'Préparateur de fiche de suivi d’absentéisme scolaire',
        description,
        features: ['Calcul automatique du palier (4 et 10 demi-journées)', 'Fiche récapitulative imprimable A4', '100 % local sans serveur']
      }),
      articleJsonLd({ path, headline: title, description, datePublished: SITE.dateMaj }),
      faqJsonLd('signalement')
    ]
  });
}

/* ================= 5. CAHIER D'APPEL EN LIGNE & NUMÉRIQUE ================= */
export function pageEnLigne() {
  const path = '/cahier-appel-en-ligne/';
  const title = 'Cahier d’appel en ligne et numérique : outil et comparatif';
  const description = 'Faites l’appel du jour en ligne sans inscription (100 % local) et comparez les solutions numériques : ONDE, Apps.education, Edumoov, Pronote et papier.';

  const body = `<div class="intro-calc">
<div class="intro"><p class="eyebrow">APPEL NUMÉRIQUE SANS INSCRIPTION</p>
<h1>Cahier d’appel en ligne : appel rapide du jour et comparatif</h1></div>
<p class="lede">Pointez rapidement les présences, absences et retards du jour depuis votre navigateur — sans compte
et sans envoi de données sur un serveur — puis copiez le résumé pour le reporter dans votre registre officiel.</p>

<div class="calc">
  <div class="calc-champs">
    <div class="calc-champ">
      <label for="el-ajouter-noms">Charger une liste d’élèves (1 par ligne)</label>
      <textarea id="el-ajouter-noms" placeholder="Collez vos prénoms ou initiales ici puis cliquez sur Charger la liste."></textarea>
    </div>
  </div>
  <div class="calc-actions" style="margin-top:8px;margin-bottom:14px">
    <button type="button" class="calc-btn secondaire" id="el-charger">Charger cette liste</button>
    <button type="button" class="calc-btn secondaire" id="el-tout-present">Tous présents</button>
    <button type="button" class="calc-btn secondaire" id="el-copier">Copier le bilan du jour</button>
    <button type="button" class="calc-btn secondaire" id="el-effacer">Effacer</button>
    <span class="calc-feedback" id="el-fb" aria-live="polite"></span>
  </div>
  <div class="scroll-x">
  <table class="tableau-eleves" id="el-tableau">
    <thead><tr><th>Élève</th><th>Statut du jour</th></tr></thead>
    <tbody id="el-corps"></tbody>
  </table>
  </div>
  <div class="calc-resultats">
    <div class="calc-resultat"><b>Présents matin</b><span id="el-pm">0</span></div>
    <div class="calc-resultat"><b>Présents après-midi</b><span id="el-pa">0</span></div>
    <div class="calc-resultat"><b>½ j. d’absence</b><span id="el-abs">0</span></div>
    <div class="calc-resultat accent"><b>% présence du jour</b><span id="el-pct">100 %</span></div>
  </div>
</div>
</div>

<h2>ONDE est-il un cahier d’appel en ligne ?</h2>
<p>C’est une confusion très répandue : <strong>ONDE</strong> (Outil Numérique pour la Direction d’École) est
l’application officielle du premier degré pour gérer les admissions, les effectifs, les passages et les radiations.
<strong>ONDE ne permet pas de faire l’appel quotidien matin et après-midi dans la classe.</strong> La tenue de
l’appel relève toujours du registre papier ou d’un outil numérique complémentaire.</p>

<h2>Comparatif des solutions de cahier d’appel numérique</h2>
<div class="scroll-x">
<table class="tableau-info">
<thead><tr><th>Solution</th><th>Usage principal</th><th>Points forts</th><th>Points de vigilance</th></tr></thead>
<tbody>
<tr><td><strong>Registre papier officiel</strong></td><td>1er degré (standard)</td><td>Valeur probante immédiate, utilisable sans connexion ni panne.</td><td>Calculs mensuels manuels (simplifiés par notre <a href="/">calculateur</a>).</td></tr>
<tr><td><strong>Tableur (Apps.education / Excel)</strong></td><td>1er et 2nd degré</td><td>Souverain via Apps.education, formules automatiques (<a href="/cahier-appel-excel/">modèle gratuit</a>).</td><td>Demande une impression mensuelle signée si exigée par la circonscription.</td></tr>
<tr><td><strong>ENT / Edumoov / Iniprof</strong></td><td>École primaire</td><td>Appel rapide, lien cantine et statistiques mensuelles intégrées.</td><td>Vérifier l’accord de la direction et le cadre RGPD avant saisie nominative.</td></tr>
<tr><td><strong>Pronote / ÉcoleDirecte</strong></td><td>Collège et lycée</td><td>Intégré à la vie scolaire, alertes familles automatiques.</td><td>Non déployé en école maternelle et élémentaire publique.</td></tr>
</tbody>
</table>
</div>

<h2>Bonnes pratiques RGPD et archivage</h2>
<p>Si vous utilisez un outil numérique en classe, ne saisissez jamais de liste nominative sur un service non
autorisé par votre académie. Sur <strong>cahierdappel.fr</strong>, aucun nom ni chiffre ne quitte votre appareil.
Pensez enfin à garder une <a href="/registre-appel-imprimer/">feuille d’appel papier vierge</a> dans votre classeur
de secours pour les sorties scolaires et les journées de remplacement.</p>

<h2>Questions fréquentes</h2>
${faqHtml('enLigne')}

<script>
(function () {
  var corps = document.getElementById('el-corps');
  var zone = document.getElementById('el-ajouter-noms');
  var fb = document.getElementById('el-fb');
  var eleves = ['Élève 1', 'Élève 2', 'Élève 3', 'Élève 4', 'Élève 5'].map(function (n) { return { nom: n, s: 'P' }; });

  var ETATS = [
    ['P', 'Présent', 'actif-p'],
    ['AM', 'Abs. matin', 'actif-a'],
    ['AA', 'Abs. ap.-midi', 'actif-a'],
    ['AJ', 'Abs. journée', 'actif-a'],
    ['R', 'Retard', 'actif-r']
  ];

  function majStats() {
    var n = eleves.length, pm = 0, pa = 0, absDj = 0;
    eleves.forEach(function (e) {
      if (e.s === 'P' || e.s === 'R') { pm++; pa++; }
      else if (e.s === 'AM') { pa++; absDj += 1; }
      else if (e.s === 'AA') { pm++; absDj += 1; }
      else if (e.s === 'AJ') { absDj += 2; }
    });
    var poss = n * 2;
    var pct = poss > 0 ? ((poss - absDj) / poss) * 100 : 100;
    document.getElementById('el-pm').textContent = pm + ' / ' + n;
    document.getElementById('el-pa').textContent = pa + ' / ' + n;
    document.getElementById('el-abs').textContent = absDj;
    document.getElementById('el-pct').textContent = pct.toFixed(1).replace('.0', '') + ' %';
  }

  function render() {
    corps.innerHTML = '';
    eleves.forEach(function (e, idx) {
      var tr = document.createElement('tr');
      var tdNom = document.createElement('td');
      tdNom.textContent = e.nom;
      var tdBtn = document.createElement('td');
      var wrap = document.createElement('div');
      wrap.className = 'appel-statuts';
      ETATS.forEach(function (et) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'statut-btn' + (e.s === et[0] ? ' ' + et[2] : '');
        b.textContent = et[1];
        b.addEventListener('click', function () { eleves[idx].s = et[0]; render(); });
        wrap.appendChild(b);
      });
      tdBtn.appendChild(wrap);
      tr.appendChild(tdNom);
      tr.appendChild(tdBtn);
      corps.appendChild(tr);
    });
    majStats();
  }

  document.getElementById('el-charger').addEventListener('click', function () {
    var lignes = zone.value.split(/\\r?\\n/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (!lignes.length) return;
    eleves = lignes.slice(0, 45).map(function (n) { return { nom: n, s: 'P' }; });
    fb.textContent = eleves.length + ' élèves chargés localement.';
    render();
  });
  document.getElementById('el-tout-present').addEventListener('click', function () {
    eleves.forEach(function (e) { e.s = 'P'; });
    fb.textContent = 'Tous les élèves marqués présents.';
    render();
  });
  document.getElementById('el-effacer').addEventListener('click', function () {
    zone.value = '';
    eleves = ['Élève 1', 'Élève 2', 'Élève 3', 'Élève 4', 'Élève 5'].map(function (n) { return { nom: n, s: 'P' }; });
    fb.textContent = 'Liste réinitialisée.';
    render();
  });
  document.getElementById('el-copier').addEventListener('click', function () {
    var absents = eleves.filter(function (e) { return e.s !== 'P'; }).map(function (e) {
      var lib = { AM: 'Absent matin', AA: 'Absent après-midi', AJ: 'Absent journée', R: 'Retard' }[e.s];
      return '- ' + e.nom + ' : ' + lib;
    });
    var txt = 'Appel du ' + new Date().toLocaleDateString('fr-FR') + '\\n' +
      'Présents matin : ' + document.getElementById('el-pm').textContent + ' | Après-midi : ' + document.getElementById('el-pa').textContent + '\\n' +
      'Demi-journées d’absence : ' + document.getElementById('el-abs').textContent + ' (' + document.getElementById('el-pct').textContent + ' présence)\\n' +
      (absents.length ? absents.join('\\n') : 'Aucune absence ni retard.');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { fb.textContent = 'Bilan du jour copié.'; });
    }
  });

  render();
})();
</script>`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Cahier d’appel en ligne', href: path }],
    jsonLd: [
      outilJsonLd({
        path,
        name: 'Cahier d’appel en ligne sans inscription',
        description,
        features: ['Pointage rapide matin/après-midi/retard', 'Calcul automatique du taux du jour', '100 % local sans envoi serveur']
      }),
      articleJsonLd({ path, headline: title, description, datePublished: SITE.dateMaj }),
      faqJsonLd('enLigne')
    ]
  });
}

/* ================= 6. BILLET DE RETARD ÉCOLE À IMPRIMER ================= */
export function pageBilletRetard() {
  const path = '/billet-de-retard-ecole/';
  const title = 'Billet de retard école à imprimer : modèle et règles';
  const description = 'Imprimez une planche de 4 billets de retard personnalisés pour votre école, et vérifiez la réglementation (art. D.411-6) et l’impact sur le cahier d’appel.';

  const body = `<div class="intro-calc">
<div class="intro"><p class="eyebrow">MODÈLE À IMPRIMER</p>
<h1>Billet de retard école : planche à imprimer et réglementation</h1></div>
<p class="lede">Personnalisez le nom de votre école et le niveau, puis imprimez une planche A4 de <strong>4 billets
de retard</strong> prêts à découper et à glisser dans le cahier de liaison.</p>

<div class="calc">
  <div class="calc-champs">
    <div class="calc-champ">
      <label for="br-ecole">Nom de l’école (facultatif)</label>
      <input type="text" id="br-ecole" placeholder="Ex. École élémentaire Victor-Hugo">
    </div>
    <div class="calc-champ">
      <label for="br-niveau">Niveau / mention</label>
      <select id="br-niveau">
        <option value="École maternelle / élémentaire">École maternelle / élémentaire</option>
        <option value="École maternelle">École maternelle</option>
        <option value="École élémentaire">École élémentaire</option>
        <option value="Collège / Vie scolaire">Collège / Vie scolaire</option>
      </select>
    </div>
  </div>
  <div class="calc-actions">
    <button type="button" class="calc-btn" id="br-imprimer">Imprimer la planche (4 billets A4)</button>
  </div>
</div>
</div>

<div class="planche-billets" id="br-planche"></div>

<h2>Retard à l’école : quel impact sur le cahier d’appel ?</h2>
<p>Sur le plan du calcul statistique, la règle est constante : <strong>un retard n’est pas une demi-journée
d’absence</strong>. Dès lors que l’élève assiste à la demi-journée de classe, il est comptabilisé comme présent
dans le <a href="/">calcul du pourcentage de présence</a>.</p>
<p>En revanche, le retard doit être consigné de manière distincte (code <code>R</code> ou cahier des retards), car
la ponctualité fait partie intégrante de l’obligation d’assiduité et de la sécurité des élèves.</p>

<h2>Cadre réglementaire (article D.411-6) et retards répétés</h2>
<p>Conformément à l’<strong>article D.411-6 du Code de l’éducation</strong>, chaque école arrête son règlement
intérieur sur la base du règlement type départemental. C’est ce document qui fixe les horaires d’ouverture des
portes et la procédure d’accueil des élèves en retard.</p>
<ol>
<li><strong>Traçabilité</strong> : remettre un billet de retard daté et signé par les parents permet de garder une
preuve objective en cas de répétition.</li>
<li><strong>Dialogue et rappel écrit</strong> : lorsque les retards deviennent fréquents, la direction adresse un
rappel courtois des horaires aux responsables légaux.</li>
<li><strong>Équipe éducative</strong> : si les retards répétés compromettent les apprentissages (en particulier
l’accueil du matin en maternelle ou la lecture en cycle 2), l’équipe éducative est réunie avec la famille, dans le
même esprit que le suivi de l’<a href="/absenteisme-scolaire/">absentéisme scolaire</a>.</li>
</ol>
<p>Pour les absences complètes, utilisez plutôt notre <a href="/justificatif-absence-ecole/">générateur de mot
d’absence</a>.</p>

<h2>Questions fréquentes</h2>
${faqHtml('billetRetard')}

<script>
(function () {
  var elEcole = document.getElementById('br-ecole');
  var elNiveau = document.getElementById('br-niveau');
  var planche = document.getElementById('br-planche');

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function render() {
    var ecole = elEcole.value.trim() || 'École ……………………………';
    var niv = elNiveau.value;
    var carte = '<div class="billet-carte">' +
      '<h3><span>Billet de retard</span><span>' + esc(niv) + '</span></h3>' +
      '<div class="billet-ligne"><span>Établissement :</span> ' + esc(ecole) + '</div>' +
      '<div class="billet-ligne"><span>Élève :</span><i></i><span>Classe :</span><i style="max-width:65px"></i></div>' +
      '<div class="billet-ligne"><span>Date :</span><i></i><span>Heure d’arrivée :</span><i style="max-width:55px"></i></div>' +
      '<div class="billet-cases"><span>☐ Transport / circulation</span><span>☐ Rendez-vous médical</span><span>☐ Autre</span></div>' +
      '<div class="billet-ligne"><span>Précision :</span><i></i></div>' +
      '<div class="billet-pied"><div>Signature des parents :</div><div>Visa école / enseignant :</div></div>' +
      '</div>';
    planche.innerHTML = carte + carte + carte + carte;
  }

  elEcole.addEventListener('input', render);
  elNiveau.addEventListener('change', render);
  document.getElementById('br-imprimer').addEventListener('click', function () { window.print(); });
  render();
})();
</script>`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Billet de retard', href: path }],
    jsonLd: [
      outilJsonLd({
        path,
        name: 'Générateur de planche de billets de retard à imprimer',
        description,
        features: ['Planche A4 de 4 billets prêts à découper', 'Personnalisation du nom d’école et du niveau']
      }),
      articleJsonLd({ path, headline: title, description, datePublished: SITE.dateMaj }),
      faqJsonLd('billetRetard')
    ]
  });
}

/* ================= 7. TAUX D'ABSENTÉISME SCOLAIRE (MÉTHODE DEPP) ================= */
export function pageTauxAbsenteisme() {
  const path = '/taux-absenteisme-scolaire/';
  const title = 'Taux d’absentéisme scolaire : calcul et formule officielle';
  const description = 'Calculez le taux d’absentéisme scolaire (méthode DEPP / Éducation nationale) et comparez-le au taux d’absence brut de la classe. Formules et seuils expliqués.';

  const body = `<div class="intro-calc">
<div class="intro"><p class="eyebrow">INDICATEURS ÉDUCATION NATIONALE</p>
<h1>Taux d’absentéisme scolaire : formule DEPP et calculateur</h1></div>
<p class="lede">À l’Éducation nationale, le <strong>taux d’absentéisme</strong> (calculé par la DEPP) ne désigne pas
le même chiffre que le taux d’absence brut du cahier d’appel. Calculez les deux indicateurs et évitez toute
confusion dans vos bilans.</p>

<div class="calc">
  <div class="calc-champs">
    <div class="calc-champ">
      <label for="ta-eff">Effectif total (classe ou établissement)</label>
      <input type="number" id="ta-eff" min="1" value="25" inputmode="numeric">
    </div>
    <div class="calc-champ">
      <label for="ta-abs4">Élèves avec ≥ 4 ½ j. non justifiées / mois</label>
      <input type="number" id="ta-abs4" min="0" value="2" inputmode="numeric">
    </div>
    <div class="calc-champ">
      <label for="ta-abs10">Dont élèves avec &gt; 10 ½ j. non justifiées</label>
      <input type="number" id="ta-abs10" min="0" value="0" inputmode="numeric">
    </div>
  </div>
  <div class="calc-resultats">
    <div class="calc-resultat accent"><b>Taux d’absentéisme DEPP</b><span id="ta-depp">8 %</span></div>
    <div class="calc-resultat"><b>Absentéisme lourd (&gt;10 ½ j.)</b><span id="ta-lourd">0 %</span></div>
    <div class="calc-resultat"><b>Élèves assidus (&lt;4 ½ j.)</b><span id="ta-assidus">92 %</span></div>
  </div>
</div>
</div>

<h2>Deux formules officielles à ne pas confondre</h2>
<div class="scroll-x">
<table class="tableau-info">
<thead><tr><th>Indicateur</th><th>Formule</th><th>Ce qu’il mesure vraiment</th></tr></thead>
<tbody>
<tr><td><strong>Taux d’absence brut (cahier d’appel)</strong></td><td><code>Demi-j. d’absence (toutes) ÷ Demi-j. possibles × 100</code></td><td>Volume global d’heures de classe manquées (maladies incluses).</td></tr>
<tr><td><strong>Taux d’absentéisme DEPP</strong></td><td><code>Élèves avec ≥ 4 ½ j. non justifiées ÷ Effectif × 100</code></td><td>Proportion d’élèves en situation d’absentéisme réglementaire sur le mois.</td></tr>
<tr><td><strong>Taux d’absentéisme lourd</strong></td><td><code>Élèves avec &gt; 10 ½ j. non justifiées ÷ Effectif × 100</code></td><td>Proportion d’élèves en décrochage ou absentéisme persistant.</td></tr>
</tbody>
</table>
</div>

<h2>Exemple chiffré : pourquoi les deux taux divergent</h2>
<p>Prenons une classe de <strong>25 élèves</strong> sur un mois de <strong>36 demi-journées</strong> (900 demi-journées
possibles). Deux élèves cumulent chacun 5 demi-journées d’absence non justifiées, et le reste de la classe compte
8 demi-journées d’absence justifiées pour maladie (18 demi-journées d’absence au total) :</p>
<ul>
<li><strong>Taux d’absence brut du cahier d’appel</strong> : 18 ÷ 900 × 100 = <strong>2 %</strong> (soit 98 % de présence).</li>
<li><strong>Taux d’absentéisme DEPP</strong> : 2 élèves ÷ 25 × 100 = <strong>8 %</strong>.</li>
</ul>
<p>C’est pour cette raison qu’un excellent taux de présence de classe (98 %) peut coexister avec un vrai enjeu
d’absentéisme individuel. Croisez toujours le <a href="/">taux global de classe</a> avec le
<a href="/par-eleve/">suivi élève par élève</a> et les repères de lecture de
<a href="/interpreter-taux-presence/">comment interpréter un taux de présence</a>.</p>

<h2>Questions fréquentes</h2>
${faqHtml('tauxAbsenteisme')}

<script>
(function () {
  var eff = document.getElementById('ta-eff');
  var a4 = document.getElementById('ta-abs4');
  var a10 = document.getElementById('ta-abs10');
  function calc() {
    var n = Math.max(1, parseInt(eff.value, 10) || 1);
    var n4 = Math.min(n, Math.max(0, parseInt(a4.value, 10) || 0));
    var n10 = Math.min(n4, Math.max(0, parseInt(a10.value, 10) || 0));
    var tDepp = (n4 / n) * 100;
    var tLourd = (n10 / n) * 100;
    var tAssidus = 100 - tDepp;
    document.getElementById('ta-depp').textContent = tDepp.toFixed(1).replace('.0', '') + ' %';
    document.getElementById('ta-lourd').textContent = tLourd.toFixed(1).replace('.0', '') + ' %';
    document.getElementById('ta-assidus').textContent = tAssidus.toFixed(1).replace('.0', '') + ' %';
  }
  [eff, a4, a10].forEach(function (el) { el.addEventListener('input', calc); });
  calc();
})();
</script>`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Taux d’absentéisme', href: path }],
    jsonLd: [
      outilJsonLd({
        path,
        name: 'Calculateur de taux d’absentéisme scolaire (DEPP)',
        description,
        features: ['Calcul taux d’absentéisme DEPP (≥ 4 demi-j.)', 'Calcul taux d’absentéisme lourd (> 10 demi-j.)']
      }),
      articleJsonLd({ path, headline: title, description, datePublished: SITE.dateMaj }),
      faqJsonLd('tauxAbsenteisme')
    ]
  });
}

/* ================= 8. À PROPOS & MÉTHODOLOGIE ================= */
export function pageAPropos() {
  const path = '/a-propos/';
  const title = 'À propos de Cahier d’Appel : méthode et indépendance';
  const description = 'Présentation de Cahier d’Appel : outils gratuits de calcul de présence scolaire, sources officielles vérifiées et confidentialité 100 % locale.';

  const body = `<p class="eyebrow">TRANSPARENCE ÉDITORIALE</p>
<h1>À propos de Cahier d’Appel</h1>
<p class="lede">Cahier d’Appel est un ensemble d’outils gratuits et de guides pratiques conçus pour faire gagner du
temps aux enseignants, directeurs d’école et équipes éducatives dans la tenue mensuelle et annuelle du registre
d’appel.</p>

<h2>Une promesse technique simple : rien ne quitte votre navigateur</h2>
<p>Les listes d’élèves et les décomptes d’absences sont des données sensibles. Tous nos calculateurs, générateurs
de grilles à imprimer, fichiers Excel et fiches récapitulatives s’exécutent <strong>exclusivement côté client</strong>
dans votre navigateur. Aucune donnée saisie n’est envoyée à un serveur, stockée en base de données ni partagée.</p>

<h2>Méthode éditoriale et sources réglementaires</h2>
<p>Les formules et repères publiés sur ce site s’appuient sur les textes français de référence en vigueur :</p>
<ul>
<li><strong>Code de l’éducation — article L131-8</strong> (obligation d’assiduité, motifs légitimes d’absence et seuil des 4 demi-journées non justifiées par mois) ;</li>
<li><strong>Décret n° 2019-826 du 2 août 2019</strong> (modalités d’aménagement du temps de présence l’après-midi en Petite Section de maternelle) ;</li>
<li><strong>Code de l’éducation — article D.411-6</strong> (règlement intérieur des écoles et ponctualité) ;</li>
<li><strong>Indicateurs DEPP / Ministère de l’Éducation nationale</strong> (distinction entre taux d’absence brut et taux d’absentéisme mensuel).</li>
</ul>
<p>Les modalités pratiques pouvant varier d’une circonscription ou d’une DSDEN à l’autre, vérifiez toujours vos
décomptes face aux consignes locales de votre académie avant tout envoi administratif.</p>

<h2>Indépendance et financement</h2>
<p>Cahier d’Appel est un projet indépendant, <strong>non affilié au ministère de l’Éducation nationale</strong> ni à
aucune académie. L’accès à l’ensemble des calculateurs et modèles est gratuit et sans inscription ; le maintien et
l’hébergement du site sont financés par la publicité (Google AdSense), dans le respect de vos choix de
consentement détaillés sur la page <a href="/confidentialite/">Confidentialité</a>.</p>

<div class="calc-actions">
  <a class="calc-btn" href="/">Accéder au calculateur →</a>
  <a class="calc-btn secondaire" href="/mentions-legales/">Mentions légales</a>
</div>`;

  return layout({
    path,
    title,
    description,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'À propos', href: path }]
  });
}
