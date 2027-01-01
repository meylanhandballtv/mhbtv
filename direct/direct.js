// ===== LE PROGRAMME : dans l'ordre de diffusion, en boucle =====
// lien : fichier MP4 (H.264) du dépôt, adresse directe, ou lien mega.nz/file/...
// duree : durée exacte "minutes:secondes" (les valeurs ci-dessous sont à corriger)
const PROGRAMME = [
  { titre: "2ème Tour Coupe Jacques battu 15G Excellence: Meylan vs Voiron", lien: "https://www.youtube.com/live/sZFHxay8POE?is=BnD3KvWEQ_BsLivq", duree: "1:21:22" },
];
const PAUSE = 10; // secondes de mire entre deux vidéos

const $ = id => document.getElementById(id);
const video = $('video');
const liste = PROGRAMME.map(p => ({ ...p, s: p.duree.split(':').reduce((a, n) => a * 60 + +n, 0) }));
const total = liste.reduce((a, p) => a + p.s + PAUSE, 0);
const cache = new Map();
let actuel = -1, erreur = false;

// Même instant = même image chez tous les visiteurs (calé sur l'horloge)
function antenne() {
  let t = (Date.now() / 1000) % total, i = 0;
  while (t >= liste[i].s + PAUSE) t -= liste[i++].s + PAUSE;
  return { i, t };
}

function adresse(lien) {
  if (!lien.includes('mega.nz/file/')) return Promise.resolve(lien);
  if (!cache.has(lien)) {
    const p = (async () => {
      const { File } = await import('https://cdn.jsdelivr.net/npm/megajs@1.2.2/dist/main.browser-es.mjs');
      const f = File.fromURL(lien);
      await f.loadAttributes();
      return URL.createObjectURL(new Blob([await f.downloadBuffer()], { type: 'video/mp4' }));
    })();
    p.catch(() => cache.delete(lien));
    cache.set(lien, p);
  }
  return cache.get(lien);
}

async function charger(i) {
  erreur = false;
  video.removeAttribute('src');
  video.load();
  try {
    const src = await adresse(liste[i].lien);
    if (actuel === i) video.src = src;
  } catch { if (actuel === i) erreur = true; }
}
video.addEventListener('error', () => { if (video.getAttribute('src')) erreur = true; });

const heure = ms => new Date(ms).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

function grille(i, t) {
  let debut = Date.now() + (liste[i].s + PAUSE - t) * 1000;
  $('grille').replaceChildren(...[1, 2, 3, 4, 5].map(k => {
    const p = liste[(i + k) % liste.length];
    const li = document.createElement('li');
    const h = document.createElement('time');
    h.textContent = heure(debut);
    li.append(h, p.titre);
    debut += (p.s + PAUSE) * 1000;
    return li;
  }));
}

function synchroniser() {
  const { i, t } = antenne(), p = liste[i], suivant = liste[(i + 1) % liste.length];
  if (i !== actuel) { actuel = i; charger(i); grille(i, t); }
  const pause = t >= p.s;
  if (!pause && !erreur && video.readyState > 0) {
    if (Math.abs(video.currentTime - t) > 2) video.currentTime = Math.min(t, video.duration);
    if (video.paused && !video.ended) video.play().catch(() => {});
  } else if (pause) video.pause();

  const visible = !pause && !erreur && !video.paused && video.readyState > 2;
  $('carte').hidden = visible;
  $('carte-titre').textContent = pause ? 'À suivre' : p.titre;
  $('carte-texte').textContent = pause ? `${suivant.titre}, dans ${Math.ceil(p.s + PAUSE - t)} s`
    : erreur ? 'Programme momentanément indisponible.' : 'Connexion à l’antenne…';
  $('titre').textContent = p.titre;
  $('barre').value = Math.min(1, t / p.s);
  $('reste').textContent = pause ? 'Terminé' : `Encore ${Math.ceil((p.s - t) / 60)} min`;
  $('horloge').textContent = heure(Date.now());
}

$('son').onclick = () => {
  video.muted = !video.muted;
  $('son').textContent = video.muted ? 'Activer le son' : 'Couper le son';
};
$('plein').onclick = () => {
  const e = $('ecran');
  if (e.requestFullscreen) e.requestFullscreen();
  else video.webkitEnterFullscreen?.(); // iPhone
};

synchroniser();
setInterval(synchroniser, 500);