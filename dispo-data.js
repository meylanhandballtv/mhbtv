// 1) Configuration Firebase (console > Paramètres du projet > Vos applications)
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyB5HPeYHDGGWK14B7dgyU_1y1s3kdPXj6I",
  authDomain: "designations-mhbtv.firebaseapp.com",
  projectId: "designations-mhbtv",
  appId: "1:1067727553272:web:d0d4f53eb33eadffc7f10d"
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
