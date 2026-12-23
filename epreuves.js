// Épreuve en conditions réelles : chrono, feuille-réponse et correction.
// Aucun sujet n'est recopié ici : énoncés et corrigés s'ouvrent sur le site de l'AORES.
const BASE_AORES = 'https://www.aores-sci.fr/static/base/pdf/annales/';
const CLE_EPREUVE = 'revision-maths-epreuve';
const DUREE = 90 * 60000;
const NOMS_EPREUVES = { MG: 'Épreuve 1 · Générales', ME: 'Épreuve 2A · Expertes', MGA: 'Épreuve 2B · Générales avancées' };
// Nombre de questions [QCM, réponse brute, rédigées] de chaque sujet.
const SUJETS = {
  2026: { MG: [75, 9, 6], ME: [67, 8, 5], MGA: [67, 8, 5] },
  2025: { MG: [75, 9, 6], ME: [67, 9, 6], MGA: [67, 9, 5] },
  2024: { MG: [74, 10, 5], ME: [67, 7, 5], MGA: [64, 7, 5] },
  2023: { MG: [76, 9, 5], ME: [70, 8, 6], MGA: [74, 8, 5] },
  2022: { MG: [77, 8, 6], ME: [64, 8, 4], MGA: [65, 10, 5] }
};
const LETTRES = ['A', 'B', 'C', 'D', 'E'];

let copie = null;
try { copie = JSON.parse(localStorage.getItem(CLE_EPREUVE)); } catch (_) {}
const sauverCopie = () => { try { localStorage.setItem(CLE_EPREUVE, JSON.stringify(copie)); } catch (_) {} };

const fichier = suffixe => `${BASE_AORES}${copie.annee}/${copie.type}${copie.annee}${suffixe}.pdf`;
const lien = (texte, suffixe) => `<a class="bouton" href="${fichier(suffixe)}" target="_blank" rel="noopener">${texte}</a>`;
const liensCorriges = () => lien('Corrigé du QCM', 'CorrigeM') +
  (copie.annee < 2026 ? lien('Corrigé feuille ○', 'CorrigeRond') + lien('Corrigé feuille △', 'CorrigeTriangle') : '');
const numeros = (lettre, n) => Array.from({ length: n }, (_, i) => lettre + (i + 1));

function listeEpreuves() {
  const enCours = copie && !copie.finie
    ? bouton(`<b>Reprendre : ${NOMS_EPREUVES[copie.type]} ${copie.annee}</b>`, 'ep-reprendre', 'principal') : '';
  afficher(`<h2>Épreuves</h2>${boutonsBlanches()}<h3>Annales officielles</h3><p>Les vrais sujets, en 1 h 30. Tu lis l’énoncé sur le site de l’AORES, tu réponds ici, puis tu corriges avec le corrigé officiel.</p>${enCours}` +
    Object.keys(SUJETS).sort().reverse().map(a => `<h3>Session ${a}</h3>` +
      Object.keys(NOMS_EPREUVES).map(t => {
        const s = etat.scores[`ep:${a}:${t}`];
        return bouton(`<b>${NOMS_EPREUVES[t]}</b>${s ? `<small> — ${fr(s.sur100)}/100</small>` : ''}`, `ep-ouvrir:${a}-${t}`, 'simple');
      }).join('')).join('') +
    '<p class="info">Les sessions 2022 et 2023 contiennent de la géométrie dans l’espace, retirée du programme.</p>');
}

function ouvrirEpreuve(code) {
  const [annee, type] = code.split('-');
  afficher(retour('Toutes les épreuves', 'onglet:annales') + `<h2>${NOMS_EPREUVES[type]} ${annee}</h2>
    <p>1 h 30, sans calculatrice. Le chrono continue même si tu quittes l’application.</p>` +
    (copie && !copie.finie ? '<p class="explication">Commencer effacera la copie en cours.</p>' : '') +
    bouton('Commencer', `ep-debut:${code}`, 'principal'));
}
function commencer(code) {
  const [annee, type] = code.split('-');
  copie = { annee: Number(annee), type, fin: Date.now() + DUREE, reponses: {}, corrige: {}, finie: false, etape: 'epreuve' };
  sauverCopie();
  feuille();
}

function ligneLettres(q, choisie, action) {
  return `<div class="ligne"><span>${q}</span>` + LETTRES.map(l =>
    `<button class="case${choisie === l ? ' coche' : ''}" data-action="${action}:${q}-${l}">${l}</button>`).join('') + '</div>';
}
function feuille() {
  const [m, l, r] = SUJETS[copie.annee][copie.type];
  afficher(retour('Toutes les épreuves', 'onglet:annales') +
    `<p class="chrono" id="temps"></p>` + lien('Ouvrir l’énoncé', 'Enonce') +
    '<h3>QCM</h3><p class="info">Touche de nouveau une case pour l’effacer. Une erreur retire des points.</p>' +
    numeros('M', m).map(q => ligneLettres(q, copie.reponses[q], 'ep-m')).join('') +
    '<h3>Réponses brutes</h3>' +
    numeros('L', l).map(q => `<div class="ligne"><span>${q}</span><input data-brute="${q}" autocomplete="off"></div>`).join('') +
    `<h3>Questions rédigées</h3><p>${r} questions (R1 à R${r}) à rédiger sur papier.</p>` +
    bouton('J’ai terminé : corriger', 'ep-terminer', 'principal'));
  vue.querySelectorAll('[data-brute]').forEach(i => {
    i.value = copie.reponses[i.dataset.brute] || '';
    i.oninput = () => { copie.reponses[i.dataset.brute] = i.value; sauverCopie(); };
  });
  clearInterval(minuteur);
  minuteur = setInterval(chrono, 500);
  chrono();
}
function chrono() {
  const reste = Math.round((copie.fin - Date.now()) / 1000);
  if (reste <= 0) return correction();
  const el = document.getElementById('temps');
  if (el) el.textContent = `${Math.floor(reste / 3600)}:${String(Math.floor(reste / 60) % 60).padStart(2, '0')}:${String(reste % 60).padStart(2, '0')}`;
}

// Notes données pendant la correction.
function choixNote(q, valeurs) {
  return valeurs.map(([texte, v]) => `<button class="case large${copie.corrige[q] === v ? ' coche' : ''}" data-action="ep-note:${q}_${v}">${texte}</button>`).join('');
}
function correction() {
  clearInterval(minuteur);
  copie.etape = 'correction';
  sauverCopie();
  const [m, l, r] = SUJETS[copie.annee][copie.type];
  const repondues = numeros('M', m).filter(q => copie.reponses[q]);
  const brutes = numeros('L', l).filter(q => (copie.reponses[q] || '').trim());
  afficher(retour('Toutes les épreuves', 'onglet:annales') + '<h2>Correction</h2>' + liensCorriges() +
    `<h3>QCM</h3><p>Pour chaque question où tu as répondu, touche la <b>bonne réponse</b> donnée par le corrigé.</p>` +
    (repondues.length ? repondues.map(q => `<p class="info">${q} · ta réponse : ${copie.reponses[q]}</p>` + ligneLettres(q, copie.corrige[q], 'ep-c')).join('') : '<p>Aucune réponse au QCM.</p>') +
    '<h3>Réponses brutes</h3>' +
    (brutes.length ? brutes.map(q => `<p class="info">${q} · ta réponse : <span data-texte="${q}"></span></p><div class="ligne">${choixNote(q, [['Juste', 1], ['Faux', 0]])}</div>`).join('') : '<p>Aucune réponse brute.</p>') +
    '<h3>Questions rédigées</h3><p>Note-toi avec le corrigé, ou demande une note à une IA.</p>' +
    bouton('Copier la demande de note pour une IA', 'ep-ia') +
    numeros('R', r).map(q => `<div class="ligne"><span>${q}</span>${choixNote(q, [['0', 0], ['½', 0.5], ['1', 1]])}</div>`).join('') +
    bouton('Voir mon total', 'ep-total', 'principal'));
  vue.querySelectorAll('[data-texte]').forEach(s => (s.textContent = copie.reponses[s.dataset.texte]));
}

function total() {
  const [m, l, r] = SUJETS[copie.annee][copie.type];
  const repondues = numeros('M', m).filter(q => copie.reponses[q]);
  const brutes = numeros('L', l).filter(q => (copie.reponses[q] || '').trim());
  const manquantes = [...repondues, ...brutes].filter(q => copie.corrige[q] === undefined);
  if (manquantes.length) return alert(`Il reste à corriger : ${manquantes.slice(0, 8).join(', ')}${manquantes.length > 8 ? '…' : ''}`);
  const justes = repondues.filter(q => copie.reponses[q] === copie.corrige[q]).length;
  const faux = repondues.length - justes;
  const ptsM = justes - 0.25 * faux;
  const ptsL = brutes.reduce((n, q) => n + copie.corrige[q], 0);
  const ptsR = numeros('R', r).reduce((n, q) => n + (copie.corrige[q] || 0), 0);
  const points = ptsM + ptsL + ptsR, maximum = m + l + r;
  const sur100 = Math.round(Math.max(0, points) / maximum * 1000) / 10;
  etat.scores[`ep:${copie.annee}:${copie.type}`] = { points, total: maximum, sur100 };
  sauver();
  copie.finie = true;
  sauverCopie();
  afficher(`<h2>${NOMS_EPREUVES[copie.type]} ${copie.annee}</h2><p class="score">${fr(sur100)}/100</p>
    <p class="explication">QCM : ${justes} juste(s), ${faux} fausse(s), ${m - repondues.length} sans réponse → ${fr(ptsM)} pt<br>
    Réponses brutes : ${fr(ptsL)}/${l}<br>Rédigées : ${fr(ptsR)}/${r}<br><b>Total : ${fr(points)}/${maximum}</b></p>
    <p class="info">Note indicative : 1 point par question, −0,25 par QCM faux. Le barème officiel varie selon les questions et n’est pas publié.</p>` +
    bouton('Retour aux épreuves', 'onglet:annales', 'principal'));
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-action^="ep-"]');
  if (!b) return;
  const i = b.dataset.action.indexOf(':');
  const a = i < 0 ? b.dataset.action : b.dataset.action.slice(0, i), v = b.dataset.action.slice(i + 1);
  if (a === 'ep-ouvrir') ouvrirEpreuve(v);
  else if (a === 'ep-debut') commencer(v);
  else if (a === 'ep-reprendre') (copie.etape === 'correction' ? correction() : feuille());
  else if (a === 'ep-m' || a === 'ep-c' || a === 'ep-note') {
    const [q, x] = v.split(a === 'ep-note' ? '_' : '-');
    if (a === 'ep-m' && Date.now() >= copie.fin) return correction();
    const cible = a === 'ep-m' ? copie.reponses : copie.corrige;
    const valeur = a === 'ep-note' ? Number(x) : x;
    if (cible[q] === valeur) delete cible[q]; else cible[q] = valeur;
    sauverCopie();
    b.parentElement.querySelectorAll('.case').forEach(c => c.classList.toggle('coche', c === b && cible[q] !== undefined));
  }
  else if (a === 'ep-terminer') { if (confirm('Terminer l’épreuve ? Tu ne pourras plus modifier tes réponses.')) correction(); }
  else if (a === 'ep-total') total();
  else if (a === 'ep-ia') copier(`${consigneNotation}\n\nJe joins aussi une capture de la question et, si je l'ai, de son corrigé.`, b);
});
