const CHOIX = { oui: "Présent", peutetre: "Incertain", non: "Absent" };
function el(tag, texte, classe) {
  const e = document.createElement(tag);
  if (texte != null) e.textContent = texte;
  if (classe) e.className = classe;
  return e;
}
function dateFr(m) {
  return new Date(m.date + "T12:00").toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" }) + " à " + m.heure;
}
function matchsAVenir() {
  const auj = new Date().toLocaleDateString("sv-SE");
  return MATCHS.filter(m => m.date >= auj).sort((a, b) => (a.date + a.heure).localeCompare(b.date + b.heure));
}
function message(t) { document.getElementById("message").textContent = t; }

// Utilise la session ouverte par connexion.html, puis appelle pret(db, identifiant)
async function demarrer(pret) {
  let session = null;
  try { session = JSON.parse(sessionStorage.getItem("mhbtv_session")); } catch (e) {}
  const page = location.pathname.split("/").pop();
  if (!session || session.exp < Date.now() || !session.pages.some(p => p.fichier === page))
    return location.replace("connexion.html");
  document.getElementById("sortie").onclick = () => {
    sessionStorage.removeItem("mhbtv_session");
    location.href = "connexion.html";
  };
  if (!MEMBRES[session.id]) return message("Ce compte n’est pas dans la liste des membres (dispo-data.js).");
  try {
    firebase.initializeApp(FIREBASE_CONFIG);
    message("Chargement…");
    const db = firebase.firestore();
    await db.collection("dispos").limit(1).get();
    message("");
    await pret(db, session.id);
  } catch (err) {
    message("Lecture impossible. Vérifiez la configuration et les règles Firebase.");
  }
}
