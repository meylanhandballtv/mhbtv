/* ═══════════════════════════════════════════════════════════════════════
   labels-data.js — Données du Label Membre MHBTV
   ───────────────────────────────────────────────────────────────────────
   C'est le SEUL fichier à modifier au quotidien. La page labels.html lit
   ce fichier et calcule tout automatiquement : prérequis, indicateurs,
   labels obtenus, labels « à un indicateur près », classement.

   MODE D'EMPLOI
   1. Une ligne / un bloc { … } par membre dans le tableau MEMBRES.
   2. Un champ absent vaut 0 (ou « faux »). On ne saisit donc que ce qui
      n'est pas nul.
   3. Les dates s'écrivent JJ/MM/AAAA (attention : le 31/06 n'existe pas).
   3 bis. ACCRÉDITATIONS : elles ne se saisissent PLUS ici. À chaque ouverture,
      la page lit le registre en ligne (voir CONFIG.registre) et en reprend
      RR / DO / CS et leurs dates. Un membre du registre absent de MEMBRES
      est ajouté automatiquement (il n'a alors que ses accréditations).
   4. Pour obtenir un modèle de membre prêt à coller, utilisez les boutons
      « Modèle court » / « Modèle complet » de la page labels.html.
   5. La liste de tous les champs et de leur sens est en bas de ce fichier
      (tableau CHAMPS). Une faute de frappe sur un nom de champ est signalée
      en haut de la page labels.html.

   RÈGLE D'OBTENTION D'UN LABEL (comme à la FFHandball)
   Il faut valider l'indicateur obligatoire + au moins 2 des 5 autres.
   Les indicateurs supplémentaires servent au classement.
   Tant que les 3 prérequis ne sont pas validés, aucun label n'est accordé.
   ═══════════════════════════════════════════════════════════════════════ */

var CONFIG = {
  saison: "2026-2027",
  alerte: 30,            // Nombre de jours avant péremption pour signaler « expire bientôt »
  classement: true,      // true = onglet « Constellation » (classement) affiché ; false = masqué
  registre: {            // Synchronisation automatique avec le registre des accréditations
    actif: true,           // false = ne pas interroger le registre (utilise seulement les valeurs saisies ici)
    url: "https://meylanhandballtv.github.io/mhbtv/registre-accreditations.html"
  },
  prerequis: {           // Mettre false pour désactiver un prérequis
    charte: false,          // Charte du membre signée
    honorabilite: false,    // Attestation d'honorabilité valable (utile pour les matchs de mineurs)
    accreditation: true    // Au moins une accréditation (accréditée ou en attente = « en formation »)
  }
};

/* ───────────────────────────────────────────────────────────────────────
   SEUILS — les « X » des indicateurs. Modifiez les valeurs librement.
   Tout champ non listé ici a un seuil de 1 par défaut. Vous pouvez aussi
   ajouter n'importe quel champ pour changer son seuil (ex. interviews: 3).
   ─────────────────────────────────────────────────────────────────────── */
var SEUILS = {
  commente: 10,              // Au Micro : matchs commentés
  regie_volume: 5,           // Régie Haute Définition : matchs en régie
  camera: 3,                 // L'Œil du Cadreur : matchs sur un poste de caméra (obligatoire)
  sequences_volume: 5,       // Mémoire du Match : séquences publiées
  direction: 3,              // Chef d'Orchestre : retransmissions dirigées
  reunions: 3,               // Pilier du Collectif : réunions d'organisation suivies
  matchs: 8,                 // Polyvalent : retransmissions assurées dans la saison
  postes_distincts: 3,       // Polyvalent : nombre de postes différents (obligatoire)
  deplacements_volume: 2,    // Cap Académie : déplacements à l'extérieur
  clubs_couverts: 4,         // Tour des Salles : clubs membres différents couverts
  qcm_reglements: 100,       // Fair-Play Antenne : note minimale au QCM des règlements (sur 100)
  enjeu_2: 2                 // Le Grand Soir : retransmissions à enjeu (2e indicateur)
};

/* ───────────────────────────────────────────────────────────────────────
   MEMBRES — UN BLOC PAR MEMBRE
   Identifiants des labels (pour « suspendus » et « reconduits ») :
   au-micro · premier-plan · grand-soir · regie-hd · oeil-cadreur ·
   code-source · memoire-match · chef-orchestre · passeur-savoir ·
   pilier-collectif · polyvalent · cap-academie · tour-salles ·
   fair-play · regard-arbitral · lien-clubs

   Accréditations (RR, DO, CS et leurs _fin) : lues automatiquement sur le
   registre en ligne, qui écrase toute valeur saisie ici pour les membres
   qu'il contient. Une valeur saisie ici ne sert que pour un membre absent du
   registre (comme le membre fictif ci-dessous), ou si le registre est
   injoignable et que vous voulez une copie de secours.
     RR = Responsable de retransmission
     DO = Sous-Directeur / Directeur des Opérations
     CS = Commentateur sportif
     Statuts : "accredite" | "attente" | "non" | "suspendu" (ou "")
   ─────────────────────────────────────────────────────────────────────── */
var MEMBRES = [

  /* ── MEMBRE FICTIF DE DÉMONSTRATION — à supprimer une fois les vrais
        membres saisis. Il montre un exemple de saisie complète. ── */
  { nom: "Démo EXEMPLE", depuis: "01/09/2024", notes: "Membre fictif de démonstration",
    charte: true, honorabilite_fin: "30/06/2027",
    RR: "accredite", RR_fin: "30/06/2027", DO: "non", DO_fin: "", CS: "accredite", CS_fin: "30/06/2027",
    discipline_en_cours: false, suspendus: [], reconduits: [],
    matchs: 14, postes_critiques: 2, remplacements: 1, designations: 3,
    commente: 11, manquements_commentaire: 0, commente_enjeu: 1, second_role: 2, commentaires_relus: 1,
    presente: 3, interviews: 2, fiches_avant_match: 1,
    enjeu: 2, enjeu_critique: 1, multicam: 1,
    regie: 2,
    direction: 4, rapports_dus: 4, rapports_rendus: 4, direction_academie: 1,
    nouveaux_accompagnes: 2, formations_animees: 1,
    ag: 1, commissions: 1, reunions: 4,
    academie: 2, module_image: true, deplacements: 3, checklists: 2,
    clubs_couverts: 3,
    signalements: 1, qcm_reglements: 100
  },

  /* ── Membres réels : ajoutez ici leurs données de labellisation (accréditations = registre en ligne) ── */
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
   Chaque champ est un nombre pour la saison en cours (ou true/false).
   La page s'en sert pour le modèle de saisie et pour détecter les fautes
   de frappe dans MEMBRES.
   ═══════════════════════════════════════════════════════════════════════ */
var CHAMPS = [
  { groupe: "Général", champs: {
    matchs: "Retransmissions assurées dans la saison (tous postes)",
    postes_critiques: "Retransmissions où il a tenu un poste critique",
    remplacements: "Remplacements au pied levé d'un absent",
    designations: "Désignations sur un poste par un chef d'équipe"
  }},
  { groupe: "1. Au Micro", champs: {
    commente: "Matchs commentés",
    manquements_commentaire: "Manquements au Règlement du Commentaire Sportif",
    commente_enjeu: "Matchs à enjeu commentés (finale, derby…)",
    second_role: "Matchs en second rôle d'antenne (consultant, bord de terrain)",
    commentaires_relus: "Commentaires relus par un tuteur"
  }},
  { groupe: "2. Premier Plan", champs: {
    presente: "Retransmissions présentées",
    interviews: "Interviews d'avant ou d'après-match menées",
    fiches_avant_match: "Fiches d'avant-match préparées",
    presente_academie: "Matchs de l'Académie présentés",
    mi_temps: "Mi-temps animées",
    formats_antenne: "Formats d'antenne proposés et adoptés"
  }},
  { groupe: "3. Le Grand Soir", champs: {
    enjeu: "Retransmissions à enjeu (finale, phase finale, grand événement)",
    enjeu_critique: "Postes critiques tenus sur un match à enjeu",
    multicam: "Retransmissions multi-caméras",
    preparation_evt: "Réunions de préparation d'un grand événement suivies",
    bilans_evt: "Bilans post-événement auxquels il a participé"
  }},
  { groupe: "4. Régie Haute Définition", champs: {
    regie: "Matchs en régie",
    regie_sans_coupure: "Retransmissions de régie sans coupure d'antenne",
    pannes_gerees: "Pannes gérées en direct avec succès",
    regie_formes: "Membres formés au mixage ou au switch",
    ameliorations_chaine: "Améliorations de la chaîne de production adoptées"
  }},
  { groupe: "5. L'Œil du Cadreur", champs: {
    camera: "Matchs sur un poste de caméra",
    camera_principale: "Matchs en caméra principale",
    formations_cadrage: "Sessions de formation au cadrage suivies",
    camera_academie: "Matchs de l'Académie cadrés",
    multi_camera_gerees: "Retransmissions avec plusieurs caméras gérées",
    sequences_retenues: "Séquences cadrées retenues pour un montage ou un replay"
  }},
  { groupe: "6. Code Source", champs: {
    outils_contribues: "Outils numériques MHBTV sur lesquels il a contribué (overlay, site, générateurs…)",
    outils_maintenus: "Outils maintenus sur toute la saison",
    outils_documentes: "Outils documentés pour les autres membres",
    corrections_direct: "Anomalies corrigées en direct pendant un match",
    formes_outil: "Membres formés à un outil",
    outils_adoptes: "Nouveaux outils proposés et adoptés"
  }},
  { groupe: "7. Mémoire du Match", champs: {
    sequences_publiees: "Résumés, replays ou montages publiés",
    archives: "Matchs dont il a classé et archivé les rushes",
    montages_48h: "Montages livrés dans les 48 h",
    non_conformites_image: "Non-conformités au droit à l'image sur ses montages",
    formats_recurrents: "Formats récurrents créés"
  }},
  { groupe: "8. Chef d'Orchestre", champs: {
    direction: "Retransmissions dirigées",
    rapports_dus: "Rapports d'incident à rendre",
    rapports_rendus: "Rapports d'incident rendus dans les délais",
    direction_academie: "Matchs de l'Académie ou déplacements extérieurs dirigés",
    responsables_encadres: "Nouveaux responsables encadrés lors d'une retransmission"
  }},
  { groupe: "9. Passeur de Savoir", champs: {
    nouveaux_accompagnes: "Nouveaux membres accompagnés sur un match",
    tutorats_periode: "Tutorats menés sur toute une période",
    formations_animees: "Sessions de formation animées",
    supports_rediges: "Supports de formation rédigés",
    nouveaux_valides: "Nouveaux membres ayant validé leur QCM grâce à son accompagnement",
    presentations_externes: "Présentations de MHBTV à l'extérieur (club, lycée, forum)"
  }},
  { groupe: "10. Pilier du Collectif", champs: {
    ag: "Assemblées générales auxquelles il a participé",
    commissions: "Commissions ou groupes de travail dont il est membre",
    reglements_rediges: "Règlements ou textes officiels auxquels il a contribué",
    reunions: "Réunions d'organisation suivies",
    taches_recurrentes: "Tâches récurrentes prises en charge (logistique, matériel…)",
    candidatures: "Candidatures à une fonction élective"
  }},
  { groupe: "12. Cap Académie", champs: {
    academie: "Matchs de l'Académie couverts",
    module_image: "Module « droit à l'image des mineurs » validé (true / false)",
    deplacements: "Déplacements à l'extérieur (compte aussi pour Tour des Salles)",
    checklists: "Déplacements où la checklist de pré-départ a été utilisée",
    conventions: "Conventions avec un club hôte auxquelles il a contribué",
    actions_jeunes: "Actions de promotion auprès des jeunes"
  }},
  { groupe: "13. Tour des Salles", champs: {
    clubs_couverts: "Clubs membres différents couverts (sur 8)",
    logistiques: "Déplacements dont il a géré la logistique",
    installations_autonomes: "Installations en autonomie dans une salle inconnue",
    retours_experience: "Retours d'expérience écrits",
    transports_materiel: "Transports de matériel assurés"
  }},
  { groupe: "14. Fair-Play Antenne", champs: {
    retards: "Retards ou absences non signalées",
    signalements: "Incidents ou risques signalés à temps",
    qcm_reglements: "Note au QCM des règlements (sur 100, laisser à 0 si non passé)",
    manquements_confidentialite: "Manquements à la confidentialité des documents internes",
    mediations: "Médiations auxquelles il a contribué"
  }},
  { groupe: "15. Regard Arbitral", champs: {
    actions_arbitrage: "Actions communes avec la commission d'arbitrage",
    sequences_arbitrage: "Séquences vidéo fournies pour le suivi ou la formation des arbitres",
    matchs_jaj: "Matchs de jeunes arbitres (JAJ) couverts",
    presentations_regles: "Présentations des règles du jeu suivies",
    relectures_regles: "Commentaires relus sur le plan des règles d'arbitrage",
    outils_arbitrage: "Outils réalisés pour la commission d'arbitrage"
  }},
  { groupe: "16. Lien Clubs", champs: {
    clubs_interlocuteur: "Clubs hôtes dont il est l'interlocuteur",
    conventions_signees: "Conventions ou accords signés obtenus",
    retours_clubs: "Retours diffusés aux clubs",
    representations: "Représentations de MHBTV à une réunion extérieure",
    clubs_nouveaux: "Nouveaux clubs ayant découvert MHBTV grâce à lui",
    presentations_clubs: "Présentations des règles de retransmission à un club"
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
