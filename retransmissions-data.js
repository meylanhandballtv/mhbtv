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
const CATEGORIES = ["-13G1", "-13G2", "-13F", "-15G1", "-15G2", "-15F1", "-15F2", "-18G1", "-18G2", "-18F", "SG1", "SG2", "SF1", "SF2"];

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
    statut: "programmee",
    categorie: "-18G1",
    adversaire: "Drac Isère",
    domicile: true,
    lieu: "Gymnase des Buclos, Meylan",
    competition: "Championnat",
    date: "",
    heure: "",
    priorite: 2,
    /*equipe: [
      { poste: "Responsable de retransmission", nom: "" },
      { poste: "Cadreur",                       nom: "" },
      { poste: "Commentateur",                  nom: "" }
    ],*/
    replay: "",
    note: ""
  },

   {
    statut: "programmee",
    categorie: "-18G2",
    adversaire: "Chambéry",
    domicile: true,
    lieu: "Gymnase des Buclos, Meylan",
    competition: "Championnat",
    date: "",
    heure: "",
    priorite: 1,
    /*equipe: [
      { poste: "Responsable de retransmission", nom: "" },
      { poste: "Cadreur",                       nom: "" },
      { poste: "Commentateur",                  nom: "" }
    ],*/
    replay: "",
    note: ""
  },

   {
    statut: "programmee",
    categorie: "-15G1",
    adversaire: "St Genix",
    domicile: true,
    lieu: "Gymnase des Buclos, Meylan",
    competition: "Championnat",
    date: "",
    heure: "",
    priorite: 3,
    /*equipe: [
      { poste: "Responsable de retransmission", nom: "" },
      { poste: "Cadreur",                       nom: "" },
      { poste: "Commentateur",                  nom: "" }
    ],*/
    replay: "",
    note: ""
  },

   {
    statut: "programmee",
    categorie: "-15F2",
    adversaire: "Crolles",
    domicile: true,
    lieu: "Gymnase des Buclos, Meylan",
    competition: "Championnat",
    date: "",
    heure: "",
    priorite: 3,
    /*equipe: [
      { poste: "Responsable de retransmission", nom: "" },
      { poste: "Cadreur",                       nom: "" },
      { poste: "Commentateur",                  nom: "" }
    ],*/
    replay: "",
    note: ""
  },

   {
    statut: "programmee",
    categorie: "-13G1",
    adversaire: "Albertville",
    domicile: true,
    lieu: "Gymnase des Buclos, Meylan",
    competition: "Championnat",
    date: "",
    heure: "",
    priorite: 2,
    /*equipe: [
      { poste: "Responsable de retransmission", nom: "" },
      { poste: "Cadreur",                       nom: "" },
      { poste: "Commentateur",                  nom: "" }
    ],*/
    replay: "",
    note: ""
  },

   {
    statut: "programmee",
    categorie: "-13F1",
    adversaire: "Chambéry/La Motte",
    domicile: true,
    lieu: "Gymnase des Buclos, Meylan",
    competition: "Championnat",
    date: "",
    heure: "",
    priorite: 1,
    /*equipe: [
      { poste: "Responsable de retransmission", nom: "" },
      { poste: "Cadreur",                       nom: "" },
      { poste: "Commentateur",                  nom: "" }
    ],*/
    replay: "",
    note: ""
  },

];
