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

// garde.js protège la page ; on lit ici l'identifiant connecté, puis appelle pret(db, identifiant)
async function demarrer(pret) {
  let session = null;
  try { session = JSON.parse(sessionStorage.getItem("mhbtv_session")); } catch (e) {}
  if (!session) return; // garde.js redirige vers connexion.html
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

function stats(liste) {
  document.getElementById("stats").replaceChildren(...liste.map(([valeur, libelle]) => {
    const d = el("div", null, "stat-item");
    d.append(el("span", valeur, "stat-value"), el("span", libelle, "stat-label"));
    return d;
  }));
}
function tableau(colonnes) {
  const cadre = el("div", null, "tbl-wrap"), table = el("table", null, "reg");
  const tete = table.createTHead().insertRow();
  colonnes.forEach(c => tete.append(el("th", c)));
  cadre.append(table);
  document.getElementById("contenu").append(cadre);
  return table.createTBody();
}
