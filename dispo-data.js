// 1) Configuration Firebase (console > Paramètres du projet > Vos applications)
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDGRF5rqKa4sFRicvLd085qkF610btnYDs",
  authDomain: "disponibilites-mhbtv.firebaseapp.com",
  projectId: "disponibilites-mhbtv",
  appId: "1:528946543345:web:ab290f9c6fc9e4cecf4750"
};
// 2) Matchs (exemples à remplacer). Ne jamais réutiliser un id.
const MATCHS = [
  { id: "m001", date: "2027-01-09", heure: "14:00", equipe: "-15", adversaire: "Exemple A", lieu: "Meylan" },
  { id: "m002", date: "2027-01-09", heure: "20:30", equipe: "Séniors", adversaire: "Exemple B", lieu: "Meylan" },
  { id: "m003", date: "2027-01-16", heure: "16:00", equipe: "-18", adversaire: "Exemple C", lieu: "Extérieur" }
];
// 3) Membres : identifiant de connexion.html -> nom affiché
const MEMBRES = {
  "xavier.fini": "Xavier Fini",
  "marie.dalzotto": "Marie Dal Zotto",
  "emmanuel.alvesdemoura": "Emmanuel Alves de Moura",
  "nicolas.marin": "Nicolas Marin",
  "enzo.achour": "Enzo Achour",
  "tim.tour": "Tim Tour"
};
