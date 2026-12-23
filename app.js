const vue = document.getElementById('vue');
const CLE = 'revision-maths-v1';
const JOUR = 86400000;
const DELAIS = [1, 3, 7]; // jours avant de revoir une question ratée
const CONCOURS = new Date(2027, 2, 13);

let etat = { erreurs: {}, scores: {} };
try { etat = Object.assign(etat, JSON.parse(localStorage.getItem(CLE))); } catch (_) {}
const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (_) {} };

// Une clé de question s'écrit "idChapitre:numéro".
const CHAPITRES = THEMES.flatMap(t => t.chapitres.map(c => Object.assign(c, { theme: t })));
const chapitreDe = id => CHAPITRES.find(c => c.id === id);

// Une question : { id du chapitre, q, c (bonne réponse en premier), e }. Sa clé sert à ne jamais la reposer.
const cleDe = x => `${x.id}|${x.q}|${x.c[0]}`;
// Anciennes clés "chapitre:numéro" : on y rattache la question.
for (const [cle, s] of Object.entries(etat.erreurs)) {
  if (s.item) continue;
  const [id, i] = cle.split(':'), q = chapitreDe(id)?.qcm[i];
  delete etat.erreurs[cle];
  if (q) { const item = { id, ...q }; etat.erreurs[cleDe(item)] = { ...s, item }; }
}
etat.vues = etat.vues || {};

// n questions jamais posées pour un chapitre : d'abord quelques questions rédigées à la main, puis des questions générées.
function tirer(c, n) {
  const fixes = melanger(c.qcm.map(q => ({ id: c.id, ...q }))).filter(x => !etat.vues[cleDe(x)]).slice(0, Math.floor(n / 2));
  const prises = new Set(fixes.map(cleDe)), liste = [...fixes];
  const generer = () => { const [q, choix, e] = pick(QGEN[c.id])(); return { id: c.id, q, c: choix, e }; };
  for (let essai = 0; liste.length < n && essai < 600; essai++) {
    const x = generer(), k = cleDe(x);
    // Passé 500 essais, toutes les variantes ont été vues : on accepte d'en revoir.
    if (!prises.has(k) && (!etat.vues[k] || essai > 500)) { prises.add(k); liste.push(x); }
  }
  return liste;
}
const aujourdhui = () => new Date().setHours(0, 0, 0, 0);
const suivies = () => Object.keys(etat.erreurs);
const dues = () => suivies().filter(k => etat.erreurs[k].date <= aujourdhui());
let minuteur = null;

function melanger(liste) {
  const l = [...liste];
  for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
  return l;
}
function afficher(html) {
  vue.innerHTML = html;
  window.scrollTo(0, 0);
}
function bouton(texte, action, classe = '') {
  return `<button class="${classe}" data-action="${action}">${texte}</button>`;
}
const retour = (texte, action) => bouton(`← ${texte}`, action, 'retour');
const fr = x => String(x).replace('.', ',');
const texteScore = s => `${fr(s.points)}/${s.total}`;
const part = s => (s ? Math.max(0, s.points / s.total) : 0);
const barre = x => `<span class="barre"><span style="width:${Math.round(x * 100)}%"></span></span>`;
const score = cle => { const s = etat.scores[cle]; return s && typeof s === 'object' ? s : null; };

function carte(icone, titre, sousTitre, action, progression) {
  return bouton(`<span class="pastille">${icone}</span><span class="corps"><b>${titre}</b><small>${sousTitre}</small>${progression === undefined ? '' : barre(progression)}</span>`, action, 'carte');
}

const ECRANS = {
  cours() {
    const jours = Math.round((CONCOURS - aujourdhui()) / JOUR);
    afficher(`<p class="info">${jours > 0 ? `Concours dans ${jours} jours` : 'Révisions'}</p><h1>Bonjour</h1>` +
      THEMES.map((t, k) => {
        const titreGroupe = t.groupe !== THEMES[k - 1]?.groupe ? `<h3>${t.groupe}</h3>` : '';
        const faits = t.chapitres.filter(c => score(c.id)).length;
        const progression = t.chapitres.reduce((n, c) => n + part(score(c.id)), 0) / t.chapitres.length;
        return titreGroupe + carte(t.icone, t.titre, `${faits}/${t.chapitres.length} chapitres testés`, `theme:${t.id}`, progression);
      }).join('') +
      '<h3>Tout revoir</h3>' +
      carte('Σ', 'Grand récapitulatif', 'Tous les résumés', 'recap') +
      bouton('Série de 10 minutes', 'serie:tout', 'principal'));
  },
  entrainement() {
    afficher('<h2>Entraînement</h2><p>Séries de 10 minutes, sans calculatrice : 3 QCM pour 1 réponse brute.</p>' +
      Object.entries(NOMS_SERIES).map(([id, n]) => bouton(`<b>${n}</b>`, `serie:${id}`, 'simple')).join('') +
      bouton('<b>Mélange</b>', 'serie:tout', 'simple'));
  },
  annales() { listeEpreuves(); },
  erreurs() {
    const n = dues().length;
    afficher(`<h2>Mes erreurs</h2><p>Questions à revoir aujourd’hui : <b>${n}</b> (sur ${suivies().length} en suivi).</p>` +
      (n ? bouton('Réviser', 'revoir', 'principal') : '<p>Une question ratée ou passée revient le lendemain, puis à 3 et 7 jours.</p>'));
  }
};

function theme(id) {
  const t = THEMES.find(x => x.id === id);
  const s = score(`theme:${id}`);
  const total = 3 * t.chapitres.length;
  afficher(retour('Tous les thèmes', 'onglet:cours') + `<h2>${t.titre}</h2>` +
    t.chapitres.map((c, i) => carte(i + 1, c.titre, score(c.id) ? `Questions : ${texteScore(score(c.id))}` : 'Pas encore testé', `chapitre:${c.id}`, part(score(c.id)))).join('') +
    `<h3>Contrôle du thème</h3><p>${total} questions sur tous les chapitres, nouvelles à chaque fois.${s ? ` Dernier résultat : <b>${texteScore(s)}</b>.` : ''}</p>` +
    bouton('Faire le contrôle', `controle:${id}`, 'principal') +
    `<h3>Niveau concours</h3><p>3 QCM, 2 réponses brutes et 1 question rédigée, en 20 minutes.${etat.scores[`blanche:t_${id}`] ? ` Dernier résultat : <b>${fr(etat.scores[`blanche:t_${id}`].sur100)}/100</b>.` : ''}</p>` +
    (blanche && !blanche.finie && blanche.id === `t_${id}` ? bouton('Reprendre', 'ep-breprendre', 'principal') : '') +
    bouton('M, L et R', `ep-bouvrir:t_${id}`));
}
function chapitre(id) {
  const c = chapitreDe(id), liste = c.theme.chapitres, i = liste.indexOf(c);
  afficher(retour(c.theme.titre, `theme:${c.theme.id}`) +
    `<p class="info">Chapitre ${i + 1} sur ${liste.length}</p><h2>${c.titre}</h2><article>${c.cours}</article>
    <h3>À retenir</h3><div class="resume">${c.resume}</div>
    ${bouton('Vérifier que j’ai compris (4 questions)', `qcm:${id}`, 'principal')}
    <div class="paire">${i > 0 ? bouton('← Précédent', `chapitre:${liste[i - 1].id}`) : ''}${i < liste.length - 1 ? bouton('Suivant →', `chapitre:${liste[i + 1].id}`) : ''}</div>`);
}
function recap() {
  afficher(retour('Tous les thèmes', 'onglet:cours') + '<h2>Grand récapitulatif</h2>' +
    THEMES.map(t => `<h3>${t.titre}</h3>` + t.chapitres.map(c => `<div class="resume"><b>${c.titre}</b>${c.resume}</div>`).join('')).join(''));
}

// --- QCM : questions d'un chapitre, contrôle d'un thème ou révision des erreurs ---
let session = null;
function lancerQcm(items, contexte = {}) {
  session = { items: melanger(items), i: 0, parChapitre: {}, points: 0, contexte, repondu: false };
  montrerQuestion();
}
function montrerQuestion() {
  const q = session.items[session.i];
  session.repondu = false;
  etat.vues[cleDe(q)] = 1;
  sauver();
  session.choix = melanger(q.c.map((_, j) => j)); // 0 = bonne réponse
  afficher(`<p class="info">Question ${session.i + 1} sur ${session.items.length} · juste +1, faux −0,25, passer 0</p>
    ${barre(session.i / session.items.length)}<p class="enonce">${q.q}</p>` +
    session.choix.map(j => bouton(q.c[j], `rep:${j}`, 'choix')).join('') +
    bouton('Passer', 'rep:-1') + '<div id="retour"></div>' + bouton('Quitter', 'onglet:cours', 'retour'));
}
function repondre(j) {
  if (session.repondu) return;
  session.repondu = true;
  const q = session.items[session.i], cle = cleDe(q), juste = j === 0;
  const gain = juste ? 1 : j < 0 ? 0 : -0.25;
  const id = q.id;
  const s = session.parChapitre[id] || (session.parChapitre[id] = { points: 0, total: 0 });
  s.points += gain; s.total++; session.points += gain;
  if (!juste) etat.erreurs[cle] = { niveau: 0, date: aujourdhui() + DELAIS[0] * JOUR, item: q };
  else if (etat.erreurs[cle] && etat.erreurs[cle].date <= aujourdhui()) {
    const n = etat.erreurs[cle].niveau + 1;
    if (n >= DELAIS.length) delete etat.erreurs[cle];
    else etat.erreurs[cle] = { niveau: n, date: aujourdhui() + DELAIS[n] * JOUR, item: q };
  }
  sauver();
  vue.querySelectorAll('[data-action^="rep:"]').forEach(b => {
    const k = Number(b.dataset.action.split(':')[1]);
    b.disabled = true;
    if (k === 0) b.classList.add('juste');
    else if (k === j && k > 0) b.classList.add('faux');
  });
  document.getElementById('retour').innerHTML =
    `<p class="explication">${juste ? 'Juste. ' : ''}${q.e}</p>${bouton('Continuer', 'suivant', 'principal')}`;
}
function suivant() {
  if (++session.i < session.items.length) return montrerQuestion();
  const total = { points: session.points, total: session.items.length };
  const { chapitre: idC, theme: idT } = session.contexte;
  let suite = bouton('Retour à l’accueil', 'onglet:cours', 'principal');
  let detail = '';
  if (idC) {
    etat.scores[idC] = total;
    const c = chapitreDe(idC), apres = c.theme.chapitres[c.theme.chapitres.indexOf(c) + 1];
    suite = (apres ? bouton('Chapitre suivant', `chapitre:${apres.id}`, 'principal')
      : bouton('Faire le contrôle du thème', `controle:${c.theme.id}`, 'principal')) +
      bouton('Relire ce chapitre', `chapitre:${idC}`) + bouton('Retour au thème', `theme:${c.theme.id}`);
  } else if (idT) {
    etat.scores[`theme:${idT}`] = total;
    const t = THEMES.find(x => x.id === idT);
    detail = '<h3>Par chapitre</h3><p>Touche un chapitre pour le relire.</p>' + t.chapitres.map((c, i) => {
      const s = session.parChapitre[c.id];
      return carte(i + 1, c.titre, texteScore(s), `chapitre:${c.id}`, part(s));
    }).join('');
    suite = bouton('Retour au thème', `theme:${idT}`, 'principal');
  }
  sauver();
  afficher(`<h2>Terminé</h2><p class="score">${texteScore(total)}</p>${detail}${suite}`);
}

// --- Séries chronométrées ---
let serie = null;
function lancerSerie(id) {
  serie = { id, fin: Date.now() + 10 * 60000, justes: 0, total: 0 };
  clearInterval(minuteur);
  minuteur = setInterval(majTemps, 500);
  exercice();
}
// Les chapitres dont viennent les QCM de chaque série.
const CHAPITRES_SERIE = {
  logique: ['ensembles', 'parties', 'implications', 'raisonnements'],
  probabilites: THEMES.find(t => t.id === 'probabilites').chapitres.map(c => c.id),
  derivees: ['derivation-1', 'derivation-composee', 'exponentielle', 'ln-fonction'],
  analyse: ['limites', 'limites-fonctions', 'croissances', 'ln-algebre', 'cercle', 'fonctions-trigo'],
  algebre: ['calcul', 'second-degre'],
  geometrie: ['vecteurs', 'produit-scalaire', 'droites-cercles', 'configurations'],
  suites: ['arithmetiques', 'geometriques', 'arithmetico-geometriques', 'recurrence'],
  denombrement: ['principes', 'listes', 'combinaisons', 'binome'],
  arithmetique: ['divisibilite', 'congruences', 'pgcd', 'premiers'],
  complexes: ['algebrique', 'trigonometrique', 'equations-complexes']
};
// Renvoie un tirage jamais vu (ou le dernier essai quand tout a été vu).
function inedit(fabriquer, cle) {
  let x;
  for (let essai = 0; essai < 100; essai++) { x = fabriquer(); if (!etat.vues[cle(x)]) break; }
  etat.vues[cle(x)] = 1;
  sauver();
  return x;
}
// Comme au concours, surtout des QCM : 3 QCM puis 1 réponse brute.
function exercice() {
  if (Date.now() >= serie.fin) return finSerie();
  serie.n = (serie.n || 0) + 1;
  serie.repondu = false;
  const brute = serie.n % 4 === 0;
  let corps;
  if (brute) {
    const liste = serie.id === 'tout' ? Object.values(GENERATEURS).flat() : GENERATEURS[serie.id];
    serie.ex = inedit(() => pick(liste)(), x => 'serie|' + x.q);
    corps = `<p class="info">Réponse brute : un nombre entier</p><p class="enonce">${serie.ex.q}</p>
      <form id="form"><input id="saisie" inputmode="text" autocomplete="off" placeholder="Réponse">
      <button class="principal">Valider</button></form>`;
  } else {
    const ids = serie.id === 'tout' ? Object.keys(QGEN) : CHAPITRES_SERIE[serie.id];
    serie.ex = inedit(() => { const id = pick(ids), [q, c, e] = pick(QGEN[id])(); return { id, q, c, e }; }, cleDe);
    corps = `<p class="info">QCM</p><p class="enonce">${serie.ex.q}</p>` +
      melanger(serie.ex.c.map((_, j) => j)).map(j => bouton(serie.ex.c[j], `choix:${j}`, 'choix')).join('');
  }
  afficher(`<p class="info"><span id="temps"></span> · ${serie.justes}/${serie.total} juste(s)</p>${corps}<div id="retour"></div>${bouton('Arrêter', 'fin')}`);
  majTemps();
  if (brute) {
    document.getElementById('form').onsubmit = e => { e.preventDefault(); corriger(); };
    document.getElementById('saisie').focus();
  }
}
function choisir(j) {
  if (serie.repondu) return;
  if (Date.now() >= serie.fin) return finSerie();
  serie.repondu = true;
  serie.total++;
  if (j === 0) serie.justes++;
  vue.querySelectorAll('[data-action^="choix:"]').forEach(b => {
    const k = Number(b.dataset.action.split(':')[1]);
    b.disabled = true;
    if (k === 0) b.classList.add('juste');
    else if (k === j) b.classList.add('faux');
  });
  document.getElementById('retour').innerHTML =
    `<p class="explication">${j === 0 ? 'Juste. ' : 'Faux. '}${serie.ex.e}</p>${bouton('Suivant', 'exercice', 'principal')}`;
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
  if (a !== 'exercice' && a !== 'fin' && a !== 'choix' && !a.startsWith('ep-')) clearInterval(minuteur);
  if (a === 'onglet') { activer(v); ECRANS[v](); }
  else if (a === 'theme') theme(v);
  else if (a === 'chapitre') chapitre(v);
  else if (a === 'recap') recap();
  else if (a === 'qcm') lancerQcm(tirer(chapitreDe(v), 4), { chapitre: v });
  else if (a === 'controle') lancerQcm(THEMES.find(t => t.id === v).chapitres.flatMap(c => tirer(c, 3)), { theme: v });
  else if (a === 'revoir') lancerQcm(dues().map(k => etat.erreurs[k].item));
  else if (a === 'rep') repondre(Number(v));
  else if (a === 'suivant') suivant();
  else if (a === 'serie') { activer('entrainement'); lancerSerie(v); }
  else if (a === 'exercice') exercice();
  else if (a === 'choix') choisir(Number(v));
  else if (a === 'fin') finSerie();
});
function activer(onglet) {
  document.querySelectorAll('nav button').forEach(x => x.classList.toggle('actif', x.dataset.action === `onglet:${onglet}`));
}

ECRANS.cours();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
