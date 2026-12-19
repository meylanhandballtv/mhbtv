/* ==========================================================================
   MHBTV — Données du suivi des retransmissions
   Fichier à modifier à la main. La page suivi-retransmissions.html le lit
   et calcule tout seul : tri par date, regroupement par statut, couleurs.

   Pour ajouter une retransmission : copier un bloc { ... } dans
   RETRANSMISSIONS, puis changer les valeurs. N'oubliez pas la virgule
   entre deux blocs.
   ========================================================================== */

/* --- Niveaux de priorité (libellé et couleur modifiables) ---------------- */
const PRIORITES = {
  1: { libelle: "Retransmission impérative",    couleur: "#e8001d" }, // rouge
  2: { libelle: "Retransmission systématique",  couleur: "#ff7a1a" }, // orange
  3: { libelle: "Retransmission prioritaire",   couleur: "#ffd60a" }, // jaune
  4: { libelle: "Retransmission envisagée",     couleur: "#2ecc71" }, // vert
  5: { libelle: "Retransmission facultative",   couleur: "#3b82f6" }  // bleu
};

/* --- Statuts possibles (ne pas changer les clés) ------------------------- */
const STATUTS = {
  programmee: "Programmée",
  equipe:     "Équipe composée",
  diffusee:   "Diffusée"
};

/* --- Catégories d'équipes du club (ordre des filtres) -------------------- */
const CATEGORIES = ["-11", "-13", "-15", "-18", "Séniors"];

/* --- Retransmissions ------------------------------------------------------
   statut     : "programmee" | "equipe" | "diffusee"
   categorie  : "-11" | "-13" | "-15" | "-18" | "Séniors"
   adversaire : nom du club adverse
   domicile   : true = match à domicile, false = à l'extérieur
   lieu       : gymnase ou ville (facultatif)
   competition: texte libre (facultatif)
   date       : "AAAA-MM-JJ"
   heure      : "HH:MM"
   priorite   : 1 à 5
   equipe     : liste { poste, nom } — affichée dans le modal
                (obligatoire pour "equipe" ; facultative pour "diffusee")
   replay     : lien du replay (facultatif, pour "diffusee")
   note       : information libre affichée dans le modal (facultatif)

   ATTENTION : les lignes ci-dessous sont des EXEMPLES à remplacer.
   -------------------------------------------------------------------------- */
const RETRANSMISSIONS = [

  {
    id: "2026-11-22-moins15",
    statut: "diffusee",
    categorie: "-15",
    adversaire: "Eybens",
    domicile: false,
    lieu: "Eybens",
    competition: "Coupe Jacques Battu",
    date: "2026-11-22",
    heure: "15:00",
    priorite: 3,
    equipe: [
      { poste: "Responsable de retransmission", nom: "Nicolas MARIN" },
      { poste: "Cadreur",                       nom: "Tim TOUR" },
      { poste: "Commentateur",                  nom: "Yoan DUSSERT" }
    ],
    replay: "",
    note: ""
  },

  {
    id: "2026-12-06-seniors",
    statut: "diffusee",
    categorie: "Séniors",
    adversaire: "GSMH",
    domicile: true,
    lieu: "Gymnase de Meylan",
    competition: "Championnat",
    date: "2026-12-06",
    heure: "20:30",
    priorite: 2,
    equipe: [
      { poste: "Responsable de retransmission", nom: "Emmanuel ALVES DE MOURA" },
      { poste: "Régie score / overlay",         nom: "Kylian TOUR" },
      { poste: "Cadreur",                       nom: "Ennio ARIZZI" },
      { poste: "Commentateur",                  nom: "Younes CHIKER" }
    ],
    replay: "",
    note: ""
  },

  {
    id: "2026-12-20-moins18",
    statut: "equipe",
    categorie: "-18",
    adversaire: "Domène",
    domicile: true,
    lieu: "Gymnase de Meylan",
    competition: "Championnat",
    date: "2026-12-20",
    heure: "16:00",
    priorite: 1,
    equipe: [
      { poste: "Directeur des Opérations",      nom: "Nicolas MARIN" },
      { poste: "Responsable de retransmission", nom: "Emmanuel ALVES DE MOURA" },
      { poste: "Cadreur",                       nom: "Tim TOUR" },
      { poste: "Cadreur",                       nom: "Lancelot COMBAT" },
      { poste: "Régie score / overlay",         nom: "Kylian TOUR" },
      { poste: "Commentateur",                  nom: "Yoan DUSSERT" }
    ],
    note: "Arrivée de l'équipe à 14 h 30 pour l'installation."
  },

  {
    id: "2027-01-10-seniors",
    statut: "equipe",
    categorie: "Séniors",
    adversaire: "Voiron",
    domicile: true,
    lieu: "Gymnase de Meylan",
    competition: "Championnat",
    date: "2027-01-10",
    heure: "15:00",
    priorite: 2,
    equipe: [
      { poste: "Responsable de retransmission", nom: "Tanguy VIALLON" },
      { poste: "Cadreur",                       nom: "Ennio ARIZZI" },
      { poste: "Commentateur",                  nom: "Younes CHIKER" }
    ],
    note: ""
  },

  {
    id: "2027-01-17-moins13",
    statut: "programmee",
    categorie: "-13",
    adversaire: "Échirolles",
    domicile: false,
    lieu: "Échirolles",
    competition: "Championnat",
    date: "2027-01-17",
    heure: "14:00",
    priorite: 4,
    equipe: [],
    note: ""
  },

  {
    id: "2027-01-24-moins15",
    statut: "programmee",
    categorie: "-15",
    adversaire: "Saint-Égrève",
    domicile: true,
    lieu: "Gymnase de Meylan",
    competition: "Coupe Jacques Battu",
    date: "2027-01-24",
    heure: "17:30",
    priorite: 3,
    equipe: [],
    note: ""
  },

  {
    id: "2027-02-07-moins11",
    statut: "programmee",
    categorie: "-11",
    adversaire: "Fontaine",
    domicile: true,
    lieu: "Gymnase de Meylan",
    competition: "Plateau",
    date: "2027-02-07",
    heure: "10:00",
    priorite: 5,
    equipe: [],
    note: ""
  }

];