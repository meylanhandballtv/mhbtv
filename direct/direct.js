// ===== RÉGLAGE =====
const NOMBRE = 15; // nombre de directs passés repris de la chaîne (50 maximum)

// ===== PROGRAMME DE SECOURS : utilisé seulement si la chaîne ne répond pas =====
// lien : YouTube (watch, youtu.be, shorts, live), fichier MP4 (H.264), ou lien mega.nz/file/...
// duree : durée exacte "minutes:secondes" (les valeurs ci-dessous sont à corriger)
const PROGRAMME = [
   { titre: "Générique chaîne MHBTV", lien: "https://youtu.be/rIToAUyL9Fo", duree: "1:36" },
];
const PAUSE = 10; // secondes de mire entre deux vidéos

// ===== DIRECT YOUTUBE =====
const URL_LIVE = 'https://script.google.com/macros/s/AKfycbyRJRt_4Ofg4WJUHHmyK06diuqqW4jA0pP4VNaSTLdSAndaKMxl6dCLbpne8tUOfAI/exec';    // adresse .../exec de l'application web Apps Script (live.gs)
const LIVE_MANUEL = ''; // secours : colle ici le lien du direct pour forcer la bascule

const $ = id => document.getElementById(id);
const video = $('video');
let liste = [], total = 0, signature = '';
const cache = new Map();
let actuel = -1, erreur = false;

// ── YouTube ──
const idYT = lien => lien.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|live\/|shorts\/|embed\/))([\w-]{11})/)?.[1];
let yt = null, ytPret = false, ytCharge = -1;

const cadre = document.createElement('div');
cadre.style.cssText = 'position:absolute;inset:0;pointer-events:none';
cadre.hidden = true;
cadre.append(document.createElement('div'));
$('carte').before(cadre);

if (URL_LIVE || LIVE_MANUEL || liste.some(p => idYT(p.lien))) {
  window.onYouTubeIframeAPIReady = () => {
    yt = new YT.Player(cadre.firstChild, {
      width: '100%', height: '100%',
      playerVars: { autoplay: 1, mute: 1, controls: 0, disablekb: 1, playsinline: 1, rel: 0 },
      events: {
        onReady: () => { ytPret = true; },
        onError: () => { erreur = true; }
      }
    });
  };
  const script = document.createElement('script');
  script.src = 'https://www.youtube.com/iframe_api';
  document.head.append(script);
}

function synchroniserYT(id, t, pause) {
  if (!ytPret) return false;
  if (pause) { yt.pauseVideo(); return false; }
  if (ytCharge !== actuel) {
    ytCharge = actuel;
    yt.loadVideoById({ videoId: id, startSeconds: t });
    video.muted ? yt.mute() : yt.unMute();
    return false;
  }
  const etat = yt.getPlayerState(); // 1 lecture, 2 pause, 3 chargement, 5 prête
  if (etat === 1 && Math.abs(yt.getCurrentTime() - t) > 3) yt.seekTo(t, true);
  if (etat === 2 || etat === 5 || etat === -1) yt.playVideo();
  return etat === 1;
}

// ── Direct de la chaîne ──
let idDirect = idYT(LIVE_MANUEL) || '', directAffiche = '';

async function verifierDirect() {
  if (!URL_LIVE) return;
  try {
    const r = await (await fetch(`${URL_LIVE}?n=${NOMBRE}`, { signal: AbortSignal.timeout(20000) })).json();
    if (!LIVE_MANUEL) idDirect = r.id || '';
    programmer(r.videos || []);
  }
  catch (e) { console.warn('Vérification du direct impossible', e); } // on garde l'état précédent
}

function modeDirect(actif) {
  document.querySelector('aside').hidden = actif;
  document.querySelector('main').style.gridTemplateColumns = actif ? 'minmax(0,1fr)' : '';
  $('barre').hidden = actif;
}

function afficherDirect() {
  if (directAffiche !== idDirect) { // le programme s'interrompt
    directAffiche = idDirect;
    actuel = ytCharge = -1;
    erreur = false;
    video.pause();
    video.removeAttribute('src');
    video.load();
    cadre.hidden = false;
    modeDirect(true);
    yt.loadVideoById(idDirect);
    video.muted ? yt.mute() : yt.unMute();
  }
  const etat = yt.getPlayerState();
  if (etat === 2 || etat === 5 || etat === -1) yt.playVideo();
  $('carte').hidden = etat === 1 && !erreur;
  $('carte-titre').textContent = 'En direct';
  $('carte-texte').textContent = erreur ? 'Lecture impossible ici : regardez le direct sur notre chaîne YouTube.'
    : 'Connexion à la retransmission…';
  $('titre').textContent = yt.getVideoData()?.title || 'Retransmission en direct';
  $('reste').textContent = 'Retransmission en cours';
  $('horloge').textContent = heure(Date.now());
}

function programmer(prog) {
  const nouvelle = prog.map(p => ({ ...p, s: p.duree.split(':').reduce((a, n) => a * 60 + +n, 0) }))
    .filter(p => p.s > 0);
  const cle = nouvelle.map(p => p.lien).join();
  if (!nouvelle.length || cle === signature) return;
  signature = cle;
  liste = nouvelle;
  total = liste.reduce((a, p) => a + p.s + PAUSE, 0);
  actuel = -1; // le programme a changé : on recharge
}
programmer(PROGRAMME);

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
  ytCharge = -1;
  cadre.hidden = !idYT(liste[i].lien);
  if (!cadre.hidden) return; // la synchronisation lance la vidéo YouTube
  if (ytPret) yt.stopVideo();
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
    const id = idYT(p.lien); // affiche YouTube de la vidéo
    if (id) li.style.setProperty('--vignette', `url(https://i.ytimg.com/vi/${id}/mqdefault.jpg)`);
    debut += (p.s + PAUSE) * 1000;
    return li;
  }));
}

function synchroniser() {
  if (idDirect && ytPret) return afficherDirect();
  if (directAffiche) { // fin du direct : retour au programme
    directAffiche = '';
    actuel = -1;
    yt.stopVideo();
    modeDirect(false);
  }
  const { i, t } = antenne(), p = liste[i], suivant = liste[(i + 1) % liste.length];
  if (i !== actuel) { actuel = i; charger(i); grille(i, t); }
  const pause = t >= p.s;
  const id = idYT(p.lien);
  let enLecture = false;
  if (id) enLecture = !erreur && synchroniserYT(id, t, pause);
  else if (!pause && !erreur && video.readyState > 0) {
    if (Math.abs(video.currentTime - t) > 2) video.currentTime = Math.min(t, video.duration);
    if (video.paused && !video.ended) video.play().catch(() => {});
  } else if (pause) video.pause();

  if (!id) enLecture = !video.paused && video.readyState > 2;
  const visible = !pause && !erreur && enLecture;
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
  if (ytPret) video.muted ? yt.mute() : yt.unMute();
  $('son').textContent = video.muted ? 'Activer le son' : 'Couper le son';
};
$('plein').onclick = () => {
  const e = $('ecran');
  if (e.requestFullscreen) e.requestFullscreen();
  else video.webkitEnterFullscreen?.(); // iPhone
};

setInterval(verifierDirect, 60000);
verifierDirect().finally(() => { // on attend la liste de la chaîne avant de démarrer
  synchroniser();
  setInterval(synchroniser, 500);
});
