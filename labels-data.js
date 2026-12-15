/* ═══════════════════════════════════════════════════════════════════════
   labels-data.js — Données du Label Membre MHBTV (9 labels)
   ───────────────────────────────────────────────────────────────────────
   C'est le SEUL fichier à modifier au quotidien. La page labels.html lit
   ce fichier et calcule tout automatiquement : prérequis, critères,
   labels obtenus, labels « à un critère près », classement.

   RÈGLE D'OBTENTION D'UN LABEL
   Chaque label a 5 critères : 1 OBLIGATOIRE + 4 FACULTATIFS.
   Pour l'obtenir, il faut valider le critère obligatoire ET au moins N
   critères facultatifs. N se règle dans CONFIG (facultatifsRequis).
   Les critères facultatifs en plus servent au classement.
   Tant que les prérequis (voir PREREQUIS) ne sont pas validés, aucun label
   n'est accordé.

   MODE D'EMPLOI
   1. Un bloc { … } par membre dans le tableau MEMBRES.
   2. Un champ absent vaut 0 (ou « faux »). On ne saisit donc que ce qui
      n'est pas nul.
   3. Les dates s'écrivent JJ/MM/AAAA (attention : le 31/06 n'existe pas).
   4. ACCRÉDITATIONS : elles ne se saisissent PLUS ici. À chaque ouverture,
      la page lit le registre en ligne (voir CONFIG.registre) et en reprend
      RR / DO / CS et leurs dates. Un membre du registre absent de MEMBRES
      est ajouté automatiquement.
   5. Pour obtenir un modèle de membre prêt à coller, utilisez les boutons
      « Modèle court » / « Modèle complet » de la page labels.html.
   6. La liste de tous les champs et de leur sens est en bas de ce fichier
      (tableau CHAMPS). Une faute de frappe sur un nom de champ est signalée
      en haut de la page labels.html.
   ═══════════════════════════════════════════════════════════════════════ */

var CONFIG = {
  saison: "2026-2027",
  alerte: 30,                 // Jours avant péremption pour signaler « expire bientôt »
  classement: true,           // true = onglet « Constellation » (classement) ; false = masqué

  /* Nombre de critères facultatifs (sur 4) à valider, en plus de l'obligatoire.
     0 = le critère obligatoire suffit ; 4 = tous les critères sont exigés. */
  facultatifsRequis: 2,

  /* Exceptions par label (facultatif). Exemple : { "chef-orchestre": 3, "fair-play": 1 }
     Identifiants : au-micro · regie-image · code-source · chef-orchestre ·
     tour-controle · passeur-savoir · pilier-collectif · cap-academie · fair-play */
  facultatifsParLabel: {},

  registre: {                 // Synchronisation automatique avec le registre des accréditations
    actif: true,                // false = ne pas interroger le registre (valeurs saisies ici uniquement)
    url: "https://meylanhandballtv.github.io/mhbtv/registre-accreditations.html"
  }
};

/* ───────────────────────────────────────────────────────────────────────
   PREREQUIS — conditions à remplir avant de pouvoir obtenir un label.
   Modifiez, supprimez ou ajoutez des lignes librement.

   Chaque prérequis a :
     id      un identifiant court (sans espace)
     texte   le libellé affiché
     actif   true / false (false = ignoré, sans avoir à supprimer la ligne)
     type    "booleen"        → le champ vaut true (ex. charte signée)
             "date"           → le champ contient une date JJ/MM/AAAA pas encore dépassée
             "nombre"         → le champ est supérieur ou égal à « min »
             "accreditation"  → au moins une des « fonctions » (RR, DO, CS) a un des
                                « statuts » ("accredite", "attente"). Avec mode: "toutes",
                                il faut que TOUTES les fonctions listées conviennent.
     champ   (booleen / date / nombre) le nom du champ à saisir dans MEMBRES.
             Vous pouvez inventer un nouveau champ : il sera reconnu automatiquement.

   Exemples d'ajout :
     { id: "qcm", texte: "QCM des règlements validé", actif: true, type: "booleen", champ: "qcm_valide" },
     { id: "matchs", texte: "Au moins 3 retransmissions", actif: true, type: "nombre", champ: "matchs", min: 3 },
     { id: "rr", texte: "Accrédité Responsable de retransmission", actif: true, type: "accreditation", fonctions: ["RR"], statuts: ["accredite"] }
   ─────────────────────────────────────────────────────────────────────── */
var PREREQUIS = [
  { id: "charte", texte: "Charte du membre signée", actif: true,
    type: "booleen", champ: "charte" },
  { id: "honorabilite", texte: "Attestation d'honorabilité valable", actif: true,
    type: "date", champ: "honorabilite_fin" },
  { id: "accreditation", texte: "Au moins une accréditation (accréditée ou en attente)", actif: true,
    type: "accreditation", fonctions: ["RR", "DO", "CS"], statuts: ["accredite", "attente"] }
];

/* ───────────────────────────────────────────────────────────────────────
   SEUILS — les « X » des critères. Modifiez les valeurs librement.
   Tout seuil non listé ici vaut 1 par défaut. Vous pouvez aussi ajouter le
   nom de n'importe quel champ pour changer son seuil (ex. reunions: 5).
   ─────────────────────────────────────────────────────────────────────── */
var SEUILS = {
  commente: 10,               // Au Micro : matchs commentés
  image_oblig: 1,             // Régie & Image : matchs en régie ou caméra (critère obligatoire)
  image_volume: 6,            // Régie & Image : volume de matchs en régie + caméra
  direction: 3,               // Chef d'Orchestre : retransmissions dirigées
  operations_supervisees: 3,  // Tour de Contrôle : retransmissions supervisées
  reunions: 3,                // Pilier du Collectif : réunions d'organisation suivies
  deplacements_volume: 2,     // Cap Académie : déplacements à l'extérieur
  clubs_couverts: 4,          // Cap Académie : clubs membres différents couverts (sur 8)
  qcm_reglements: 100         // Fair-Play Antenne : note minimale au QCM des règlements (sur 100)
};

/* ───────────────────────────────────────────────────────────────────────
   MEMBRES — UN BLOC PAR MEMBRE

   Accréditations (RR, DO, CS et leurs _fin) : lues automatiquement sur le
   registre en ligne, qui écrase toute valeur saisie ici pour les membres
   qu'il contient. Une valeur saisie ici ne sert que pour un membre absent du
   registre (comme le membre fictif ci-dessous).
     RR = Responsable de retransmission
     DO = Sous-Directeur / Directeur des Opérations
     CS = Commentateur sportif
     Statuts : "accredite" | "attente" | "non" | "suspendu" (ou "")

   Autres champs : discipline_en_cours (true / false), suspendus (liste
   d'identifiants de labels à suspendre), reconduits (labels de la saison
   précédente encore valables).
   ─────────────────────────────────────────────────────────────────────── */
var MEMBRES = [

  /* ── MEMBRE FICTIF DE DÉMONSTRATION — à supprimer une fois les vrais
        membres saisis. Il montre un exemple de saisie complète. ── */
  { nom: "Démo EXEMPLE", depuis: "01/09/2024", notes: "Membre fictif de démonstration",
    charte: true, honorabilite_fin: "30/06/2027",
    RR: "accredite", RR_fin: "30/06/2027", DO: "non", DO_fin: "", CS: "accredite", CS_fin: "30/06/2027",
    discipline_en_cours: false, suspendus: [], reconduits: [],
    matchs: 14,
    commente: 11, manquements_commentaire: 0, presente: 3, interviews: 2, commente_enjeu: 1,
    regie: 2, camera: 3, pannes_gerees: 1,
    outils_contribues: 1,
    direction: 4, rapports_dus: 4, rapports_rendus: 4, direction_academie: 1,
    nouveaux_accompagnes: 2, formations_animees: 1,
    ag: 1, commissions: 1, reunions: 4,
    academie: 2, module_image: true, deplacements: 3, checklists: 2, clubs_couverts: 3,
    retards: 0, signalements: 1, qcm_reglements: 100
  },

  /* ── Membres réels : ajoutez ici leurs données de labellisation
        (leurs accréditations viennent du registre en ligne) ── */
  { nom: "Xavier FINI", depuis: "", charte: false, honorabilite_fin: "" },
  { nom: "Marie DAL ZOTTO", depuis: "", charte: false, honorabilite_fin: "" },
  { nom: "Emmanuel ALVES DE MOURA", depuis: "", charte: false, honorabilite_fin: "" },
  { nom: "Nicolas MARIN", depuis: "", charte: false, honorabilite_fin: "" },
  { nom: "Yoan DUSSERT", depuis: "", charte: false, honorabilite_fin: "" },
  { nom: "Enzo ACHOUR", depuis: "", charte: false, honorabilite_fin: "" },
  { nom: "Nabil SABAH", depuis: "", charte: false, honorabilite_fin: "" },
  { nom: "Tim TOUR", depuis: "", charte: false, honorabilite_fin: "" },
  { nom: "Younes CHIKER", depuis: "", charte: false, honorabilite_fin: "" },
  { nom: "Ennio ARIZZI", depuis: "", charte: false, honorabilite_fin: "" },
  { nom: "Kylian TOUR", depuis: "", charte: false, honorabilite_fin: "" },
  { nom: "Elisa KERE", depuis: "", charte: false, honorabilite_fin: "" },
  { nom: "Tanguy VIALLON", depuis: "", charte: false, honorabilite_fin: "" },
  { nom: "Lancelot COMBAT", depuis: "", charte: false, honorabilite_fin: "" }

];

/* ═══════════════════════════════════════════════════════════════════════
   CHAMPS — RÉFÉRENCE DES COMPTEURS (ne pas modifier sans raison)
   Chaque champ est un nombre pour la saison en cours (ou true / false).
   La page s'en sert pour le modèle de saisie et pour détecter les fautes
   de frappe dans MEMBRES.
   ═══════════════════════════════════════════════════════════════════════ */
var CHAMPS = [
  { groupe: "Général", champs: {
    matchs: "Retransmissions assurées dans la saison (tous postes)"
  }},
  { groupe: "1. Au Micro", champs: {
    commente: "Matchs commentés",
    manquements_commentaire: "Manquements au Règlement du Commentaire Sportif",
    presente: "Retransmissions présentées",
    interviews: "Interviews d'avant ou d'après-match menées",
    commente_enjeu: "Matchs à enjeu commentés ou présentés (finale, derby…)"
  }},
  { groupe: "2. Régie & Image", champs: {
    regie: "Matchs en régie",
    camera: "Matchs sur un poste de caméra",
    pannes_gerees: "Pannes gérées en direct avec succès",
    sequences_publiees: "Résumés, replays ou montages publiés",
    regie_sans_coupure: "Retransmissions de régie sans coupure d'antenne"
  }},
  { groupe: "3. Code Source", champs: {
    outils_contribues: "Outils numériques MHBTV sur lesquels il a contribué (overlay, site, générateurs…)",
    outils_maintenus: "Outils maintenus sur toute la saison",
    outils_documentes: "Outils documentés pour les autres membres",
    corrections_direct: "Anomalies corrigées en direct pendant un match",
    outils_adoptes: "Nouveaux outils proposés et adoptés"
  }},
  { groupe: "4. Chef d'Orchestre", champs: {
    direction: "Retransmissions dirigées (en tant que Responsable de retransmission)",
    rapports_dus: "Rapports d'incident à rendre",
    rapports_rendus: "Rapports d'incident rendus dans les délais",
    direction_academie: "Matchs de l'Académie ou déplacements extérieurs dirigés",
    direction_enjeu: "Retransmissions à enjeu dirigées (finale, phase finale, grand événement)"
  }},
  { groupe: "5. Tour de Contrôle", champs: {
    operations_supervisees: "Retransmissions supervisées en tant que Sous-Directeur / Directeur des Opérations",
    plannings_etablis: "Plannings de retransmission établis",
    incidents_traites: "Incidents ou litiges traités",
    responsables_encadres: "Responsables de retransmission encadrés ou évalués"
  }},
  { groupe: "6. Passeur de Savoir", champs: {
    nouveaux_accompagnes: "Nouveaux membres accompagnés sur un match",
    tutorats_periode: "Tutorats menés sur toute une période",
    formations_animees: "Sessions de formation animées",
    supports_rediges: "Supports de formation rédigés",
    nouveaux_valides: "Nouveaux membres ayant validé leur QCM grâce à son accompagnement"
  }},
  { groupe: "7. Pilier du Collectif", champs: {
    ag: "Assemblées générales auxquelles il a participé",
    commissions: "Commissions ou groupes de travail dont il est membre",
    reglements_rediges: "Règlements ou textes officiels auxquels il a contribué",
    reunions: "Réunions d'organisation suivies",
    actions_arbitrage: "Actions communes avec la commission d'arbitrage"
  }},
  { groupe: "8. Cap Académie", champs: {
    academie: "Matchs de l'Académie couverts",
    module_image: "Module « droit à l'image des mineurs » validé (true / false)",
    deplacements: "Déplacements à l'extérieur",
    checklists: "Déplacements où la checklist de pré-départ a été utilisée",
    clubs_couverts: "Clubs membres différents couverts (sur 8)"
  }},
  { groupe: "9. Fair-Play Antenne", champs: {
    retards: "Retards ou absences non signalées",
    signalements: "Incidents ou risques signalés à temps",
    qcm_reglements: "Note au QCM des règlements (sur 100, laisser à 0 si non passé)",
    manquements_confidentialite: "Manquements à la confidentialité des documents internes"
  }}
];

/* ═══════════════════════════════════════════════════════════════════════
   SYNCHRONISATION AVEC LE REGISTRE DES ACCRÉDITATIONS
   Appelée automatiquement par labels.html avant tout calcul.
   1. Télécharge la page du registre (CONFIG.registre.url).
   2. En extrait le tableau MEMBRES (RR, DO, CS et leurs dates).
   3. Met à jour les membres de ce fichier (par nom, sans tenir compte des
      accents ni des majuscules) et ajoute ceux qui manquent.
   Le contenu est lu depuis votre propre site : ne changez l'URL que pour
   une adresse de confiance.
   ═══════════════════════════════════════════════════════════════════════ */
function cleNom(s) {
  return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
}

function extraireMembresRegistre(html) {
  var i = html.search(/var\s+MEMBRES\s*=\s*\[/);
  if (i < 0) throw new Error("tableau MEMBRES introuvable dans la page du registre");
  var debut = html.indexOf("[", i), prof = 0, q = null, j;
  for (j = debut; j < html.length; j++) {
    var c = html.charAt(j), n = html.charAt(j + 1);
    if (q) { if (c === "\\") { j++; } else if (c === q) { q = null; } continue; }
    if (c === "/" && n === "/") { j = html.indexOf("\n", j); if (j < 0) break; continue; }
    if (c === "/" && n === "*") { j = html.indexOf("*/", j + 2); if (j < 0) break; j++; continue; }
    if (c === '"' || c === "'" || c === "`") { q = c; continue; }
    if (c === "[") prof++;
    if (c === "]") { prof--; if (prof === 0) break; }
  }
  if (prof !== 0) throw new Error("tableau MEMBRES du registre incomplet");
  var liste = (new Function("return " + html.slice(debut, j + 1)))();
  if (!Array.isArray(liste)) throw new Error("le registre ne contient pas de liste de membres");
  return liste;
}

function fusionnerRegistre(reg) {
  var idx = {}, vus = {}, ajoutes = [];
  MEMBRES.forEach(function (m) { idx[cleNom(m.nom)] = m; });
  reg.forEach(function (r) {
    var k = cleNom(r.nom);
    if (!k) return;
    vus[k] = 1;
    var m = idx[k];
    if (!m) { m = { nom: r.nom }; MEMBRES.push(m); idx[k] = m; ajoutes.push(r.nom); }
    ["RR", "RR_fin", "DO", "DO_fin", "CS", "CS_fin"].forEach(function (f) { m[f] = (r[f] == null) ? "" : r[f]; });
    if (r.couleur && !m.couleur) m.couleur = r.couleur;
  });
  var absents = MEMBRES.filter(function (m) {
    return !vus[cleNom(m.nom)] && !/^d[ée]mo/i.test(m.nom);
  }).map(function (m) { return m.nom; });
  return { total: reg.length, ajoutes: ajoutes, absents: absents };
}

function chargerRegistre() {
  var R = (typeof CONFIG !== "undefined" && CONFIG.registre) || {};
  if (!R.actif || !R.url) return Promise.resolve({ etat: "off" });
  if (typeof fetch !== "function") return Promise.reject(new Error("navigateur sans fetch"));
  var url = R.url + (R.url.indexOf("?") < 0 ? "?" : "&") + "t=" + Date.now();   // évite une version en cache
  var delai = new Promise(function (_, rejeter) {
    setTimeout(function () { rejeter(new Error("délai dépassé")); }, 8000);
  });
  var requete = fetch(url).then(function (r) {
    if (!r.ok) throw new Error("HTTP " + r.status);
    return r.text();
  }).then(function (html) {
    var rap = fusionnerRegistre(extraireMembresRegistre(html));
    rap.etat = "ok";
    rap.date = new Date();
    rap.url = R.url;
    return rap;
  });
  return Promise.race([requete, delai]);
}