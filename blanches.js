// Épreuves blanches originales (aucun énoncé repris des annales). QCM : la première réponse est la bonne.
const M = (q, c, e) => ({ t: 'M', q, c, e });
const L = (q, r, e) => ({ t: 'L', q, r, e });
const R = (q, e) => ({ t: 'R', q, e });
const X = (titre, intro, items) => ({ titre, intro, items });
const DUREE_BLANCHE = 60 * 60000;
const CLE_BLANCHE = 'revision-maths-blanche';

const BLANCHES = {
b1: { titre: 'Blanche n° 1 · Générales', exercices: [
X('Une suite récurrente', 'u<sub>0</sub> = 1 et, pour tout n, u<sub>n+1</sub> = u<sub>n</sub>/3 + 4. On pose v<sub>n</sub> = u<sub>n</sub> − 6.', [
M('u<sub>1</sub> vaut :', ['13/3', '5/3', '5', '4'], '1/3 + 4 = 13/3.'),
M('Le point fixe de x ↦ x/3 + 4 est :', ['6', '4', '12', '3'], 'ℓ = ℓ/3 + 4 donne ℓ = 6.'),
M('La suite (v<sub>n</sub>) est :', ['géométrique de raison 1/3', 'arithmétique de raison 4', 'géométrique de raison 4', 'ni arithmétique ni géométrique'], 'v<sub>n+1</sub> = v<sub>n</sub>/3.'),
M('Pour tout n, u<sub>n</sub> vaut :', ['6 − 5/3<sup>n</sup>', '6 + 5/3<sup>n</sup>', '1 + 6/3<sup>n</sup>', '6 − 5 × 3<sup>n</sup>'], 'v<sub>0</sub> = −5.'),
M('La suite (u<sub>n</sub>) est :', ['croissante', 'décroissante', 'constante', 'non monotone'], '−5/3<sup>n</sup> augmente avec n.'),
L('Plus petit entier n tel que u<sub>n</sub> &gt; 5,9.', '4', 'Il faut 3<sup>n</sup> &gt; 50, donc n = 4.'),
M('La limite de v<sub>0</sub> + v<sub>1</sub> + … + v<sub>n</sub> est :', ['−15/2', '−5', '−10/3', '−∞'], '−5 / (1 − 1/3).'),
R('Démontrer par récurrence que u<sub>n</sub> ≤ 6 pour tout entier n.', 'Initialisation : u<sub>0</sub> = 1 ≤ 6. Hérédité : si u<sub>n</sub> ≤ 6, alors u<sub>n+1</sub> = u<sub>n</sub>/3 + 4 ≤ 6/3 + 4 = 6. Conclusion : la propriété est vraie pour tout n.')]),
X('Une fonction avec exponentielle', 'f est définie sur ℝ par f(x) = (x² − 3)e<sup>−x</sup>.', [
M('La limite de f en +∞ est :', ['0', '+∞', '−3', '−∞'], 'Croissances comparées.'),
M('La limite de f en −∞ est :', ['+∞', '0', '−∞', '−3'], 'x² − 3 → +∞ et e<sup>−x</sup> → +∞.'),
M('f′(x) est égal à :', ['(−x² + 2x + 3)e<sup>−x</sup>', '2x e<sup>−x</sup>', '−2x e<sup>−x</sup>', '(x² − 2x − 3)e<sup>−x</sup>'], '(uv)′ = u′v + uv′.'),
M('f est croissante sur :', ['[−1 ; 3]', '[−3 ; 1]', ']−∞ ; −1]', '[3 ; +∞['], 'f′(x) = −(x − 3)(x + 1)e<sup>−x</sup>.'),
M('f(3) vaut :', ['6e<sup>−3</sup>', '6e<sup>3</sup>', '12e<sup>−3</sup>', '9e<sup>−3</sup>'], '(9 − 3)e<sup>−3</sup>.'),
M('Le minimum de f sur ℝ est :', ['−2e', '−3', '−2/e', 'f n’a pas de minimum'], 'f(−1) = −2e, et f est positive pour x &gt; √3.'),
L('Nombre de solutions réelles de f(x) = 1.', '1', 'Une seule, avant −1 : le maximum local 6e<sup>−3</sup> est inférieur à 1.'),
L('Valeur de f′(0).', '3', '(0 + 0 + 3) × 1.'),
R('Donner l’équation de la tangente en 0, puis démontrer que f(x) = 0 a exactement deux solutions.', 'f(0) = −3 et f′(0) = 3, donc y = 3x − 3. Comme e<sup>−x</sup> &gt; 0, f(x) = 0 équivaut à x² = 3, soit x = √3 ou x = −√3.')]),
X('Un comité', 'On choisit un comité de 3 personnes parmi 5 filles et 4 garçons.', [
M('Nombre de comités possibles :', ['84', '504', '27', '729'], 'C(9,3).'),
M('Nombre de comités avec exactement 2 filles :', ['40', '20', '10', '80'], 'C(5,2) × 4.'),
M('Nombre de comités avec au moins un garçon :', ['74', '84', '40', '70'], '84 − C(5,3).'),
M('Si les trois rôles sont différents (présidence, secrétariat, trésorerie), le nombre de choix est :', ['504', '84', '729', '27'], '9 × 8 × 7.'),
M('Comité tiré au hasard : probabilité qu’il ne contienne que des filles.', ['5/42', '1/3', '125/729', '5/9'], '10/84.'),
L('Nombre d’anagrammes du mot CONCOURS.', '10080', '8!/(2! × 2!) : deux C et deux O.')]),
X('Logarithme', 'g est définie sur ]0 ; +∞[ par g(x) = x − ln x.', [
M('g′(x) vaut :', ['1 − 1/x', '1 − ln x', 'x − 1/x', '1 + 1/x'], 'Dérivée de ln : 1/x.'),
M('Le minimum de g vaut :', ['1', '0', 'e − 1', 'g n’a pas de minimum'], 'Atteint en x = 1.'),
M('On en déduit que, pour tout x &gt; 0 :', ['ln x &lt; x', 'ln x &gt; x', 'ln x ≤ x − 2', 'ln x ≥ x − 1'], 'g(x) ≥ 1 &gt; 0.'),
M('La limite de g en 0 à droite est :', ['+∞', '0', '−∞', '1'], '−ln x → +∞.'),
M('La négation de « ∀x &gt; 0, g(x) ≥ 1 » est :', ['∃x &gt; 0, g(x) &lt; 1', '∀x &gt; 0, g(x) &lt; 1', '∃x &gt; 0, g(x) ≥ 1', '∃x ≤ 0, g(x) &lt; 1'], 'On échange le quantificateur et on nie l’inégalité.'),
M('L’équation g(x) = 1/2 a :', ['aucune solution', 'une solution', 'deux solutions', 'une infinité de solutions'], 'Le minimum vaut 1.'),
L('Valeur de ln(e³) + ln(1/e).', '2', '3 − 1.')]),
X('Géométrie plane', 'Repère orthonormé : A(1 ; 1), B(5 ; 3), C(2 ; 6).', [
M('AB·AC (produit scalaire) vaut :', ['14', '6', '22', '9'], '4 × 1 + 2 × 5.'),
M('Le milieu de [AB] est :', ['(3 ; 2)', '(2 ; 1)', '(6 ; 4)', '(4 ; 2)'], 'Demi-somme des coordonnées.'),
M('Une équation de (AB) est :', ['x − 2y + 1 = 0', '2x − y − 1 = 0', 'x + 2y − 3 = 0', 'x − 2y − 1 = 0'], 'A et B la vérifient.'),
M('L’aire du triangle ABC vaut :', ['9', '18', '7', '14'], '|4 × 5 − 2 × 1| / 2.'),
M('La distance de C à la droite (AB) est :', ['9/√5', '9', '9/5', '√5'], '2 × aire / AB, avec AB = 2√5.'),
L('Carré du rayon du cercle de diamètre [AB].', '5', 'AB² = 20, donc r² = 20/4.')]),
X('Pour finir', '', [
M('Si cos x = 1/3, alors cos 2x vaut :', ['−7/9', '2/3', '−1/9', '7/9'], '2cos²x − 1.'),
M('Dans ]−π ; π], les solutions de cos x = 1/2 sont :', ['π/3 et −π/3', 'π/3 et 2π/3', 'π/6 et −π/6', 'π/3 seulement'], 'x = ±a.'),
R('Démontrer que, pour tout n ≥ 1, 1 + 3 + 5 + … + (2n − 1) = n².', 'Récurrence : pour n = 1, 1 = 1². Si la somme vaut n², en ajoutant 2n + 1 on obtient n² + 2n + 1 = (n + 1)². (Ou : somme arithmétique, n × (1 + 2n − 1)/2.)')])
] },
b2: { titre: 'Blanche n° 2 · Maths expertes', exercices: [
X('Un nombre complexe', 'z = 1 + i√3.', [
M('|z| vaut :', ['2', '4', '√3', '√2'], '√(1 + 3).'),
M('Un argument de z est :', ['π/3', 'π/6', 'π/4', '2π/3'], 'cos = 1/2, sin = √3/2.'),
M('z³ vaut :', ['−8', '8', '8i', '−8i'], '2³e<sup>iπ</sup>.'),
M('z multiplié par son conjugué vaut :', ['4', '−2', '2', '4i'], '|z|².'),
M('1/z vaut :', ['(1 − i√3)/4', '(1 − i√3)/2', '1 − i√3', '(1 + i√3)/4'], 'Conjugué divisé par |z|².'),
M('z<sup>n</sup> est réel exactement quand n est un multiple de :', ['3', '6', '2', '4'], 'nπ/3 doit être un multiple de π.'),
L('Plus petit n ≥ 1 tel que z<sup>n</sup> soit un réel positif.', '6', 'nπ/3 = 2kπ.'),
M('z et son conjugué sont les solutions de :', ['z² − 2z + 4 = 0', 'z² + 2z + 4 = 0', 'z² − 2z − 4 = 0', 'z² − 4z + 2 = 0'], 'Somme 2, produit 4.'),
M('A d’affixe z et B d’affixe son conjugué : le triangle OAB est :', ['isocèle mais pas équilatéral', 'équilatéral', 'rectangle en O', 'aplati'], 'OA = OB = 2 et AB = 2√3.'),
M('L’ensemble des points tels que |z − 1| = |z − i| est :', ['la droite d’équation y = x', 'la droite d’équation y = −x', 'un cercle', 'la droite d’équation x = 1/2'], 'Médiatrice des points d’affixes 1 et i.'),
M('(1 + i)<sup>10</sup> vaut :', ['32i', '−32i', '32', '1024i'], '(2i)<sup>5</sup>.'),
R('Résoudre z² − 4z + 13 = 0 et donner le module des solutions.', 'Δ = 16 − 52 = −36 = (6i)². Les solutions sont 2 + 3i et 2 − 3i, de module √13.')]),
X('Arithmétique', '', [
M('PGCD(362, 154) vaut :', ['2', '6', '8', '22'], 'Restes successifs : 54, 46, 8, 6, 2, 0.'),
M('Le reste de 5<sup>2027</sup> dans la division par 13 est :', ['8', '5', '12', '1'], '5⁴ ≡ 1 et 2027 ≡ 3 [4], or 5³ ≡ 8.'),
M('Une solution de 7x − 5y = 1 est :', ['(3 ; 4)', '(4 ; 3)', '(2 ; 3)', '(5 ; 7)'], '21 − 20 = 1.'),
M('Toutes les solutions entières de 7x − 5y = 1 sont (k entier) :', ['(3 + 5k ; 4 + 7k)', '(3 + 7k ; 4 + 5k)', '(3 + 5k ; 4 − 7k)', '(3k ; 4k)'], 'Théorème de Gauss.'),
M('Un inverse de 7 modulo 5 est :', ['3', '2', '4', '1'], '7 × 3 = 21 ≡ 1.'),
L('Plus petit entier naturel n tel que n ≡ 3 [7] et n ≡ 4 [5].', '24', '3, 10, 17, 24 : le premier qui convient est 24.'),
M('Nombre de diviseurs positifs de 360 :', ['24', '12', '18', '36'], '360 = 2³ × 3² × 5.'),
M('Les restes possibles d’un carré modulo 4 sont :', ['0 et 1', '0 et 2', '1 et 3', '0, 1, 2 et 3'], 'Tester n = 0, 1, 2, 3.'),
M('Si a ≡ 2 [7], alors a³ + 3a est congru modulo 7 à :', ['0', '1', '2', '5'], '8 + 6 = 14.'),
L('Reste de 2<sup>100</sup> dans la division par 9.', '7', '2⁶ ≡ 1 et 100 ≡ 4 [6], or 2⁴ ≡ 7.'),
M('n² − 1 est divisible par 8 :', ['pour tout n impair', 'pour tout n pair', 'pour tout n', 'seulement si n est multiple de 8'], '(n − 1)(n + 1) : deux pairs consécutifs.'),
M('Si 9 divise 4n, alors :', ['9 divise n', '36 divise n', '4 divise n', 'on ne peut rien dire'], 'Gauss : 9 et 4 sont premiers entre eux.'),
R('Démontrer que n(n + 1)(n + 2) est divisible par 6 pour tout entier naturel n.', 'Parmi trois entiers consécutifs, au moins un est pair et exactement un est multiple de 3. 2 et 3 étant premiers entre eux, 6 divise le produit.')]),
X('Étude de ln(x)/x', 'f est définie sur ]0 ; +∞[ par f(x) = ln(x)/x.', [
M('f′(x) vaut :', ['(1 − ln x)/x²', '1/x²', '(ln x − 1)/x²', '1/x'], 'Dérivée d’un quotient.'),
M('Le maximum de f vaut :', ['1/e', 'e', '1', 'f n’a pas de maximum'], 'Atteint en x = e.'),
M('La limite de f en +∞ est :', ['0', '1', '+∞', '−∞'], 'Croissances comparées.'),
M('La limite de f en 0 à droite est :', ['−∞', '0', '+∞', '1'], 'ln x → −∞ et 1/x → +∞.'),
L('Nombre de solutions de f(x) = 1/4.', '2', '0 &lt; 1/4 &lt; 1/e : une solution de chaque côté de e.'),
M('Comparer e<sup>π</sup> et π<sup>e</sup> :', ['e<sup>π</sup> &gt; π<sup>e</sup>', 'e<sup>π</sup> &lt; π<sup>e</sup>', 'ils sont égaux', 'on ne peut pas sans calculatrice'], 'f(e) &gt; f(π).'),
M('Le couple d’entiers a &lt; b tel que a<sup>b</sup> = b<sup>a</sup> est :', ['(2 ; 4)', '(2 ; 3)', '(3 ; 9)', 'il n’en existe aucun'], '2⁴ = 4² = 16.')]),
X('Dénombrement', 'On considère l’ensemble E = {1, 2, …, 8}.', [
M('Nombre de parties de E à 3 éléments :', ['56', '336', '24', '512'], 'C(8,3).'),
M('Parmi elles, nombre de parties contenant 1 :', ['21', '35', '28', '42'], 'C(7,2).'),
M('Nombre total de parties de E :', ['256', '64', '40320', '16'], '2⁸.'),
M('La somme des k × C(8,k) pour k de 0 à 8 vaut :', ['1024', '256', '2048', '512'], '8 × 2⁷.'),
L('Nombre d’entiers à 4 chiffres, tous différents.', '4536', '9 × 9 × 8 × 7.'),
L('Coefficient de x³ dans (2 + x)⁵.', '40', 'C(5,3) × 2².'),
R('Démontrer que C(n,p) = C(n−1,p−1) + C(n−1,p) pour 1 ≤ p ≤ n − 1.', 'On compte les parties à p éléments d’un ensemble à n éléments dont on distingue un élément a : celles qui contiennent a sont au nombre de C(n−1,p−1), les autres C(n−1,p). Les deux cas sont disjoints.')])
] }
};

let blanche = null;
try { blanche = JSON.parse(localStorage.getItem(CLE_BLANCHE)); } catch (_) {}
const sauverBlanche = () => { try { localStorage.setItem(CLE_BLANCHE, JSON.stringify(blanche)); } catch (_) {} };
const questionsDe = id => BLANCHES[id].exercices.flatMap(x => x.items);
const normaliser = s => String(s || '').replace(/\s/g, '').replace(/−/g, '-');

function boutonsBlanches() {
  return '<h3>Épreuves blanches, tout dans l’application</h3><p>1 h, 39 questions, correction automatique.</p>' +
    (blanche && !blanche.finie ? bouton(`<b>Reprendre : ${BLANCHES[blanche.id].titre}</b>`, 'ep-breprendre', 'principal') : '') +
    Object.entries(BLANCHES).map(([id, b]) => {
      const s = etat.scores[`blanche:${id}`];
      return bouton(`<b>${b.titre}</b>${s ? `<small> — ${fr(s.sur100)}/100</small>` : ''}`, `ep-bouvrir:${id}`, 'simple');
    }).join('');
}
function parcourir(rendu) {
  let n = { M: 0, L: 0, R: 0 }, i = 0;
  return BLANCHES[blanche.id].exercices.map((x, k) => `<h3>Exercice ${k + 1}. ${x.titre}</h3>${x.intro ? `<p class="resume">${x.intro}</p>` : ''}` +
    x.items.map(q => { const num = q.t + ++n[q.t]; return `<div class="question"><p><b>${num}.</b> ${q.q}</p>${rendu(q, i++)}</div>`; }).join('')).join('');
}
function ouvrirBlanche(id) {
  afficher(retour('Toutes les épreuves', 'onglet:annales') + `<h2>${BLANCHES[id].titre}</h2>
    <p>1 h, sans calculatrice. QCM : juste +1, faux −0,25. Réponses brutes et rédigées : 1 point, sans pénalité. Le chrono continue même si tu quittes l’application.</p>` +
    (blanche && !blanche.finie ? '<p class="explication">Commencer effacera la copie en cours.</p>' : '') +
    bouton('Commencer', `ep-bdebut:${id}`, 'principal'));
}
function commencerBlanche(id) {
  blanche = { id, fin: Date.now() + DUREE_BLANCHE, reponses: {}, notes: {}, ordre: questionsDe(id).map(q => (q.t === 'M' ? melanger([0, 1, 2, 3]) : null)), finie: false, etape: 'epreuve' };
  sauverBlanche();
  sujetBlanche();
}
function sujetBlanche() {
  afficher(retour('Toutes les épreuves', 'onglet:annales') + '<p class="chrono" id="temps"></p>' +
    parcourir((q, i) => q.t === 'M'
      ? blanche.ordre[i].map(j => `<button class="choix${blanche.reponses[i] === j ? ' coche' : ''}" data-action="ep-bm:${i}-${j}">${q.c[j]}</button>`).join('')
      : q.t === 'L' ? `<input data-b="${i}" placeholder="Ta réponse" autocomplete="off">` : '<p class="info">À rédiger sur papier.</p>') +
    bouton('J’ai terminé : corriger', 'ep-bterminer', 'principal'));
  vue.querySelectorAll('[data-b]').forEach(el => {
    el.value = blanche.reponses[el.dataset.b] || '';
    el.oninput = () => { blanche.reponses[el.dataset.b] = el.value; sauverBlanche(); };
  });
  clearInterval(minuteur);
  minuteur = setInterval(chronoBlanche, 500);
  chronoBlanche();
}
function chronoBlanche() {
  const reste = Math.round((blanche.fin - Date.now()) / 1000);
  if (reste <= 0) return corrigerBlanche();
  const el = document.getElementById('temps');
  if (el) el.textContent = `${Math.floor(reste / 60)}:${String(reste % 60).padStart(2, '0')}`;
}
function corrigerBlanche() {
  clearInterval(minuteur);
  blanche.etape = 'correction';
  sauverBlanche();
  afficher(retour('Toutes les épreuves', 'onglet:annales') + '<h2>Correction</h2><p>Note tes réponses rédigées, puis demande ton total en bas.</p>' +
    parcourir((q, i) => {
      const r = blanche.reponses[i];
      if (q.t === 'M') {
        const etatQ = r === undefined ? 'Sans réponse.' : r === 0 ? 'Juste.' : `Faux. Ta réponse : ${q.c[r]}.`;
        return `<p class="explication ${r === 0 ? 'ok' : r === undefined ? '' : 'ko'}">${etatQ} Bonne réponse : <b>${q.c[0]}</b>. ${q.e}</p>`;
      }
      if (q.t === 'L') {
        const juste = normaliser(r) === q.r;
        return `<p class="explication ${juste ? 'ok' : 'ko'}">${juste ? 'Juste.' : 'Faux ou sans réponse.'} Réponse : <b>${q.r}</b>. ${q.e}</p>`;
      }
      return `<p class="explication">${q.e}</p><div class="ligne">${[['0', 0], ['½', 0.5], ['1', 1]].map(([t, v]) =>
        `<button class="case${blanche.notes[i] === v ? ' coche' : ''}" data-action="ep-bnote:${i}_${v}">${t}</button>`).join('')}</div>`;
    }) + bouton('Voir mon total', 'ep-btotal', 'principal'));
}
function totalBlanche() {
  const qs = questionsDe(blanche.id), d = { M: 0, L: 0, R: 0 }, max = { M: 0, L: 0, R: 0 };
  if (qs.some((q, i) => q.t === 'R' && blanche.notes[i] === undefined)) return alert('Note d’abord toutes les questions rédigées (0, ½ ou 1).');
  qs.forEach((q, i) => {
    const r = blanche.reponses[i];
    max[q.t]++;
    if (q.t === 'M') d.M += r === undefined ? 0 : r === 0 ? 1 : -0.25;
    else if (q.t === 'L') d.L += normaliser(r) === q.r ? 1 : 0;
    else d.R += blanche.notes[i];
  });
  const points = d.M + d.L + d.R, sur100 = Math.round(Math.max(0, points) / qs.length * 1000) / 10;
  etat.scores[`blanche:${blanche.id}`] = { points, total: qs.length, sur100 };
  sauver();
  blanche.finie = true;
  sauverBlanche();
  afficher(`<h2>${BLANCHES[blanche.id].titre}</h2><p class="score">${fr(sur100)}/100</p>
    <p class="explication">QCM : ${fr(d.M)}/${max.M}<br>Réponses brutes : ${d.L}/${max.L}<br>Rédigées : ${fr(d.R)}/${max.R}<br><b>Total : ${fr(points)}/${qs.length}</b></p>` +
    bouton('Revoir la correction', 'ep-bcorrige') + bouton('Retour aux épreuves', 'onglet:annales', 'principal'));
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-action^="ep-b"]');
  if (!b) return;
  const [a, v] = b.dataset.action.split(':');
  if (a === 'ep-bouvrir') ouvrirBlanche(v);
  else if (a === 'ep-bdebut') commencerBlanche(v);
  else if (a === 'ep-breprendre') (blanche.etape === 'correction' ? corrigerBlanche() : sujetBlanche());
  else if (a === 'ep-bm') {
    if (Date.now() >= blanche.fin) return corrigerBlanche();
    const [i, j] = v.split('-').map(Number);
    if (blanche.reponses[i] === j) delete blanche.reponses[i]; else blanche.reponses[i] = j;
    sauverBlanche();
    b.parentElement.querySelectorAll('.choix').forEach(c => c.classList.toggle('coche', c === b && blanche.reponses[i] === j));
  }
  else if (a === 'ep-bterminer') { if (confirm('Terminer l’épreuve ? Tu ne pourras plus modifier tes réponses.')) corrigerBlanche(); }
  else if (a === 'ep-bnote') {
    const [i, x] = v.split('_').map(Number);
    blanche.notes[i] = x;
    sauverBlanche();
    b.parentElement.querySelectorAll('.case').forEach(c => c.classList.toggle('coche', c === b));
  }
  else if (a === 'ep-btotal') totalBlanche();
  else if (a === 'ep-bcorrige') corrigerBlanche();
});
