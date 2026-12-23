const vue = document.getElementById('vue');
const CLE = 'revision-maths-v1';
const JOUR = 86400000;
const DELAIS = [1, 3, 7]; // jours avant de revoir une question ratée

let etat = { erreurs: {}, scores: {} };
try { etat = Object.assign(etat, JSON.parse(localStorage.getItem(CLE))); } catch (_) {}
const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (_) {} };

const aujourdhui = () => new Date().setHours(0, 0, 0, 0);
const dues = () => Object.keys(etat.erreurs).filter(k => etat.erreurs[k].date <= aujourdhui());
const question = cle => { const [id, i] = cle.split(':'); return CHAPITRES.find(c => c.id === id)?.qcm[i]; };
let minuteur = null;

function afficher(html) {
  vue.innerHTML = html;
  window.scrollTo(0, 0);
}
function bouton(texte, action, classe = '') {
  return `<button class="${classe}" data-action="${action}">${texte}</button>`;
}

const ECRANS = {
  cours() {
    afficher('<h2>Cours</h2>' + CHAPITRES.map(c => {
      const s = etat.scores[c.id];
      return bouton(`<b>${c.titre}</b><small>${s === undefined ? 'QCM à faire' : 'Dernier QCM : ' + s}</small>`, `chapitre:${c.id}`, 'carte');
    }).join('') + bouton('<b>Grand récapitulatif</b><small>Tous les résumés à la suite</small>', 'recap', 'carte'));
  },
  entrainement() {
    afficher('<h2>Entraînement</h2><p>Séries de 10 minutes, sans calculatrice. Réponds par un nombre entier.</p>' +
      Object.entries(NOMS_SERIES).map(([id, n]) => bouton(`<b>${n}</b>`, `serie:${id}`, 'carte')).join('') +
      bouton('<b>Mélange</b>', 'serie:tout', 'carte'));
  },
  annales() {
    afficher(`<h2>Épreuves</h2><p>Les sujets officiels, les feuilles-réponses et les corrigés sont publiés par l’association AORES.</p>
      <p><a class="carte" href="https://www.aores-sci.fr/" target="_blank" rel="noopener"><b>Ouvrir le site de l’AORES</b><small>Rubrique « Annales »</small></a></p>
      <p>Les épreuves blanches de 1 h 30 seront ajoutées plus tard.</p>`);
  },
  erreurs() {
    const total = Object.keys(etat.erreurs).length, n = dues().length;
    afficher(`<h2>Mes erreurs</h2><p>Questions de QCM à revoir aujourd’hui : <b>${n}</b> (sur ${total} en suivi).</p>` +
      (n ? bouton('Réviser', 'revoir', 'principal') : '<p>Une question ratée ou passée revient le lendemain, puis à 3 et 7 jours.</p>'));
  }
};

function chapitre(id) {
  const c = CHAPITRES.find(x => x.id === id);
  afficher(`<h2>${c.titre}</h2>${c.cours}<h3>Résumé</h3><div class="resume">${c.resume}</div>
    ${bouton('Faire le QCM', `qcm:${id}`, 'principal')}${bouton('S’entraîner', `serie:${id}`)}`);
}
function recap() {
  afficher('<h2>Grand récapitulatif</h2>' + CHAPITRES.map(c => `<h3>${c.titre}</h3><div class="resume">${c.resume}</div>`).join(''));
}

// --- QCM ---
let session = null;
function lancerQcm(cles, idChapitre) {
  session = { cles, i: 0, points: 0, idChapitre, repondu: false };
  montrerQuestion();
}
function montrerQuestion() {
  const q = question(session.cles[session.i]);
  session.repondu = false;
  afficher(`<p class="info">Question ${session.i + 1}/${session.cles.length} · juste +1, faux −0,25, passer 0 (barème d’entraînement)</p>
    <p class="enonce">${q.q}</p>` + q.c.map((t, j) => bouton(t, `rep:${j}`, 'choix')).join('') +
    bouton('Passer', 'rep:-1') + '<div id="retour"></div>');
}
function repondre(j) {
  if (session.repondu) return;
  session.repondu = true;
  const cle = session.cles[session.i], q = question(cle), juste = j === q.a;
  session.points += juste ? 1 : j < 0 ? 0 : -0.25;
  if (!juste) etat.erreurs[cle] = { niveau: 0, date: aujourdhui() + DELAIS[0] * JOUR };
  else if (etat.erreurs[cle] && etat.erreurs[cle].date <= aujourdhui()) {
    const n = etat.erreurs[cle].niveau + 1;
    if (n >= DELAIS.length) delete etat.erreurs[cle];
    else etat.erreurs[cle] = { niveau: n, date: aujourdhui() + DELAIS[n] * JOUR };
  }
  sauver();
  vue.querySelectorAll('.choix').forEach((b, k) => {
    if (k === q.a) b.classList.add('juste');
    else if (k === j) b.classList.add('faux');
  });
  vue.querySelectorAll('[data-action^="rep:"]').forEach(b => (b.disabled = true));
  document.getElementById('retour').innerHTML =
    `<p class="explication">${juste ? 'Juste. ' : ''}${q.e}</p>${bouton('Continuer', 'suivant', 'principal')}`;
}
function suivant() {
  if (++session.i < session.cles.length) return montrerQuestion();
  const score = `${String(session.points).replace('.', ',')}/${session.cles.length}`;
  if (session.idChapitre) { etat.scores[session.idChapitre] = score; sauver(); }
  afficher(`<h2>Terminé</h2><p class="score">${score}</p>${bouton('Retour aux cours', 'onglet:cours', 'principal')}`);
}

// --- Séries chronométrées ---
let serie = null;
function lancerSerie(id) {
  serie = { id, fin: Date.now() + 10 * 60000, justes: 0, total: 0 };
  clearInterval(minuteur);
  minuteur = setInterval(majTemps, 500);
  exercice();
}
function exercice() {
  if (Date.now() >= serie.fin) return finSerie();
  const liste = serie.id === 'tout' ? Object.values(GENERATEURS).flat() : GENERATEURS[serie.id];
  serie.ex = liste[alea(0, liste.length - 1)]();
  serie.repondu = false;
  afficher(`<p class="info"><span id="temps"></span> · ${serie.justes}/${serie.total} juste(s)</p>
    <p class="enonce">${serie.ex.q}</p>
    <form id="form"><input id="saisie" inputmode="text" autocomplete="off" placeholder="Réponse">
    <button class="principal">Valider</button></form><div id="retour"></div>${bouton('Arrêter', 'fin')}`);
  majTemps();
  document.getElementById('form').onsubmit = e => { e.preventDefault(); corriger(); };
  document.getElementById('saisie').focus();
}
function corriger() {
  if (serie.repondu) return;
  if (Date.now() >= serie.fin) return finSerie();
  const texte = document.getElementById('saisie').value.replace(/\s/g, '').replace('−', '-');
  if (!/^-?\d+$/.test(texte)) {
    document.getElementById('retour').innerHTML = '<p class="explication">Écris un nombre entier.</p>';
    return;
  }
  serie.repondu = true;
  serie.total++;
  const juste = Number(texte) === serie.ex.r;
  if (juste) serie.justes++;
  document.querySelector('#form button').disabled = true;
  document.getElementById('retour').innerHTML =
    `<p class="explication ${juste ? 'ok' : 'ko'}">${juste ? 'Juste.' : 'Faux.'} ${serie.ex.e}</p>${bouton('Suivant', 'exercice', 'principal')}`;
}
function majTemps() {
  const el = document.getElementById('temps');
  const reste = Math.max(0, Math.round((serie.fin - Date.now()) / 1000));
  if (el) el.textContent = `${Math.floor(reste / 60)}:${String(reste % 60).padStart(2, '0')}`;
  if (!reste) finSerie();
}
function finSerie() {
  clearInterval(minuteur);
  afficher(`<h2>Série terminée</h2><p class="score">${serie.justes}/${serie.total}</p>${bouton('Retour', 'onglet:entrainement', 'principal')}`);
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-action]');
  if (!b) return;
  const [a, v] = b.dataset.action.split(':');
  if (a === 'onglet') {
    clearInterval(minuteur);
    document.querySelectorAll('nav button').forEach(x => x.classList.toggle('actif', x.dataset.action === `onglet:${v}`));
    ECRANS[v]();
  } else if (a === 'chapitre') chapitre(v);
  else if (a === 'recap') recap();
  else if (a === 'qcm') lancerQcm(CHAPITRES.find(c => c.id === v).qcm.map((_, i) => `${v}:${i}`), v);
  else if (a === 'revoir') lancerQcm(dues().filter(question));
  else if (a === 'rep') repondre(Number(v));
  else if (a === 'suivant') suivant();
  else if (a === 'serie') lancerSerie(v);
  else if (a === 'exercice') exercice();
  else if (a === 'fin') finSerie();
});

ECRANS.cours();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
