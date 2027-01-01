// 1) Configuration Firebase (console > Paramètres du projet > Vos applications)
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyB5HPeYHDGGWK14B7dgyU_1y1s3kdPXj6I",
  authDomain: "designations-mhbtv.firebaseapp.com",
  projectId: "designations-mhbtv",
  appId: "1:1067727553272:web:d0d4f53eb33eadffc7f10d"
};
// 2) Matchs (exemples à remplacer). Ne jamais réutiliser un id.
const MATCHS = [
  { id: "m001", date: "2027-01-09", heure: "13:00", equipe: "15F2", adversaire: "Crolles", lieu: "Buclos" },
  { id: "m002", date: "2027-01-09", heure: "15:00", equipe: "13G1", adversaire: "Seyssinet", lieu: "Buclos" },
  { id: "m003", date: "2027-01-09", heure: "17:00", equipe: "15G2", adversaire: "St Genix", lieu: "Buclos" },
  { id: "m004", date: "2027-01-09", heure: "19:00", equipe: "18G1", adversaire: "Drac Isère", lieu: "Buclos" },
  { id: "m005", date: "2027-01-10", heure: "16:00", equipe: "18G2", adversaire: "Chambéry", lieu: "Buclos" },
  { id: "m006", date: "2027-01-16", heure: "13:00", equipe: "13G2", adversaire: "Uriage", lieu: "Buclos" },
  { id: "m007", date: "2027-01-16", heure: "15:00", equipe: "15F1", adversaire: "Domène", lieu: "Buclos" },
  { id: "m008", date: "2027-01-16", heure: "17:00", equipe: "15G1", adversaire: "Bourg St Marcel", lieu: "Buclos" },
  { id: "m009", date: "2027-01-16", heure: "19:00", equipe: "SF2", adversaire: "Crolles", lieu: "Buclos" },
  { id: "m010", date: "2027-01-16", heure: "21:00", equipe: "SF1", adversaire: "Annecy CSAV", lieu: "Buclos" },
  { id: "m011", date: "2027-01-17", heure: "12:00", equipe: "18F1", adversaire: "Etoile Beauvallon", lieu: "Buclos" },
  { id: "m012", date: "2027-01-17", heure: "14:00", equipe: "SG2", adversaire: "Chirens", lieu: "Buclos" },
  { id: "m013", date: "2027-01-17", heure: "16:00", equipe: "SG1", adversaire: "Oyonnax", lieu: "Buclos" },
  { id: "m014", date: "2027-01-30", heure: "13:00", equipe: "11G1", adversaire: "Domène", lieu: "Buclos" },
  { id: "m015", date: "2027-01-30", heure: "15:00", equipe: "13F1", adversaire: "Crolles", lieu: "Buclos" },
  { id: "m016", date: "2027-01-30", heure: "17:00", equipe: "15F2", adversaire: "Albertville", lieu: "Buclos" },
  { id: "m017", date: "2027-01-30", heure: "19:00", equipe: "18G1", adversaire: "HBC2E", lieu: "Buclos" },
  { id: "m018", date: "2027-01-30", heure: "21:00", equipe: "SF1", adversaire: "Voiron", lieu: "Buclos" },
  { id: "m019", date: "2027-01-31", heure: "14:00", equipe: "11F1", adversaire: "Bourgoin", lieu: "Buclos" },
  { id: "m020", date: "2027-01-31", heure: "16:00", equipe: "15F1", adversaire: "HBC2E/GSMH", lieu: "Buclos" },
];
// 3) Membres : identifiant de connexion.html -> nom affiché
const MEMBRES = {
  "xavier.fini": "Xavier Fini",
  "marie.dalzotto": "Marie Dal Zotto",
  "emmanuel.alvesdemoura": "Emmanuel Alves de Moura",
  "nicolas.marin": "Nicolas Marin",
  "nabil.sabah": "Nabil Sabah",
  "enzo.achour": "Enzo Achour",
  "tanguy.viallon": "Tanguy Viallon",
  "elisa.kere": "Elisa Kere",
  "tim.tour": "Tim Tour"
  "kylian.tour": "Kylian Tour",
  "lancelot.combat": "Lancelot Combat",
  "yoan.dussert": "Yoan Dussert",
  "younes.chiker": "Younes Chiker",
  "ennio.arizzi": "Ennio Arizzi"
};
