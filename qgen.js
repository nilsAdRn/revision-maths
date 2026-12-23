// Questions de QCM fabriquées à la demande, par chapitre. Chaque générateur renvoie [énoncé, [bonne, fausses...], explication].
const pick = l => l[alea(0, l.length - 1)];
// 4 réponses numériques distinctes : la bonne, les pièges proposés, puis des voisines si besoin.
function N(bon, ...pieges) {
  const s = new Set([bon, ...pieges].filter(Number.isInteger));
  for (let k = 1; s.size < 4; k++) { s.add(bon + k); if (s.size < 4) s.add(bon - k); }
  return [...s].slice(0, 4).map(nb);
}
const par = x => (x < 0 ? `(${nb(x)})` : String(x));
const frac = (a, b) => { const g = pgcd(a, b) * (b < 0 ? -1 : 1); a /= g; b /= g; return b === 1 ? nb(a) : `${nb(a)}/${b}`; };
const F = (bon, ...autres) => [...new Set([bon, ...autres])].slice(0, 4);
const prem = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
const estPremier = n => n > 1 && ![...Array(Math.floor(Math.sqrt(n)) - 1)].some((_, i) => n % (i + 2) === 0);
const nbDiv = n => { let c = 0; for (let d = 1; d <= n; d++) if (n % d === 0) c++; return c; };

const QGEN = {
  // --- Logique ---
  ensembles: [
    () => { const i = alea(2, 9), a = i + alea(2, 20), b = i + alea(2, 20);
      return [`Card A = ${a}, Card B = ${b}, Card(A ∩ B) = ${i}. Card(A ∪ B) vaut :`, N(a + b - i, a + b, a + b + i, a + b - 2 * i), `${a} + ${b} − ${i} = ${a + b - i}.`]; },
    () => { const a = alea(-9, 3), c = a + alea(1, 5), b = c + alea(1, 5), d = b + alea(1, 5);
      return [`[${nb(a)} ; ${nb(b)}] ∩ ]${nb(c)} ; ${nb(d)}] est égal à :`, F(`]${nb(c)} ; ${nb(b)}]`, `[${nb(a)} ; ${nb(d)}]`, `[${nb(c)} ; ${nb(b)}]`, `[${nb(a)} ; ${nb(c)}[`), 'Il faut appartenir aux deux intervalles ; les crochets suivent les bornes d’origine.']; }
  ],
  parties: [
    () => { const n = alea(3, 12), p = alea(2, 9);
      return [`E a ${n} éléments et F en a ${p}. Nombre de couples de E × F :`, N(n * p, n + p, n ** p, 2 ** n), `${n} × ${p}.`]; },
    () => { const n = alea(4, 14), k = alea(1, 3), r = 2 ** (n - k);
      return [`E a ${n} éléments. Combien de parties de E contiennent ${k} élément(s) fixé(s) à l’avance ?`, N(r, 2 ** n, 2 ** k, 2 ** n - 2 ** k), `On choisit librement parmi les ${n - k} autres : 2^${n - k}.`]; },
    () => { const a = alea(5, 40), i = alea(1, a - 1);
      return [`Card A = ${a} et Card(A ∩ B) = ${i}. Card(A \\ B) vaut :`, N(a - i, a + i, i, a), `On retire de A les éléments qui sont aussi dans B.`]; }
  ],
  implications: [
    () => { const k = alea(-20, 20), [op, non, piege] = pick([['≥', '<', '≤'], ['>', '≤', '<'], ['≤', '>', '≥'], ['<', '≥', '>']]);
      return [`La négation de « ∀x ∈ ℝ, f(x) ${op} ${nb(k)} » est :`, F(`∃x ∈ ℝ, f(x) ${non} ${nb(k)}`, `∀x ∈ ℝ, f(x) ${non} ${nb(k)}`, `∃x ∈ ℝ, f(x) ${piege} ${nb(k)}`, `∃x ∈ ℝ, f(x) ${op} ${nb(k)}`), 'On échange ∀ et ∃ et on nie la propriété.']; },
    () => { const a = alea(2, 30);
      return [`Pour x réel, « x² = ${a * a} » est, pour « x = ${a} » :`, ['une condition nécessaire mais pas suffisante', 'une condition suffisante mais pas nécessaire', 'une condition équivalente', 'sans rapport'], `x = ${a} entraîne x² = ${a * a}, mais x = −${a} convient aussi.`]; }
  ],
  raisonnements: [
    () => { const d = alea(3, 30);
      return [`La contraposée de « si n² est divisible par ${d} alors n est divisible par ${d} » est :`, [`si n n’est pas divisible par ${d} alors n² ne l’est pas`, `si n est divisible par ${d} alors n² l’est`, `si n² n’est pas divisible par ${d} alors n ne l’est pas`, `n² est divisible par ${d} et n ne l’est pas`], 'Contraposée : non Q ⇒ non P.']; },
    () => { const k = alea(1, 30), v = 2 * k + 1, p = pick(prem.slice(1));
      return [`Lequel de ces nombres réfute « tout multiple de ${p} est impair » ?`, N(2 * p * k, p * v, p, p * (v + 2)), `${2 * p * k} est un multiple de ${p} et il est pair.`]; }
  ],
  // --- Calcul ---
  calcul: [
    () => { const a = nonNul(-15, 15), r = alea(1, 12);
      return [`L’ensemble des solutions de |x ${a < 0 ? '+ ' + -a : '− ' + a}| ≤ ${r} est :`, F(`[${nb(a - r)} ; ${nb(a + r)}]`, `[${nb(-a - r)} ; ${nb(-a + r)}]`, `]−∞ ; ${nb(a + r)}]`, `[${nb(a)} ; ${nb(a + r)}]`), `${nb(a)} − ${r} ≤ x ≤ ${nb(a)} + ${r}.`]; },
    () => { const m = alea(2, 9), n = alea(2, 9), k = alea(1, m + n - 1);
      return [`2^${m} × 2^${n} ÷ 2^${k} est égal à 2 puissance :`, N(m + n - k, m * n - k, m + n + k, m * n), `${m} + ${n} − ${k} = ${m + n - k}.`]; }
  ],
  'second-degre': [
    () => { const x = alea(-12, 12), y = alea(-12, 12), s = x + y, p = x * y, e = (a, b) => `${nb(Math.min(a, b))} et ${nb(Math.max(a, b))}`;
      return [`Les solutions de x² ${terme(-s)}x ${signe(p)} = 0 sont :`, F(e(x, y), e(-x, -y), e(x + 1, y - 1), e(x - 1, y + 2), e(x + 2, y + 1)), `Somme ${nb(s)}, produit ${nb(p)}.`]; },
    () => { const a = alea(-9, 6), b = a + alea(1, 9);
      const s = a + b, p = a * b;
      return [`L’ensemble des solutions de x² ${terme(-s)}x ${signe(p)} < 0 est :`, F(`]${nb(a)} ; ${nb(b)}[`, `]−∞ ; ${nb(a)}[ ∪ ]${nb(b)} ; +∞[`, `]${nb(-b)} ; ${nb(-a)}[`, '∅', `]${nb(a - 1)} ; ${nb(b + 1)}[`), 'Le trinôme est négatif entre ses racines.']; }
  ],
  // --- Fonctions ---
  generalites: [
    () => { const a = nonNul(-6, 6), b = alea(-9, 9), x = alea(-5, 5), y = a * x + b;
      return [`f(x) = ${coef(a)}x ${signe(b)} et g(x) = x². g(f(${nb(x)})) vaut :`, N(y * y, a * x * x + b, y, -y * y), `f(${nb(x)}) = ${nb(y)}, puis on élève au carré.`]; },
    () => { const a = alea(-30, 30);
      return [`Le domaine de définition de x ↦ 1/√(x ${a < 0 ? '+ ' + -a : '− ' + a}) est :`, F(`]${nb(a)} ; +∞[`, `[${nb(a)} ; +∞[`, `ℝ sauf ${nb(a)}`, `]−∞ ; ${nb(a)}[`), 'Il faut une quantité strictement positive sous la racine.']; }
  ],
  'derivation-1': [
    () => { const a = nonNul(-9, 9), m = 2 * a;
      return [`La tangente à y = x² au point d’abscisse ${nb(a)} est :`, F(`y = ${coef(m)}x ${signe(-a * a)}`, `y = ${coef(m)}x ${signe(a * a)}`, `y = ${coef(a)}x ${signe(-a * a)}`, `y = ${coef(m)}x`), `y = ${nb(m)}(x − ${par(a)}) + ${a * a}.`]; },
    () => { const a = nonNul(-8, 8), b = nonNul(-8, 8), x = alea(-4, 4), r = 3 * x * x + 2 * a * x + b;
      return [`f(x) = x³ ${terme(a)}x² ${terme(b)}x. f′(${nb(x)}) vaut :`, N(r, x ** 3 + a * x * x + b * x, 3 * x * x + a * x + b, r - b), `f′(x) = 3x² ${signe(2 * a)}x ${signe(b)}.`]; }
  ],
  exponentielle: [
    () => { const a = nonNul(-12, 12), b = nonNul(-9, 9);
      return [`La dérivée de e^(${coef(a)}x ${signe(b)}) est ce même exponentiel multiplié par :`, N(a, b, a + b, -a), '(e^u)′ = u′e^u.']; },
    () => { const a = alea(2, 9), b = nonNul(-9, 9), c = nonNul(-9, 9), r = a * b - c;
      return [`(e^${par(b)})^${a} ÷ e^${par(c)} = e^k avec k égal à :`, N(r, a + b - c, a * b + c, b - c), `k = ${a} × ${par(b)} − ${par(c)}.`]; }
  ],
  // --- Géométrie ---
  vecteurs: [
    () => { const [x, y, z] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = alea(1, 3), a = alea(-9, 9), b = alea(-9, 9);
      return [`A(${nb(a)} ; ${nb(b)}) et B(${nb(a + k * x)} ; ${nb(b + k * y)}). AB vaut :`, N(k * z, k * (x + y), k * y, k * z + k), `√(${k * x}² + ${k * y}²).`]; },
    () => { const a = nonNul(-6, 6), b = nonNul(-6, 6), k = nonNul(-5, 5);
      return [`u(${nb(a)} ; ${nb(b)}) et v(${nb(k * a)} ; m) sont colinéaires pour m égal à :`, N(k * b, -k * b, b + k, k * a), `v = ${nb(k)}u.`]; }
  ],
  'produit-scalaire': [
    () => { const [a, b, c, d] = [0, 0, 0, 0].map(() => nonNul(-9, 9)), r = a * c + b * d;
      return [`u(${nb(a)} ; ${nb(b)}) et v(${nb(c)} ; ${nb(d)}). u·v vaut :`, N(r, a * c - b * d, a * d - b * c, -r), `${nb(a * c)} ${signe(b * d)} = ${nb(r)}.`]; },
    () => { const a = 2 * alea(1, 12), b = alea(2, 15), ang = pick([60, 120]), r = (ang === 60 ? 1 : -1) * a * b / 2;
      return [`AB = ${a}, AC = ${b} et l’angle en A vaut ${ang}°. AB·AC vaut :`, N(r, -r, a * b, 2 * r), `${a} × ${b} × cos ${ang}°.`]; }
  ],
  'droites-cercles': [
    () => { const a = nonNul(-9, 9), b = nonNul(-9, 9), c = alea(-9, 9), v = (x, y) => `(${nb(x)} ; ${nb(y)})`;
      return [`Un vecteur normal à ${coef(a)}x ${terme(b)}y ${signe(c)} = 0 est :`, F(v(a, b), v(-b, a), v(b, -a), v(a, -b), v(b, a)), 'Ce sont les coefficients de x et de y.']; },
    () => { const a = nonNul(-7, 7), b = nonNul(-7, 7), r = alea(1, 9), c = a * a + b * b - r * r;
      return [`Le cercle x² + y² ${terme(-2 * a)}x ${terme(-2 * b)}y ${signe(c)} = 0 a pour rayon :`, N(r, r * r, r + 1, Math.abs(a) + Math.abs(b)), `(x − ${par(a)})² + (y − ${par(b)})² = ${r * r}.`]; }
  ],
  configurations: [
    () => { const [x, y, z] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), k = alea(1, 6), r = k * k * x * y / 2;
      return [`Un triangle de côtés ${k * x}, ${k * y} et ${k * z} a pour aire :`, N(r, 2 * r, k * k * x * z / 2, r + k), 'Il est rectangle : demi-produit des côtés de l’angle droit.']; },
    () => { const k = alea(2, 9), s = alea(2, 20);
      return [`Une figure d’aire ${s} est agrandie avec un rapport ${k}. La nouvelle aire est :`, N(s * k * k, s * k, s * k ** 3, s + k * k), `Les aires sont multipliées par ${k}².`]; }
  ],
  // --- Probabilités ---
  conditionnelles: [
    () => { const a = alea(1, 9), b = alea(1, 9), f = x => String(x / 100).replace('.', ','), u = 10 * a + 10 * b - a * b;
      return [`P(A) = 0,${a} et P(B) = 0,${b}, A et B indépendants. P(A ∪ B) vaut :`, F(f(u), f(10 * a + 10 * b), f(a * b), f(u - a * b), f(u + 1)), 'P(A) + P(B) − P(A)P(B).']; },
    () => { const t = alea(20, 60), a = alea(5, t - 3), i = alea(1, a - 1);
      return [`Sur ${t} élèves, ${a} font option A, dont ${i} sont internes. Probabilité d’être interne sachant l’option A :`, F(frac(i, a), frac(i, t), frac(a, t), frac(a - i, a), frac(i + 1, a)), `On se restreint aux ${a} élèves de l’option A.`]; }
  ],
  variables: [
    () => { const p = alea(1, 9), g = 10 * alea(1, 12), m = -10 * alea(0, 6), r = (p * g + (10 - p) * m) / 10;
      return [`X vaut ${g} avec probabilité 0,${p} et ${nb(m)} sinon. E(X) vaut :`, N(r, (g + m) / 2, p * g / 10, -r), `0,${p} × ${g} + 0,${10 - p} × ${par(m)}.`]; },
    () => { const a = alea(1, 40);
      return [`X vaut 0 ou ${2 * a} avec la même probabilité. V(X) vaut :`, N(a * a, a, 2 * a * a, 4 * a * a), `E(X²) − E(X)² = ${2 * a * a} − ${a * a}.`]; }
  ],
  // --- Suites ---
  arithmetiques: [
    () => { const u = alea(-15, 15), r = nonNul(-9, 9), p = alea(2, 6), q = p + alea(2, 8);
      return [`u arithmétique avec u${p} = ${nb(u + p * r)} et u${q} = ${nb(u + q * r)}. u₀ vaut :`, N(u, r, u + r, -u), `r = ${nb(r)}, puis u₀ = u${p} − ${p}r.`]; },
    () => { const u = alea(-9, 9), r = nonNul(-6, 6), n = alea(6, 25), t = n + 1, s = t * (2 * u + n * r) / 2;
      return [`u₀ = ${nb(u)}, raison ${nb(r)}. u₀ + … + u${n} vaut :`, N(s, n * (2 * u + n * r) / 2, u + n * r, s - u), `${t} termes de moyenne (${nb(u)} + ${par(u + n * r)})/2.`]; }
  ],
  geometriques: [
    () => { const u = nonNul(-7, 7), q = pick([2, 3, -2, -3]), n = alea(2, 5), r = u * q ** n;
      return [`u géométrique, u₀ = ${nb(u)}, raison ${nb(q)}. u${n} vaut :`, N(r, u + n * q, u * q ** (n - 1), -r), `u₀ × ${par(q)}^${n}.`]; },
    () => { const q = alea(2, 4), n = alea(2, 6), a = alea(1, 9), r = a * (q ** (n + 1) - 1) / (q - 1);
      return [`${a} + ${a}×${q} + … + ${a}×${q}^${n} vaut :`, N(r, a * (q ** n - 1) / (q - 1), a * q ** (n + 1), r - a), `${n + 1} termes : ${a} × (${q}^${n + 1} − 1)/${q - 1}.`]; }
  ],
  'arithmetico-geometriques': [
    () => { const a = pick([2, 3, 4, -2, -3]), l = nonNul(-12, 12), b = l * (1 - a);
      return [`Le point fixe de uₙ₊₁ = ${coef(a)}uₙ ${signe(b)} est :`, N(l, -l, b, l + 1), `ℓ = ${coef(a)}ℓ ${signe(b)}.`]; },
    () => { const d = alea(2, 9), l = nonNul(-12, 12) * d, b = l * (d - 1) / d, u = alea(-20, 20);
      return [`uₙ₊₁ = uₙ/${d} ${signe(b)} et u₀ = ${nb(u)}. La limite de u est :`, N(l, b, 0, u), `Point fixe ℓ = ${nb(l)} et |1/${d}| < 1.`]; }
  ],
  recurrence: [
    () => { const k = alea(2, 20), r = Math.ceil((2 * k - 1) / 2);
      return [`uₙ = n² − ${2 * k}n. La suite est croissante à partir du rang :`, N(r, k - 1, 2 * k, r + 1), `uₙ₊₁ − uₙ = 2n − ${2 * k - 1} ≥ 0 dès n = ${r}.`]; },
    () => { const a = alea(2, 9), b = nonNul(-9, 9), u = alea(-6, 6), r = a * (a * u + b) + b;
      return [`u₀ = ${nb(u)} et uₙ₊₁ = ${a}uₙ ${signe(b)}. u₂ vaut :`, N(r, a * u + b, a * a * u + b, r + a), `u₁ = ${nb(a * u + b)}, puis u₂ = ${nb(r)}.`]; }
  ],
  limites: [
    () => { const a = nonNul(-12, 12), c = alea(2, 9), k = alea(1, 9), f = frac(a, c);
      return [`La limite en +∞ de (${coef(a)}n² + ${k})/(${c}n² − n) est :`, F(f, '0', a > 0 ? '+∞' : '−∞', frac(-a, c), frac(k, c)), 'Rapport des termes dominants.']; },
    () => { const q = pick(['0,3', '0,7', '0,95', '1,02', '1,5', '2']), a = nonNul(-9, 9), l = alea(-20, 20), petit = q.startsWith('0');
      const bon = petit ? nb(l) : a > 0 ? '+∞' : '−∞';
      return [`La limite de ${nb(l)} ${terme(a)} × ${q}ⁿ est :`, F(bon, nb(l), a > 0 ? '+∞' : '−∞', nb(l + a), 'elle n’existe pas', '0'), petit ? `${q}ⁿ → 0.` : `${q}ⁿ → +∞.`]; }
  ],
  // --- Dénombrement ---
  principes: [
    () => { const a = alea(2, 12), b = alea(2, 9), c = alea(2, 6);
      return [`${a} entrées, ${b} plats, ${c} desserts. Nombre de menus complets :`, N(a * b * c, a + b + c, a * b + c, a * b), `${a} × ${b} × ${c}.`]; },
    () => { const f = alea(4, 12), n = alea(2, 4), r = f ** n - (f - 1) ** n;
      return [`On lance ${n} fois un dé à ${f} faces. Résultats avec au moins un 1 :`, N(r, f ** n, (f - 1) ** n, n * (f - 1) ** (n - 1)), `${f}^${n} − ${f - 1}^${n}.`]; }
  ],
  listes: [
    () => { const n = alea(3, 30), p = alea(2, 4);
      return [`Nombre de codes de ${p} symboles pris parmi ${n} (répétitions permises) :`, N(n ** p, p ** n, n * p, n ** p - n), `${n}^${p}.`]; },
    () => { const n = alea(5, 40), p = alea(2, 3), r = arr(n, p);
      return [`Nombre de façons d’attribuer ${p} rôles différents à ${p} personnes parmi ${n} :`, N(r, comb(n, p), n ** p, r - n), `${n}!/${n - p}!.`]; }
  ],
  combinaisons: [
    () => { const n = alea(6, 20), p = alea(2, 4), r = comb(n, p);
      return [`Nombre d’équipes de ${p} dans un groupe de ${n} :`, N(r, arr(n, p), n * p, comb(n - 1, p)), `C(${n},${p}) = ${r}.`]; },
    () => { const n = alea(10, 60), r = n * (n - 1) / 2;
      return [`C(${n},${n - 2}) vaut :`, N(r, n * (n - 1), n * (n - 2), n - 2), `C(n,n−2) = C(n,2).`]; }
  ],
  binome: [
    () => { const n = alea(4, 9), k = alea(1, 3), a = nonNul(-4, 4), r = comb(n, k) * a ** k;
      return [`Le coefficient de x^${k} dans (1 ${terme(a)}x)^${n} est :`, N(r, comb(n, k), comb(n, k) * a, -r), `C(${n},${k}) × ${par(a)}^${k}.`]; },
    () => { const n = alea(2, 6), a = alea(2, 7), r = (a + 1) ** n;
      return [`La somme des C(${n},k) × ${a}^k pour k de 0 à ${n} vaut :`, N(r, a ** n, 2 ** n, r - 1), `Binôme : (1 + ${a})^${n}.`]; }
  ],
  // --- Analyse ---
  'limites-fonctions': [
    () => { const a = nonNul(-30, 30);
      return [`La limite en +∞ de √(x² ${terme(2 * a)}x) − x est :`, N(a, 2 * a, -a, 0), 'Multiplier par la quantité conjuguée.']; },
    () => { const a = alea(-30, 30), x = a < 0 ? '+ ' + -a : '− ' + a;
      return [`La courbe de 1/(x ${x}) + 2 a pour asymptote verticale :`, F(`x = ${nb(a)}`, `y = ${nb(a)}`, 'y = 2', `x = ${nb(-a)}`, 'x = 2'), `La limite est infinie en ${nb(a)}.`]; }
  ],
  croissances: [
    () => { const n = alea(2, 99), [q, bon, e] = pick([[`e^x − x^${n}`, '+∞', 'L’exponentielle l’emporte.'], [`x^${n} e^(−x)`, '0', 'L’exponentielle l’emporte.'], [`ln(x) / x^${n}`, '0', 'Les puissances l’emportent sur ln.'], [`ln(x) − x^${n}`, '−∞', 'Les puissances l’emportent sur ln.']]);
      return [`La limite en +∞ de ${q} est :`, F(bon, '+∞', '−∞', '0', '1'), e]; },
    () => { const a = alea(2, 40), b = alea(2, 9), f = pick(['(e^(Kx) − 1)', 'ln(1 + Kx)', 'sin(Kx)']).replace('K', a);
      return [`La limite en 0 de ${f} / (${b}x) est :`, F(frac(a, b), frac(b, a), '1', '0', frac(a * b, 1)), `Limite de référence, multipliée par ${a}/${b}.`]; }
  ],
  'derivation-composee': [
    () => { const a = pick([-9, -7, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8]), b = nonNul(-9, 9), n = alea(3, 7), u = `(${coef(a)}x ${signe(b)})`;
      return [`La dérivée de ${u}^${n} est :`, F(`${nb(n * a)}${u}^${n - 1}`, `${n}${u}^${n - 1}`, `${nb(a)}${u}^${n - 1}`, `${nb(n * a)}${u}^${n}`, `${nb(n * b)}${u}^${n - 1}`), 'n u′ uⁿ⁻¹.']; },
    () => { const a = alea(1, 9), k = alea(1, 40);
      return [`La dérivée de ln(${coef(a)}x² + ${k}) est :`, F(`${2 * a}x/(${coef(a)}x² + ${k})`, `1/(${coef(a)}x² + ${k})`, `${a}x/(${coef(a)}x² + ${k})`, `${2 * a}x`), 'u′/u.']; }
  ],
  convexite: [
    () => { const x0 = nonNul(-12, 12), b = nonNul(-9, 9);
      return [`f(x) = x³ ${terme(-3 * x0)}x² ${terme(b)}x a un point d’inflexion en x égal à :`, N(x0, -x0, 3 * x0, 0), `f″(x) = 6x ${signe(-6 * x0)}.`]; },
    () => { const a = nonNul(-20, 20), b = alea(-9, 9);
      return [`f(x) = ${coef(a)}x² ${signe(b)}x est, sur ℝ :`, a > 0 ? ['convexe', 'concave', 'ni l’un ni l’autre', 'concave puis convexe'] : ['concave', 'convexe', 'ni l’un ni l’autre', 'convexe puis concave'], `f″(x) = ${nb(2 * a)}.`]; }
  ],
  'ln-algebre': [
    () => { const b = pick([2, 3, 5, 7]), p = alea(2, 6), q = alea(1, p - 1);
      return [`ln(${b ** p}) − ln(${b ** q}) = k ln ${b}, avec k égal à :`, N(p - q, p + q, p * q, p), `${p} ln ${b} − ${q} ln ${b}.`]; },
    () => { const a = nonNul(-30, 30), k = alea(0, 1), x = a < 0 ? '+ ' + -a : '− ' + a;
      return [`La solution de ln(x ${x}) = ${k} est :`, F(k ? `e ${signe(a)}` : nb(a + 1), nb(a), k ? nb(a + 1) : `e ${signe(a)}`, `e ${signe(-a)}`, nb(1 - a)), `x ${x} = ${k ? 'e' : '1'}.`]; }
  ],
  'ln-fonction': [
    () => { const a = nonNul(-9, 9), b = alea(1, 9);
      return [`f(x) = ${coef(a)}x ln x ${terme(b)}x. f′(1) vaut :`, N(a + b, a, b, a * b), `f′(x) = ${nb(a)}(ln x + 1) ${signe(b)}.`]; },
    () => { const a = alea(2, 40);
      return [`ln(x) − ln(${a}) est strictement négatif pour :`, F(`0 < x < ${a}`, `x < ${a}`, `x > ${a}`, `0 < x < 1`), 'ln est strictement croissante et définie sur ]0 ; +∞[.']; }
  ],
  // --- Trigonométrie ---
  cercle: [
    () => { const angles = [['0', 0, '1'], ['π/6', 30, '√3/2'], ['π/4', 45, '√2/2'], ['π/3', 60, '1/2'], ['π/2', 90, '0']];
      const [nom, deg] = pick(angles), k = nonNul(-8, 8), fn = pick(['cos', 'sin']);
      const v = Math[fn]((deg * Math.PI) / 180 + 2 * k * Math.PI);
      const t = [[0, '0'], [0.5, '1/2'], [Math.SQRT2 / 2, '√2/2'], [Math.sqrt(3) / 2, '√3/2'], [1, '1']];
      const nomV = x => (x < -0.01 ? '−' : '') + t.find(([y]) => Math.abs(Math.abs(x) - y) < 0.01)[1];
      const bon = nomV(v);
      return [`${fn}(${nom} ${k < 0 ? '−' : '+'} ${2 * Math.abs(k)}π) vaut :`, F(bon, ...melanger(['0', '1/2', '√2/2', '√3/2', '1', '−1/2', '−√3/2'])), `La période est 2π : c’est ${fn}(${nom}).`]; },
    () => { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]]), [x, y] = melanger([a, b]);
      return [`sin x = ${x}/${c} avec x dans [π/2 ; π]. cos x vaut :`, F(`−${y}/${c}`, `${y}/${c}`, `${c - x}/${c}`, `−${x}/${c}`), 'cos² x = 1 − sin² x, et cos x ≤ 0 sur cet intervalle.']; }
  ],
  'fonctions-trigo': [
    () => { const a = alea(2, 30), f = pick(['cos', 'sin']);
      return [`La dérivée de ${f}(${a}x) est :`, f === 'cos' ? [`−${a} sin(${a}x)`, `${a} sin(${a}x)`, `−sin(${a}x)`, `${a} cos(${a}x)`] : [`${a} cos(${a}x)`, `−${a} cos(${a}x)`, `cos(${a}x)`, `${a} sin(${a}x)`], '(sin u)′ = u′cos u ; (cos u)′ = −u′sin u.']; },
    () => { const a = alea(3, 40), f = pick(['cos', 'sin']);
      return [`La période de x ↦ ${f}(${a}x) est :`, F(frac(2, a).replace('2', '2π'), `${2 * a}π`, `π/${a}`, `${a}π`), `2π/${a}.`]; }
  ],
  // --- Arithmétique ---
  divisibilite: [
    () => { const b = alea(4, 17), a = -alea(20, 300), r = ((a % b) + b) % b;
      return [`Le reste de la division euclidienne de ${nb(a)} par ${b} est :`, N(r, a % b, b - r, -r), `0 ≤ r < ${b}.`]; },
    () => { const k = pick([4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 28, 30, 36, 40, 42, 45, 48, 60]), r = nbDiv(k);
      return [`Combien d’entiers naturels n vérifient « n divise n + ${k} » ?`, N(r, r - 1, r + 1, r + 2), `n doit diviser ${k}, qui a ${r} diviseurs positifs.`]; }
  ],
  congruences: [
    () => { const m = alea(5, 13), a = alea(2, 9), n = alea(20, 500), r = puissanceMod(a, n, m);
      return [`Le reste de ${a}^${n} dans la division par ${m} est :`, N(r, (r + 1) % m, (r + 2) % m, (r + m - 1) % m), 'Chercher le cycle des puissances.']; },
    () => { const m = alea(6, 15), a = alea(20, 99), b = alea(20, 99), r = (a * b) % m;
      return [`Le reste de ${a} × ${b} modulo ${m} est :`, N(r, (a + b) % m, (r + 1) % m, (r + m - 2) % m), `Réduire chaque facteur : ${a % m} × ${b % m}.`]; }
  ],
  pgcd: [
    () => { const d = alea(3, 25), a = d * alea(3, 30), b = d * alea(3, 30), r = pgcd(a, b);
      return [`PGCD(${a}, ${b}) vaut :`, N(r, 2 * r, Math.abs(a - b), 1), 'Algorithme d’Euclide.']; },
    () => { const d = alea(2, 12), a = d * alea(2, 9), b = d * alea(2, 9), g = pgcd(a, b), oui = Math.random() < 0.5, c = g * alea(2, 9) + (oui ? 0 : 1);
      return [`L’équation ${a}x + ${b}y = ${c} a, dans les entiers :`, oui ? ['une infinité de solutions', 'aucune solution', 'une seule solution', 'exactement deux solutions'] : ['aucune solution', 'une infinité de solutions', 'une seule solution', 'exactement deux solutions'], `PGCD = ${g}, qui ${oui ? 'divise' : 'ne divise pas'} ${c}.`]; }
  ],
  premiers: [
    () => { const p = alea(1, 5), q = alea(1, 4), r = alea(0, 2), n = 2 ** p * 3 ** q * 5 ** r, d = (p + 1) * (q + 1) * (r + 1);
      return [`Le nombre de diviseurs positifs de ${n} est :`, N(d, p + q + r, p * q * Math.max(r, 1), d - 2), `${n} = 2^${p} × 3^${q} × 5^${r}.`]; },
    () => { const bon = pick(prem.slice(12)), comp = () => { let x; do x = pick(prem.slice(2, 8)) * pick(prem.slice(2, 8)); while (estPremier(x)); return x; };
      const s = new Set(); while (s.size < 3) s.add(comp());
      return ['Lequel de ces nombres est premier ?', [bon, ...s].map(String), `Les autres sont des produits de petits premiers.`]; }
  ],
  // --- Complexes ---
  algebrique: [
    () => { const [a, b, c, d] = [0, 0, 0, 0].map(() => nonNul(-7, 7)), z = (x, y) => `${nb(x)} ${terme(y)}i`, re = a * c - b * d, im = a * d + b * c;
      return [`(${z(a, b)})(${z(c, d)}) est égal à :`, F(z(re, im), z(a * c + b * d, im), z(re, a * d - b * c), z(a * c, b * d), z(re + 1, im)), 'Développer, avec i² = −1.']; },
    () => { const n = alea(5, 2000), t = ['1', 'i', '−1', '−i'];
      return [`i^${n} vaut :`, F(t[n % 4], ...t), `On regarde le reste de ${n} par 4.`]; }
  ],
  trigonometrique: [
    () => { const k = alea(1, 9), [z, bon] = pick([[`${k} + ${k}i`, 'π/4'], [`−${k} + ${k}i`, '3π/4'], [`${k} − ${k}i`, '−π/4'], [`−${k} − ${k}i`, '−3π/4'], [`${k}i`, 'π/2'], [`−${k}i`, '−π/2'], [`${k} + ${k}√3 i`, 'π/3'], [`−${k} + ${k}√3 i`, '2π/3'], [`${k}√3 + ${k}i`, 'π/6']]);
      return [`Un argument de ${z} est :`, F(bon, ...melanger(['π/4', '3π/4', '−π/4', 'π/2', 'π/3', 'π/6', '2π/3'])), 'Placer le point dans le plan.']; },
    () => { const a = nonNul(-9, 9), b = nonNul(-9, 9), r = alea(1, 15);
      return [`L’ensemble des points tels que |z − (${nb(a)} ${terme(b)}i)| = ${r} est :`, F(`le cercle de centre (${nb(a)} ; ${nb(b)}) et de rayon ${r}`, `le cercle de centre (${nb(-a)} ; ${nb(-b)}) et de rayon ${r}`, `le cercle de centre (${nb(a)} ; ${nb(b)}) et de rayon ${r * r}`, 'une droite'), 'C’est la distance au point d’affixe donnée.']; }
  ],
  'equations-complexes': [
    () => { const a = nonNul(-9, 9), b = alea(1, 9), z = (x, y) => `${nb(x)} + ${y}i et ${nb(x)} − ${y}i`;
      return [`Les solutions de z² ${terme(-2 * a)}z + ${a * a + b * b} = 0 sont :`, F(z(a, b), z(-a, b), z(b, Math.abs(a)), z(a, b + 1), z(a + 1, b)), `Δ = −${4 * b * b}.`]; },
    () => { const x = alea(1, 9), y = pick([-1, 1]) * pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(v => v !== x)), re = x * x - y * y, im = 2 * x * y, z = (p, q) => `${p} ${terme(q)}i`;
      return [`Une racine carrée de ${nb(re)} ${terme(im)}i est :`, F(z(x, y), z(x, -y), z(Math.abs(y), x), z(x + 1, y)), `(${z(x, y)})² = ${nb(re)} ${terme(im)}i.`]; }
  ]
};

// On ne garde que les tirages qui donnent 4 réponses différentes.
for (const liste of Object.values(QGEN))
  liste.forEach((f, i) => {
    liste[i] = () => { let x; for (let n = 0; n < 50; n++) { x = f(); if (new Set(x[1]).size === 4) break; } return x; };
  });
