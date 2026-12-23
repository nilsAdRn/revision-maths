// Épreuves générées à la demande, sur trois niveaux. Dans chaque question : d = difficulté (1 à 3).
// Pour un QCM, la première réponse est la bonne.
const NIVEAUX = {
  1: { nom: 'Niveau 1 · Bases', duree: 30, exercices: 5, d: [1], detail: 'Applications directes du cours.' },
  2: { nom: 'Niveau 2 · Intermédiaire', duree: 60, exercices: 6, d: [1, 2], detail: 'Questions enchaînées.' },
  3: { nom: 'Niveau 3 · Concours', duree: 90, exercices: 8, d: [2, 3], detail: 'Pièges et paramètres.' }
};

const GABARITS = (() => {
  const Qm = (d, q, bon, mauvais, e) => {
    const c = [...new Set([bon, ...mauvais].map(String))].slice(0, 5);
    if (c.length < 4) throw new Error('choix');
    return { d, t: 'M', q, c, e };
  };
  const Ql = (d, q, r, e) => ({ d, t: 'L', q, r: [].concat(r).map(x => normaliser(String(x))), e });
  const Qr = (d, q, e) => ({ d, t: 'R', q, e });
  const Fr = (a, b) => frac(a, b);
  const pt = (x, y) => `(${x} ; ${y})`;
  const ent = x => nb(x);
  const parmi = l => l[alea(0, l.length - 1)];
  const exp = x => (x === 0 ? '1' : x === 1 ? 'e' : `e<sup>${nb(x)}</sup>`);
  // Droite a x + b y + c = 0, coefficients réduits.
  const droite = (a, b, c) => {
    const g = pgcd(pgcd(a, b), c) * (a < 0 || (a === 0 && b < 0) ? -1 : 1);
    a /= g; b /= g; c /= g;
    const x = a ? `${coef(a)}x` : '';
    const y = b ? (x ? ` ${terme(b)}y` : `${coef(b)}y`) : '';
    return `${x}${y}${c ? ` ${signe(c)}` : ''} = 0`;
  };

  return {
    geometrie() {
      const P = () => [alea(-6, 6), alea(-6, 6)];
      const A = P(), B = P(), C = P();
      const det = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]);
      if (Math.abs(det) < 8) throw new Error('plat');
      const d2 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
      const ab = d2(A, B), ps = (B[0] - A[0]) * (C[0] - A[0]) + (B[1] - A[1]) * (C[1] - A[1]);
      const D = 2 * det;
      const n2 = p => p[0] ** 2 + p[1] ** 2;
      const ox = n2(A) * (B[1] - C[1]) + n2(B) * (C[1] - A[1]) + n2(C) * (A[1] - B[1]);
      const oy = n2(A) * (C[0] - B[0]) + n2(B) * (A[0] - C[0]) + n2(C) * (B[0] - A[0]);
      const sx = A[0] + B[0] + C[0], sy = A[1] + B[1] + C[1];
      const hx = sx * D - 2 * ox, hy = sy * D - 2 * oy;
      const O = pt(Fr(ox, D), Fr(oy, D)), H = pt(Fr(hx, D), Fr(hy, D));
      const ux = 2 * C[0] - A[0] - B[0], uy = 2 * C[1] - A[1] - B[1];
      const med = droite(uy, -ux, ux * C[1] - uy * C[0]);
      const r2n = (ox - A[0] * D) ** 2 + (oy - A[1] * D) ** 2;
      const I = pt(Fr(A[0] + B[0], 2), Fr(A[1] + B[1], 2));
      const angles = [ps, (A[0] - B[0]) * (C[0] - B[0]) + (A[1] - B[1]) * (C[1] - B[1]), (A[0] - C[0]) * (B[0] - C[0]) + (A[1] - C[1]) * (B[1] - C[1])];
      const nature = angles.includes(0) ? 'rectangle' : angles.some(x => x < 0) ? 'obtusangle' : 'acutangle (trois angles aigus)';
      return { titre: 'Géométrie plane', p: { A, B, C }, intro: `Repère orthonormé : A${pt(ent(A[0]), ent(A[1]))}, B${pt(ent(B[0]), ent(B[1]))}, C${pt(ent(C[0]), ent(C[1]))}.`, items: [
        Ql(1, 'Calculer AB².', ab, `(${nb(B[0])} − ${par(A[0])})² + (${nb(B[1])} − ${par(A[1])})² = ${ab}.`),
        Qm(1, 'Le milieu de [AB] est :', I, [pt(Fr(B[0] - A[0], 2), Fr(B[1] - A[1], 2)), pt(ent(A[0] + B[0]), ent(A[1] + B[1])), pt(Fr(A[0] + C[0], 2), Fr(A[1] + C[1], 2)), pt(Fr(A[1] + B[1], 2), Fr(A[0] + B[0], 2)), pt(Fr(A[0] + B[0] + 2, 2), Fr(A[1] + B[1], 2))], 'On fait la moyenne des coordonnées.'),
        Qm(1, 'L’aire du triangle ABC vaut :', Fr(Math.abs(det), 2), [ent(Math.abs(det)), Fr(Math.abs(det), 4), Fr(Math.abs(det) + 2, 2), Fr(Math.abs(det) + 4, 2), Fr(Math.abs(det) * 3, 4)], `Aire = |xy′ − yx′|/2 avec les vecteurs AB et AC : ${Math.abs(det)}/2.`),
        Qr(1, 'Déterminer une équation de la médiane issue de C, en justifiant.', `Elle passe par C et par le milieu I${I} de [AB]. Un vecteur directeur est 2IC(${ux} ; ${uy}), d’où l’équation ${med}.`),
        Qm(2, 'Le point D tel que ABCD soit un parallélogramme est :', pt(ent(A[0] + C[0] - B[0]), ent(A[1] + C[1] - B[1])), [pt(ent(B[0] + C[0] - A[0]), ent(B[1] + C[1] - A[1])), pt(ent(A[0] + B[0] - C[0]), ent(A[1] + B[1] - C[1])), pt(ent(A[0] - C[0] + B[0] + 1), ent(A[1] + C[1] - B[1])), pt(ent(A[0] + C[0] + B[0]), ent(A[1] + C[1] + B[1])), pt(ent(A[0] + C[0] - B[0]), ent(A[1] + C[1] - B[1] + 2))], 'ABCD est un parallélogramme quand AB = DC, soit D = A + C − B.'),
        Ql(2, 'Calculer le produit scalaire AB · AC.', ps, `On multiplie les coordonnées de AB et de AC puis on ajoute : ${ps}.`),
        Qm(2, 'Le carré de la distance de C à la droite (AB) vaut :', Fr(det * det, ab), [Fr(Math.abs(det), ab), Fr(det * det, 4 * ab), Fr(det * det, d2(A, C)), Fr(det * det + ab, ab), Fr(2 * det * det, ab)], `Distance = |det(AB, AC)|/AB, soit au carré ${det * det}/${ab}.`),
        Qm(2, 'Le triangle ABC est :', nature, ['rectangle', 'obtusangle', 'acutangle (trois angles aigus)', 'équilatéral', 'plat'], `On regarde le signe des produits scalaires en chaque sommet : ${angles.join(' ; ')}.`),
        Qm(3, 'Le centre O du cercle circonscrit est :', O, [H, pt(Fr(sx, 3), Fr(sy, 3)), pt(Fr(oy, D), Fr(ox, D)), pt(Fr(-ox, D), Fr(oy, D)), pt(Fr(ox + D, D), Fr(oy, D))], `O est à égale distance des trois sommets : on résout les équations de deux médiatrices. On trouve ${O}.`),
        Ql(3, 'Carré du rayon du cercle circonscrit (fraction ou entier).', Fr(r2n, D * D), `R² = OA² = ${Fr(r2n, D * D)}.`),
        Qm(3, 'L’orthocentre H du triangle est :', H, [O, pt(Fr(sx, 3), Fr(sy, 3)), pt(Fr(hy, D), Fr(hx, D)), pt(Fr(hx + D, D), Fr(hy, D)), pt(Fr(-hx, D), Fr(hy, D))], `On résout les équations de deux hauteurs. Contrôle : OH = OA + OB + OC (vecteurs). On trouve ${H}.`),
        Qr(3, 'G est le centre de gravité et O le centre du cercle circonscrit. Démontrer que l’orthocentre H vérifie OH = 3 OG (vecteurs) et en déduire une propriété de O, G, H.', 'Soit K défini par OK = OA + OB + OC. Alors AK = OB + OC = 2 OA′ (A′ milieu de [BC]), perpendiculaire à (BC) : K est sur la hauteur issue de A, et de même pour B, donc K = H. Comme OA + OB + OC = 3 OG, on a OH = 3 OG : O, G, H sont alignés.')
      ] };
    },
    exponentielle() {
      const a = parmi([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7]);
      const e = Math.exp(a - 1), j = alea(1, 9), nsol = j < e ? 2 : 0;
      const tang = a * a - 4 * a > 0 ? 2 : a * a - 4 * a < 0 ? 0 : 1;
      const m = `x ${signe(-a)}`;
      return { titre: 'Une fonction avec exponentielle', p: { a, j }, intro: `f(x) = (${m})e<sup>x</sup> sur ℝ.`, items: [
        Qm(1, 'f′(x) vaut :', `(x ${terme(1 - a).replace('+ 0', '')})e<sup>x</sup>`.replace(' )', ')'), ['e<sup>x</sup>', `(x ${signe(-a - 1)})e<sup>x</sup>`, `(x ${signe(-a)})e<sup>x</sup>`, `(1 ${signe(-a)})e<sup>x</sup>`], `(uv)′ : e<sup>x</sup> + (${m})e<sup>x</sup>.`),
        Ql(1, 'Calculer f(0).', -a, `f(0) = ${nb(-a)} × 1.`),
        Qm(1, 'f atteint son minimum en x égal à :', ent(a - 1), [ent(a), ent(a + 1), ent(a - 2), ent(-a), ent(1 - a)].filter(x => x !== ent(a - 1)), `f′ change de signe (− puis +) en ${nb(a - 1)}.`),
        Qm(2, 'La valeur de ce minimum est :', `−${exp(a - 1)}`, [`−${exp(a)}`, exp(a - 1), `−${exp(a - 2)}`, `${nb(-a)}`, `−${exp(1 - a)}`], `f(${nb(a - 1)}) = −e<sup>${nb(a - 1)}</sup>.`),
        Qm(2, `Nombre de solutions de f(x) = ${nb(-j)} :`, String(nsol), ['0', '1', '2', '3', '4'], `Le minimum vaut −e<sup>${nb(a - 1)}</sup> ≈ ${nb(-Math.round(e * 100) / 100)}, et f tend vers 0 en −∞ (par valeurs négatives) puis vers +∞. ${nsol ? 'Le niveau est au-dessus du minimum : deux solutions.' : 'Le niveau est sous le minimum : aucune solution.'}`),
        Ql(2, 'Abscisse du point d’inflexion de la courbe.', a - 2, `f″(x) = (x ${signe(2 - a)})e<sup>x</sup> change de signe en ${nb(a - 2)}.`),
        Qr(2, 'Étudier les variations et les limites de f, puis dresser son tableau de variations en justifiant.', `f′(x) = (x ${signe(1 - a)})e<sup>x</sup> : f décroît sur ]−∞ ; ${nb(a - 1)}] puis croît. Limite 0 en −∞ (croissances comparées), +∞ en +∞. Minimum −e<sup>${nb(a - 1)}</sup>.`),
        Qm(3, 'Nombre de tangentes à la courbe qui passent par l’origine :', String(tang), ['0', '1', '2', '3', '4'], `La tangente en t passe par O quand f(t) = t f′(t), soit t² ${terme(-a)}t ${signe(a)} = 0, de discriminant ${a * a - 4 * a}.`),
        Qm(3, `La tangente au point d’abscisse ${nb(a)} coupe l’axe des ordonnées au point d’ordonnée :`, `${nb(-a)} ${exp(a)}`, [`${nb(a)} ${exp(a)}`, `−${exp(a)}`, `${nb(-a)} ${exp(a - 1)}`, `${nb(1 - a)} ${exp(a)}`, '0'], `f(${nb(a)}) = 0 et f′(${nb(a)}) = e<sup>${nb(a)}</sup> : y = e<sup>${nb(a)}</sup>(x ${signe(-a)}).`)
      ] };
    },
    logarithme() {
      const k = alea(2, 12), c = alea(-3, 3), max = Math.log(k) - 1, n = c < max ? 2 : 0;
      return { titre: 'Logarithme', p: { k, c }, intro: `h(x) = ln x − x/${k} sur ]0 ; +∞[.`, items: [
        Qm(1, 'h′(x) vaut :', `(${k} − x)/(${k}x)`, [`(x − ${k})/(${k}x)`, `1/x − ${k}`, `(1 − x)/(${k}x)`, `1/x + 1/${k}`, `ln x − 1/${k}`], `h′(x) = 1/x − 1/${k}.`),
        Ql(1, 'En quelle valeur de x la fonction h est-elle maximale ?', k, `h′ est positive avant ${k} et négative après.`),
        Qm(1, `h(1) vaut :`, Fr(-1, k), [Fr(1, k), '0', Fr(k - 1, k), '1', ent(-k)], `ln 1 = 0.`),
        Qm(2, 'Le maximum de h vaut :', `ln ${k} − 1`, [`ln ${k} + 1`, `1 − ln ${k}`, `ln ${k} − ${k}`, `${k} − 1`, `ln ${k}`], `h(${k}) = ln ${k} − ${k}/${k}.`),
        Qm(2, `Nombre de solutions de ln x = x/${k} ${signe(c)} :`, String(n), ['0', '1', '2', '3', '4'], `On compare ${nb(c)} au maximum ln ${k} − 1 ≈ ${nb(Math.round(max * 100) / 100)} ; h tend vers −∞ aux deux bornes.`),
        Qr(2, `Justifier le nombre de solutions de l’équation ln x = x/${k} ${signe(c)}.`, `h est continue, croissante sur ]0 ; ${k}] puis décroissante, de limites −∞. Son maximum ln ${k} − 1 est ${c < max ? 'supérieur' : 'inférieur'} à ${nb(c)} : ${n ? 'le théorème des valeurs intermédiaires donne une solution de chaque côté' : 'il n’y a aucune solution'}.`),
        Qm(3, `Pour quel réel m la droite y = mx ${signe(c)} est-elle tangente à la courbe de ln ?`, exp(-c - 1), [exp(c + 1), exp(c - 1), exp(-c), exp(1 - c), exp(-c - 2)], `Au point t : m = 1/t et ln t = mt ${signe(c)} = 1 ${signe(c)}, donc t = e<sup>${nb(c + 1)}</sup>.`),
        Ql(3, `Plus grand entier p tel que l’équation ln x = x/${k} + p ait au moins une solution.`, Math.floor(max), `Il faut p ≤ ln ${k} − 1 ≈ ${nb(Math.round(max * 100) / 100)}.`)
      ] };
    },
    suites() {
      const q = parmi([2, 3, -2]), l = nonNul(-5, 5), v0 = nonNul(-4, 4), b = l * (1 - q), u0 = l + v0, n = alea(4, 6);
      const somme = v0 * (q ** (n + 1) - 1) / (q - 1) + (n + 1) * l;
      const un = l + v0 * q ** n;
      const c = nonNul(-4, 4), t = alea(2, 4);
      let k = 0; while (t ** (2 ** k) <= 1000) k++;
      return { titre: 'Deux suites', p: { q, b, u0, n, c, t, l }, intro: `u<sub>0</sub> = ${nb(u0)} et u<sub>n+1</sub> = ${coef(q)}u<sub>n</sub> ${signe(b)}. Par ailleurs w<sub>0</sub> = a et w<sub>n+1</sub> = (w<sub>n</sub> ${signe(-c)})² ${signe(c)}.`, items: [
        Ql(1, 'Calculer u<sub>2</sub>.', q * (q * u0 + b) + b, `u<sub>1</sub> = ${nb(q * u0 + b)}, puis u<sub>2</sub> = ${nb(q * (q * u0 + b) + b)}.`),
        Qm(1, 'La solution de x = ' + `${coef(q)}x ${signe(b)}` + ' est :', ent(l), [ent(-l), ent(b), ent(l + 1), ent(u0), ent(l - 1)], `x(1 − ${par(q)}) = ${nb(b)}.`),
        Qm(1, `La suite v<sub>n</sub> = u<sub>n</sub> ${signe(-l)} est :`, `géométrique de raison ${nb(q)}`, [`arithmétique de raison ${nb(b)}`, `géométrique de raison ${nb(-q)}`, `arithmétique de raison ${nb(q)}`, `géométrique de raison ${nb(b)}`], `v<sub>n+1</sub> = ${nb(q)} v<sub>n</sub>.`),
        Qm(2, 'u<sub>n</sub> vaut :', `${nb(l)} ${signe(v0)} × (${nb(q)})<sup>n</sup>`, [`${nb(l)} ${signe(u0)} × (${nb(q)})<sup>n</sup>`, `${nb(-l)} ${signe(v0)} × (${nb(q)})<sup>n</sup>`, `${nb(u0)} ${signe(b)} × n`, `${nb(l)} ${signe(v0)} × (${nb(-q)})<sup>n</sup>`, `${nb(v0)} × (${nb(q)})<sup>n</sup>`], `v<sub>0</sub> = ${nb(v0)} et v<sub>n</sub> = v<sub>0</sub> × (${nb(q)})<sup>n</sup>.`),
        Ql(2, `Calculer u<sub>0</sub> + u<sub>1</sub> + … + u<sub>${n}</sub>.`, somme, `Somme géométrique des v<sub>k</sub> puis on ajoute ${n + 1} fois ${nb(l)} : ${nb(somme)}.`),
        Qr(2, 'Démontrer par récurrence la formule donnant u<sub>n</sub>.', `Vrai au rang 0 : ${nb(l)} ${signe(v0)} = ${nb(u0)}. Si u<sub>n</sub> = ${nb(l)} ${signe(v0)} × (${nb(q)})<sup>n</sup>, alors u<sub>n+1</sub> = ${coef(q)}u<sub>n</sub> ${signe(b)} = ${nb(l)} ${signe(v0)} × (${nb(q)})<sup>n+1</sup> (exemple : u<sub>${n}</sub> = ${nb(un)}).`),
        Qm(3, '(w<sub>n</sub>) converge exactement pour a appartenant à :', `[${nb(c - 1)} ; ${nb(c + 1)}]`, [`]${nb(c - 1)} ; ${nb(c + 1)}[`, '[−1 ; 1]', `[${nb(c)} ; ${nb(c + 1)}]`, `]−∞ ; ${nb(c + 1)}]`, `[${nb(-c - 1)} ; ${nb(-c + 1)}]`], `Avec z<sub>n</sub> = w<sub>n</sub> ${signe(-c)}, on a z<sub>n+1</sub> = z<sub>n</sub>² : il faut |z<sub>0</sub>| ≤ 1.`),
        Ql(3, `Pour a = ${nb(c + t)}, plus petit n tel que w<sub>n</sub> ${signe(-c)} > 1000.`, k, `w<sub>n</sub> ${signe(-c)} = ${t}<sup>2ⁿ</sup>.`),
        Qr(3, 'Exprimer w<sub>n</sub> en fonction de a et n, le démontrer, puis étudier la limite selon a.', `w<sub>n</sub> = ${nb(c)} + (a ${signe(-c)})<sup>2ⁿ</sup> (récurrence : on élève au carré). Si |a ${signe(-c)}| < 1 la limite est ${nb(c)} ; si |a ${signe(-c)}| = 1 elle vaut ${nb(c + 1)} ; sinon +∞.`)
      ] };
    },
    trigonometrie() {
      const n = alea(2, 12), [x, y, z] = parmi([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]]);
      const s = parmi([1, -1]), m = alea(1, 6);
      const v = parmi(['1/2', '−1/2', '√2/2', '−√2/2', '√3/2', '1/3']);
      return { titre: 'Trigonométrie', p: { n, x, y, z, s, m }, intro: `t est un réel de ]0 ; π[ tel que cos t = ${nb(s * x)}/${z}. On pose k = ${m}.`, items: [
        Qm(1, 'sin t vaut :', Fr(y, z), [Fr(-y, z), Fr(x, z), Fr(z - x, z), Fr(y, x), Fr(y * y, z * z)], `sin² t = 1 − (${x}/${z})² et sin t > 0 sur ]0 ; π[.`),
        Ql(1, `Nombre de solutions dans [0 ; 2π[ de sin(${n}x) = 0.`, 2 * n, `x = jπ/${n} pour j de 0 à ${2 * n - 1}.`),
        Qm(1, 'cos(t + π) vaut :', Fr(-s * x, z), [Fr(s * x, z), Fr(y, z), Fr(-y, z), Fr(z - x, z)], 'cos(t + π) = −cos t.'),
        Qm(2, 'cos 2t vaut :', Fr(2 * x * x - z * z, z * z), [Fr(2 * s * x, z), Fr(z * z - 2 * x * x, z * z), Fr(x * x, z * z), Fr(2 * x * y, z * z), Fr(2 * x * x + z * z, z * z)], 'cos 2t = 2cos² t − 1.'),
        Ql(2, `Nombre de solutions dans [0 ; 2π[ de cos(${n}x) = ${v}.`, 2 * n, `Sur un intervalle de longueur 2π, ${n}x parcourt ${n} périodes, avec deux solutions chacune.`),
        Qr(2, `Résoudre dans [0 ; 2π[ l’équation sin(${n}x) = sin x.`, `${n}x = x + 2jπ ou ${n}x = π − x + 2jπ, soit x = 2jπ/${n - 1} ou x = (2j + 1)π/${n + 1}, en gardant les valeurs de [0 ; 2π[ et en ne comptant qu’une fois les valeurs communes.`),
        Qm(3, 'sin 2t vaut :', Fr(2 * s * x * y, z * z), [Fr(-2 * s * x * y, z * z), Fr(2 * y, z), Fr(x * y, z * z), Fr(x * x - y * y, z * z)], 'sin 2t = 2 sin t cos t.'),
        Qm(3, `Le maximum sur ℝ de ${x * m} cos u + ${y * m} sin u vaut :`, String(z * m), [String((x + y) * m), String(y * m), String(z * z * m), String(z * m * 2)], `C’est √(${x * m}² + ${y * m}²).`)
      ] };
    },
    complexes() {
      const a = nonNul(-5, 5), b = nonNul(-5, 5), c = nonNul(-5, 5), d = nonNul(-5, 5), r = alea(2, 7), N = alea(50, 3000), h = alea(2, 6);
      const z = (x, y) => (y === 0 ? nb(x) : `${x ? nb(x) + ' ' + signe(y).replace(/ 1$/, ' ') : (y < 0 ? '−' : '') + (Math.abs(y) === 1 ? '' : Math.abs(y))}${x && Math.abs(y) === 1 ? '' : ''}i`);
      const den = c * c + d * d;
      const pui = [[1, 0], [0, 1], [-1, 0], [0, -1]][h % 4], val = 2 ** h;
      return { titre: 'Nombres complexes', p: { a, b, c, d, r, N, h }, intro: `u = ${z(a, b)} et v = ${z(c, d)}.`, items: [
        Qm(1, 'uv vaut :', z(a * c - b * d, a * d + b * c), [z(a * c + b * d, a * d + b * c), z(a * c - b * d, a * d - b * c), z(a * c, b * d), z(a * c + b * d, a * d - b * c), z(a * d + b * c, a * c - b * d)], 'On développe avec i² = −1.'),
        Ql(1, 'Calculer |u|².', a * a + b * b, `${par(a)}² + ${par(b)}².`),
        Qm(1, 'Le conjugué de u + v est :', z(a + c, -b - d), [z(a + c, b + d), z(-a - c, b + d), z(a - c, -b + d), z(-a - c, -b - d)], 'On change le signe de la partie imaginaire.'),
        Qm(2, 'La partie réelle de u/v vaut :', Fr(a * c + b * d, den), [Fr(a * c - b * d, den), Fr(a, c), Fr(b * c - a * d, den), Fr(a * c + b * d, a * a + b * b), Fr(a * c + b * d + 1, den)], `On multiplie par le conjugué de v : le dénominateur vaut ${den}.`),
        Qm(2, `L’ensemble des points d’affixe z tels que |z − u| = ${r} est le cercle :`, `de centre (${nb(a)} ; ${nb(b)}) et de rayon ${r}`, [`de centre (${nb(-a)} ; ${nb(-b)}) et de rayon ${r}`, `de centre (${nb(a)} ; ${nb(b)}) et de rayon ${r * r}`, `de centre (${nb(b)} ; ${nb(a)}) et de rayon ${r}`, `de centre (${nb(a)} ; ${nb(-b)}) et de rayon ${r}`], '|z − u| est la distance entre les points d’affixes z et u.'),
        Qr(2, 'Déterminer l’ensemble des points d’affixe z tels que |z − u| = |z − v|, en justifiant.', a === c && b === d ? 'u = v : tout le plan.' : `C’est la médiatrice des points d’affixes u et v. Avec z = x + iy, les termes en x² et y² se compensent : ${droite(2 * (c - a), 2 * (d - b), a * a + b * b - c * c - d * d)}.`),
        Ql(3, `Nombre de solutions de z<sup>${N}</sup> = 1 dont la partie réelle est strictement positive.`, 2 * Math.floor((N - 1) / 4) + 1, `z = e<sup>2iπj/${N}</sup> avec |j| < ${N}/4.`),
        Qm(3, `(1 + i)<sup>${2 * h}</sup> vaut :`, z(val * pui[0], val * pui[1]), [z(-val * pui[0], -val * pui[1]), z(val * pui[1], val * pui[0]), z(2 * val * pui[0], 2 * val * pui[1]), z(val * val * pui[0], val * val * pui[1]), z(-val * pui[1], -val * pui[0])], `(1 + i)² = 2i, donc on calcule (2i)<sup>${h}</sup>.`),
        Qm(3, `Les solutions de z² − (${z(a + c, b + d)})z + (${z(a * c - b * d, a * d + b * c)}) = 0 sont :`, `u et v`, [`−u et −v`, `u et le conjugué de v`, `le conjugué de u et v`, `u + v et uv`], 'La somme des racines vaut u + v et leur produit uv.')
      ] };
    },
    arithmetique() {
      const m = parmi([7, 11, 13]), base = alea(2, m - 2), e = alea(100, 3000), inv = alea(2, 30), mod = parmi([31, 37, 41, 43, 47, 53]);
      let x = 1; while ((inv * x) % mod !== 1) x++;
      const i = alea(2, 6), j = alea(1, 5), A = alea(30, 90) * 6, B = alea(5, 29) * 6;
      const [p, q] = parmi([[3, 5], [3, 7], [4, 7], [5, 7], [4, 9], [5, 8]]), tot = alea(80, 200);
      let couples = 0; for (let y = 0; q * y <= tot; y++) if ((tot - q * y) % p === 0) couples++;
      const k = alea(3, 9), s = alea(2, 9), reste = puissanceMod(base, e, m);
      return { titre: 'Arithmétique', p: { m, base, e, inv, mod, A, B, p, q, tot, i, j, k, s }, intro: `On note A = ${A}, B = ${B} et N = 2<sup>${i}</sup> × 3<sup>${j}</sup>.`, items: [
        Qm(1, 'Le PGCD de A et B vaut :', String(pgcd(A, B)), [String(pgcd(A, B) * 2), String(pgcd(A, B) / 2), '6', '12', String(pgcd(A, B) * 3), '18'], 'Algorithme d’Euclide.'),
        Ql(1, 'Nombre de diviseurs positifs de N.', (i + 1) * (j + 1), `(${i} + 1)(${j} + 1).`),
        Qm(1, `Le reste de A dans la division par ${m} est :`, String(A % m), [0, 1, 2, 3, 4, 5, 6].map(d => String((A % m + d + 1) % m)), `${A} = ${m} × ${Math.floor(A / m)} + ${A % m}.`),
        Qm(2, `Le reste de ${base}<sup>${e}</sup> dans la division par ${m} est :`, String(reste), [1, 2, 3, 4, 5].map(d => String((reste + d) % m)), `${m} est premier : ${base}<sup>${m - 1}</sup> ≡ 1, et ${e} ≡ ${e % (m - 1)} [${m - 1}].`),
        Ql(2, `Inverse de ${inv} modulo ${mod} (entre 0 et ${mod - 1}).`, x, `${inv} × ${x} = ${inv * x} = ${Math.floor(inv * x / mod)} × ${mod} + 1.`),
        Qr(2, `Démontrer que, pour tout entier naturel n, ${k} divise ${s + k}<sup>n</sup> − ${s}<sup>n</sup>.`, `${s + k} ≡ ${s} [${k}], donc ${s + k}<sup>n</sup> ≡ ${s}<sup>n</sup> [${k}] (les congruences sont compatibles avec les puissances).`),
        Ql(3, `Nombre de couples d’entiers naturels (x ; y) tels que ${p}x + ${q}y = ${tot}.`, couples, `On cherche les y de 0 à ${Math.floor(tot / q)} tels que ${tot} − ${q}y soit multiple de ${p}.`),
        Qm(3, `Nombre de diviseurs de N qui sont des carrés :`, String((Math.floor(i / 2) + 1) * (Math.floor(j / 2) + 1)), [String((i + 1) * (j + 1)), String((Math.floor(i / 2) + 1) * (Math.floor(j / 2) + 1) + 1), String(Math.ceil(i / 2) * Math.ceil(j / 2) + 2), String(i + j), String(i * j + 3), String((i + 1) * (j + 1) - 1)], 'Les deux exposants doivent être pairs.')
      ] };
    },
    probabilites() {
      const r = alea(3, 9), b = alea(2, 8), n = r + b, k = alea(2, 6), lg = alea(4, 7), al = alea(3, 5);
      return { titre: 'Urne et mots', p: { r, b, k, lg, al }, intro: `Une urne contient ${r} boules rouges et ${b} boules bleues.`, items: [
        Ql(1, 'Nombre de façons de prendre 2 boules en même temps.', n * (n - 1) / 2, `C(${n},2).`),
        Qm(1, 'Deux tirages sans remise : probabilité d’obtenir deux rouges.', Fr(r * (r - 1), n * (n - 1)), [Fr(r * r, n * n), Fr(r, n), Fr(2 * r, n), Fr(r - 1, n - 1), Fr(r * (r - 1), n * n)], `${r}/${n} × ${r - 1}/${n - 1}.`),
        Qm(1, 'Deux tirages avec remise : probabilité d’une rouge puis une bleue.', Fr(r * b, n * n), [Fr(2 * r * b, n * n), Fr(r * b, n * (n - 1)), Fr(r, n), Fr(r + b, n * n), Fr(r * r, n * n)], `${r}/${n} × ${b}/${n}.`),
        Qm(2, 'Trois tirages avec remise : probabilité d’au moins une rouge.', Fr(n ** 3 - b ** 3, n ** 3), [Fr(r ** 3, n ** 3), Fr(3 * r, n), Fr(b ** 3, n ** 3), Fr(n ** 3 - r ** 3, n ** 3), Fr(3 * r * b * b, n ** 3)], `Événement contraire : trois bleues, (${b}/${n})³.`),
        Qm(2, 'Deux tirages sans remise : probabilité de deux boules de même couleur.', Fr(r * (r - 1) + b * (b - 1), n * (n - 1)), [Fr(r * r + b * b, n * n), Fr(2 * r * b, n * (n - 1)), Fr(r * (r - 1), n * (n - 1)), Fr(1, 2), Fr(r * (r - 1) + b * (b - 1), n * n)], 'On ajoute les cas « deux rouges » et « deux bleues ».'),
        Ql(2, `En ${k} tirages avec remise, espérance du nombre de rouges (fraction ou entier).`, Fr(k * r, n), `Loi binomiale : ${k} × ${r}/${n}.`),
        Qr(2, 'Deux tirages sans remise. Démontrer que la probabilité que la seconde boule soit rouge est la même que pour la première.', `P(R₂) = P(R₁)P(R₂ sachant R₁) + P(B₁)P(R₂ sachant B₁) = ${r}/${n} × ${r - 1}/${n - 1} + ${b}/${n} × ${r}/${n - 1} = ${r}/${n}.`),
        Qm(3, 'Deux tirages sans remise. Sachant que la seconde est rouge, la probabilité que la première ait été rouge est :', Fr(r - 1, n - 1), [Fr(r, n), Fr(r * (r - 1), n * (n - 1)), Fr(b, n - 1), Fr(r, n - 1), Fr(r - 1, n)], 'P(R₁ et R₂)/P(R₂), avec P(R₂) = P(R₁).'),
        Ql(3, `Nombre de mots de ${lg} lettres sur un alphabet de ${al} lettres contenant exactement deux fois la lettre a.`, lg * (lg - 1) / 2 * (al - 1) ** (lg - 2), `C(${lg},2) × ${al - 1}<sup>${lg - 2}</sup>.`),
        Qm(3, `Nombre de mots de ${lg} lettres sur ${al} lettres sans deux lettres voisines identiques :`, String(al * (al - 1) ** (lg - 1)), [String(al ** lg), String((al - 1) ** lg), String(al * (al - 1) ** lg), String(al ** (lg - 1)), String(al * (al - 2) ** (lg - 1))], `${al} choix, puis ${al - 1} à chaque fois.`)
      ] };
    },
    limites() {
      const a = nonNul(-9, 9), b = nonNul(-9, 9), c = alea(2, 9), d = alea(2, 9), p = nonNul(-9, 9), j = alea(2, 9), m = parmi([1, 2, 3, 4, 5, 6, 7].filter(x => x !== j));
      return { titre: 'Limites', p: { a, b, c, d, p, j, m }, intro: '', items: [
        Qm(1, `En +∞, (${coef(a)}x² ${terme(b)}x + 1)/(${c}x² + ${d}) tend vers :`, Fr(a, c), [Fr(b, c), '0', '+∞', Fr(a, d), Fr(1, d)], 'On garde les termes de plus haut degré.'),
        Ql(1, `Limite en ${nb(p)} de (x² − ${p * p})/(x ${signe(-p)}).`, 2 * p, `On factorise : x ${signe(p)}.`),
        Qm(1, `En +∞, e<sup>x</sup> − ${c}x tend vers :`, '+∞', ['−∞', '0', ent(-c), '1'], 'Croissances comparées.'),
        Qm(2, `En +∞, √(x² ${terme(a)}x) − x tend vers :`, Fr(a, 2), ['0', ent(a), '+∞', Fr(-a, 2), Fr(a, 4)], 'Quantité conjuguée.'),
        Ql(2, `Limite en 0 de (e<sup>${coef(a)}x</sup> − 1)/(${d}x) (fraction ou entier).`, Fr(a, d), '(e<sup>X</sup> − 1)/X tend vers 1.'),
        Qm(2, `En +∞, x (ln(x + ${d}) − ln x) tend vers :`, String(d), ['0', '1', `ln ${d}`, '+∞', String(d * d)], `x ln(1 + ${d}/x) → ${d}.`),
        Qr(2, `Démontrer que √(x² + ${c}x) − x tend vers ${Fr(c, 2)} en +∞.`, `On multiplie par la quantité conjuguée : ${c}x/(√(x² + ${c}x) + x) = ${c}/(√(1 + ${c}/x) + 1), qui tend vers ${c}/2.`),
        Qm(3, `En +∞, (1 ${a < 0 ? '−' : '+'} ${Math.abs(a)}/x)<sup>${d}x</sup> tend vers :`, exp(a * d), ['1', exp(a), exp(d), exp(-a * d), exp(a + d)], `${d}x ln(1 ${a < 0 ? '−' : '+'} ${Math.abs(a)}/x) → ${nb(a * d)}.`),
        Qm(3, `En +∞, ${j}x + ${m}x sin x :`, j > m ? 'tend vers +∞' : 'n’a aucune limite, finie ou non', ['tend vers +∞', 'n’a aucune limite, finie ou non', 'tend vers 0', `tend vers ${j}`, 'tend vers −∞'], j > m ? `L’expression est au moins égale à ${j - m}x.` : `Selon que sin x = 1 ou −1, elle vaut ${j + m}x ou ${nb(j - m)}x : deux comportements différents.`)
      ] };
    },
    logique() {
      const i = alea(2, 15), A = i + alea(3, 30), B = i + alea(3, 30), n = alea(5, 14), N = alea(100, 900);
      const [p, q] = parmi([[2, 3], [3, 5], [4, 7], [5, 6], [3, 7], [4, 9]]), pr = parmi([2, 3, 5, 7, 11, 13, 17, 19, 23]), s = alea(2, 30), h = alea(2, 30);
      const union = Math.floor(N / p) + Math.floor(N / q) - Math.floor(N / (p * q));
      let f0 = 1, f1 = 2; for (let k = 1; k < n; k++) [f0, f1] = [f1, f0 + f1];
      const neg = (x, y) => `${x} x ∈ ℝ, x > ${s} et f(x) ${y} ${h}`;
      return { titre: 'Ensembles et logique', p: { i, A, B, n, N, p, q, s, h }, intro: `E = {1, …, ${n}}. A et B sont deux ensembles avec Card A = ${A}, Card B = ${B} et Card(A ∩ B) = ${i}.`, items: [
        Ql(1, 'Card(A ∪ B) ?', A + B - i, `${A} + ${B} − ${i}.`),
        Qm(1, 'Nombre de parties de E :', String(2 ** n), [String(n * n), String(2 ** (n - 1)), String(2 * n), String(2 ** n - 1), String(2 ** (n + 1))], `2<sup>${n}</sup>.`),
        Qm(1, `La négation de « ∀x ∈ ℝ, x > ${s} ⇒ f(x) < ${h} » est :`, `« ${neg('∃', '≥')} »`, [`« ${neg('∀', '≥')} »`, `« ${neg('∃', '<')} »`, `« ∃x ∈ ℝ, x ≤ ${s} et f(x) ≥ ${h} »`, `« ∀x ∈ ℝ, x > ${s} ⇒ f(x) ≥ ${h} »`], 'La négation de P ⇒ Q est « P et non Q », et ∀ devient ∃.'),
        Ql(2, 'Nombre de parties de E qui contiennent 1 mais pas 2.', 2 ** (n - 2), `On choisit librement parmi les ${n - 2} autres éléments.`),
        Qm(2, `Nombre d’entiers de 1 à ${N} divisibles par ${p} ou par ${q} :`, String(union), [String(Math.floor(N / p) + Math.floor(N / q)), String(Math.floor(N / (p * q))), String(union - 1), String(union + 2), String(Math.floor(N / p))], 'Formule du crible : on retire les multiples comptés deux fois.'),
        Qm(2, `Pour x réel, laquelle est suffisante mais non nécessaire pour que x² > ${s * s} ?`, `x > ${s + 1}`, [`|x| > ${s}`, `x > ${s - 1}`, `x ≠ ${s}`, `x² > ${s}`], `x > ${s + 1} entraîne x² > ${s * s}, mais x = ${nb(-s - 5)} convient aussi sans la vérifier.`),
        Qr(2, `Démontrer par la contraposée : si n² est divisible par ${pr}, alors n est divisible par ${pr}.`, `Si ${pr} ne divise pas n : ${pr} étant premier, il ne divise pas le produit n × n (lemme d’Euclide). D’où le résultat par contraposée.`),
        Qm(3, `Nombre de surjections de E sur un ensemble à 2 éléments :`, String(2 ** n - 2), [String(2 ** n), String(2 ** n - 1), String(n * (n - 1)), String(n * (n - 1) / 2), String(2 ** (n - 1))], 'Toutes les applications sauf les deux constantes.'),
        Ql(3, 'Nombre de parties de E sans deux entiers consécutifs (vide comprise).', f1, `La suite vérifie s<sub>n</sub> = s<sub>n−1</sub> + s<sub>n−2</sub>, avec s<sub>1</sub> = 2 et s<sub>2</sub> = 3.`)
      ] };
    }
  };
})();

// Fabrique un exercice dont aucune question n'a encore été posée.
function exerciceInedit(nom, garder) {
  let dernier;
  for (let essai = 0; essai < 300; essai++) {
    let x;
    try { x = GABARITS[nom](); } catch (_) { continue; }
    const items = x.items.filter(garder);
    const cles = items.map(q => `n|${x.intro}|${q.q}`);
    dernier = { exercice: X(x.titre, x.intro, items), cles };
    if (!cles.some(c => etat.vues[c])) break;
  }
  dernier.cles.forEach(c => (etat.vues[c] = 1));
  return dernier.exercice;
}
function genererSujet(niveau) {
  const n = NIVEAUX[niveau];
  const sujet = { titre: n.nom, duree: n.duree, niveau, exercices: melanger(Object.keys(GABARITS)).slice(0, n.exercices).map((nom, i) =>
    // Au niveau 1, le dernier exercice garde aussi une question rédigée, comme au concours.
    exerciceInedit(nom, q => n.d.includes(q.d) || (niveau == 1 && i === n.exercices - 1 && q.t === 'R' && q.d === 2))) };
  sauver();
  return sujet;
}
if (blanche && blanche.sujet) BLANCHES[blanche.id] = blanche.sujet;

function boutonsNiveaux() {
  return '<h3>Épreuves qui changent à chaque fois</h3><p>Trois niveaux. Un nouveau sujet est fabriqué à chaque lancement.</p>' +
    Object.entries(NIVEAUX).map(([k, n]) => {
      const s = etat.scores[`blanche:g${k}`];
      return bouton(`<b>${n.nom}</b><small> — ${n.duree} min${s ? ` · dernier : ${fr(s.sur100)}/100` : ''}</small>`, `ep-bniveau:${k}`, 'simple');
    }).join('');
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-action^="ep-bniveau"], [data-action^="ep-bgen"]');
  if (!b) return;
  const [a, k] = b.dataset.action.split(':');
  const n = NIVEAUX[k];
  if (a === 'ep-bniveau') {
    afficher(retour('Toutes les épreuves', 'onglet:annales') + `<h2>${n.nom}</h2>
      <p>${n.detail} ${n.duree} minutes, ${n.exercices} exercices, sans calculatrice. QCM : juste +1, faux −0,25. Réponses brutes et rédigées : 1 point, sans pénalité.</p>` +
      (blanche && !blanche.finie ? '<p class="explication">Commencer effacera la copie en cours.</p>' : '') +
      bouton('Fabriquer un sujet et commencer', `ep-bgen:${k}`, 'principal'));
  } else {
    const id = `g${k}`;
    BLANCHES[id] = genererSujet(k);
    commencerBlanche(id);
    blanche.sujet = BLANCHES[id];
    sauverBlanche();
  }
});
