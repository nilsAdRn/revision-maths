// Exercices générés à l'infini. Chaque générateur renvoie { q, r, e } : énoncé, réponse exacte (entier), explication.
const alea = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nonNul = (a, b) => { let x = 0; while (x === 0) x = alea(a, b); return x; };
const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
// Calculs exacts, sans passer par de grandes factorielles.
const comb = (n, p) => { let r = 1; for (let k = 1; k <= p; k++) r = (r * (n - p + k)) / k; return r; };
const arr = (n, p) => { let r = 1; for (let k = 0; k < p; k++) r *= n - k; return r; };
const signe = x => (x < 0 ? '− ' + -x : '+ ' + x);
const nb = x => String(x).replace('-', '−');
const coef = x => (x === 1 ? '' : x === -1 ? '−' : nb(x)); // devant une variable : x plutôt que 1x
const terme = x => (x === 0 ? '+ 0' : (x < 0 ? '− ' : '+ ') + (Math.abs(x) === 1 ? '' : Math.abs(x)));

const GENERATEURS = {
  suites: [
    () => { const u = alea(-9, 9), r = nonNul(-6, 6), n = alea(8, 30);
      return { q: `u arithmétique, u₀ = ${nb(u)}, raison ${nb(r)}. Calculer u<sub>${n}</sub>.`, r: u + n * r, e: `u<sub>${n}</sub> = u₀ + ${n}r = ${nb(u + n * r)}` }; },
    () => { const u = nonNul(-5, 5), q = [2, 3, -2][alea(0, 2)], n = alea(3, 6);
      return { q: `u géométrique, u₀ = ${nb(u)}, raison ${nb(q)}. Calculer u<sub>${n}</sub>.`, r: u * q ** n, e: `u<sub>${n}</sub> = u₀ × (${nb(q)})<sup>${n}</sup> = ${nb(u * q ** n)}` }; },
    () => { const n = alea(10, 80);
      return { q: `Calculer 1 + 2 + … + ${n}.`, r: n * (n + 1) / 2, e: `${n} × ${n + 1} / 2 = ${n * (n + 1) / 2}` }; },
    () => { const a = [2, 3, -1, -2][alea(0, 3)], l = nonNul(-6, 6), b = l * (1 - a);
      return { q: `u<sub>n+1</sub> = ${coef(a)}u<sub>n</sub> ${signe(b)}. Quel est le point fixe ℓ ?`, r: l, e: `ℓ = ${coef(a)}ℓ ${signe(b)} donne ℓ = ${nb(l)}` }; }
  ],
  denombrement: [
    () => { const n = alea(5, 12), p = alea(2, 3);
      return { q: `Calculer C(${n},${p}).`, r: comb(n, p), e: `${n}! / (${p}! × ${n - p}!) = ${comb(n, p)}` }; },
    () => { const n = alea(5, 9), p = alea(2, 3), r = arr(n, p);
      return { q: `Nombre de podiums ordonnés de ${p} personnes choisies parmi ${n}.`, r, e: `L'ordre compte : ${n}!/${n - p}! = ${r}` }; },
    () => { const n = alea(2, 6), p = alea(2, 4);
      return { q: `Nombre de mots de ${p} lettres sur un alphabet de ${n} lettres.`, r: n ** p, e: `${n}<sup>${p}</sup> = ${n ** p}` }; },
    () => { const n = alea(4, 8), k = alea(2, 3), a = alea(2, 3), r = comb(n, k) * a ** k;
      return { q: `Coefficient de x<sup>${k}</sup> dans (1 + ${a}x)<sup>${n}</sup>.`, r, e: `C(${n},${k}) × ${a}<sup>${k}</sup> = ${r}` }; }
  ],
  derivees: [
    () => { const a = nonNul(-5, 5), b = nonNul(-6, 6), c = alea(-9, 9), x = nonNul(-4, 4), r = 2 * a * x + b;
      return { q: `f(x) = ${coef(a)}x² ${terme(b)}x ${signe(c)}. Calculer f′(${nb(x)}).`, r, e: `f′(x) = ${coef(2 * a)}x ${signe(b)}, donc f′(${nb(x)}) = ${nb(r)}` }; },
    () => { const a = nonNul(-5, 5), n = alea(3, 5), x = [-2, -1, 1, 2][alea(0, 3)], r = a * n * x ** (n - 1);
      return { q: `f(x) = ${coef(a)}x<sup>${n}</sup>. Calculer f′(${nb(x)}).`, r, e: `f′(x) = ${coef(a * n)}x<sup>${n - 1}</sup>, donc ${nb(r)}` }; },
    () => { const a = nonNul(-6, 6), b = nonNul(-6, 6);
      return { q: `f(x) = (${coef(a)}x + 1)e<sup>${coef(b)}x</sup>. Calculer f′(0).`, r: a + b, e: `f′(0) = ${nb(a)} + (${nb(b)}) × 1 = ${nb(a + b)}` }; }
  ]
};
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const puissanceMod = (a, n, m) => { let r = 1; for (let i = 0; i < n; i++) r = (r * a) % m; return r; };

Object.assign(GENERATEURS, {
  algebre: [
    () => { const x = alea(-9, 9), y = alea(-9, 9), s = x + y, p = x * y;
      return { q: `Plus grande racine de x² ${terme(-s)}x ${signe(p)} = 0.`, r: Math.max(x, y), e: `Les racines sont ${nb(x)} et ${nb(y)} (somme ${nb(s)}, produit ${nb(p)}).` }; },
    () => { const a = nonNul(-4, 4), b = alea(-8, 8), c = alea(-8, 8), r = b * b - 4 * a * c;
      return { q: `Discriminant de ${coef(a)}x² ${terme(b)}x ${signe(c)}.`, r, e: `Δ = b² − 4ac = ${nb(r)}` }; },
    () => { const n = alea(11, 49);
      return { q: `Calculer ${n}² − ${n - 1}².`, r: 2 * n - 1, e: `(a − b)(a + b) = 1 × ${2 * n - 1}` }; }
  ],
  geometrie: [
    () => { const a = alea(-7, 7), b = alea(-7, 7), c = alea(-7, 7), d = alea(-7, 7), r = a * c + b * d;
      return { q: `u(${nb(a)} ; ${nb(b)}) et v(${nb(c)} ; ${nb(d)}). Calculer u·v.`, r, e: `xx′ + yy′ = ${nb(r)}` }; },
    () => { const [x, y, z] = [[3, 4, 5], [5, 12, 13], [8, 15, 17]][alea(0, 2)], k = alea(1, 4), a = alea(-5, 5), b = alea(-5, 5);
      return { q: `A(${nb(a)} ; ${nb(b)}) et B(${nb(a + k * x)} ; ${nb(b + k * y)}). Calculer AB.`, r: k * z, e: `√(${k * x}² + ${k * y}²) = ${k * z}` }; }
  ],
  analyse: [
    () => { const a = nonNul(-9, 9), b = nonNul(-5, 5), k = alea(2, 5);
      return { q: `Limite en +∞ de (${coef(a * b)}x² + ${k})/(${coef(b)}x² + 1).`, r: a, e: `Rapport des coefficients dominants : ${nb(a)}` }; },
    () => { const n = alea(2, 9), m = alea(2, 9);
      return { q: `Calculer ln(e<sup>${n}</sup>) + e<sup>ln ${m}</sup>.`, r: n + m, e: `${n} + ${m} = ${n + m}` }; },
    () => { const a = alea(2, 9);
      return { q: `f(x) = sin(${a}x). Calculer f′(0).`, r: a, e: `f′(x) = ${a} cos(${a}x)` }; }
  ],
  arithmetique: [
    () => { const b = alea(5, 13), a = alea(-99, 199), r = ((a % b) + b) % b;
      return { q: `Reste de la division euclidienne de ${nb(a)} par ${b}.`, r, e: `${nb(a)} = ${b} × (${nb((a - r) / b)}) + ${r}` }; },
    () => { const d = alea(2, 15), a = d * alea(2, 15), b = d * alea(2, 15), r = pgcd(a, b);
      return { q: `Calculer PGCD(${a}, ${b}).`, r, e: `Par l'algorithme d'Euclide : ${r}` }; },
    () => { const m = alea(5, 11), a = alea(2, 4), n = alea(10, 60), r = puissanceMod(a, n, m);
      return { q: `Reste de ${a}<sup>${n}</sup> dans la division par ${m}.`, r, e: `${a}<sup>${n}</sup> ≡ ${r} [${m}]. Cherche le cycle des puissances.` }; }
  ],
  complexes: [
    () => { const a = nonNul(-6, 6), b = nonNul(-6, 6), c = nonNul(-6, 6), d = nonNul(-6, 6), r = a * c - b * d;
      return { q: `Partie réelle de (${nb(a)} ${terme(b)}i)(${nb(c)} ${terme(d)}i).`, r: r, e: `ac − bd = ${nb(r)}` }; },
    () => { const a = nonNul(-9, 9), b = nonNul(-9, 9);
      return { q: `|z|² pour z = ${nb(a)} ${terme(b)}i.`, r: a * a + b * b, e: `a² + b² = ${a * a + b * b}` }; }
  ]
});
Object.assign(GENERATEURS, {
  logique: [
    () => { const i = alea(2, 9), a = i + alea(3, 20), b = i + alea(3, 20);
      return { q: `Card A = ${a}, Card B = ${b}, Card(A ∩ B) = ${i}. Card(A ∪ B) ?`, r: a + b - i, e: `${a} + ${b} − ${i} = ${a + b - i}` }; },
    () => { const n = alea(3, 8);
      return { q: `E a ${n} éléments. Nombre de parties de E ?`, r: 2 ** n, e: `2<sup>${n}</sup> = ${2 ** n}` }; },
    () => { const n = alea(20, 90), a = alea(5, n - 5);
      return { q: `E a ${n} éléments et A en a ${a}. Card du complémentaire de A ?`, r: n - a, e: `${n} − ${a} = ${n - a}` }; },
    () => { const n = alea(20, 200), k = alea(3, 9), r = Math.floor(n / k);
      return { q: `Combien d’entiers x de {1, …, ${n}} vérifient « ${k} divise x » ?`, r, e: `Ce sont les multiples ${k}, ${2 * k}, …, ${k * r}.` }; }
  ],
  probabilites: [
    () => { const n = alea(2, 9) * 20, p = [10, 25, 50, 75][alea(0, 3)];
      return { q: `X suit une loi binomiale B(${n} ; ${p / 100}). Espérance de X ?`, r: n * p / 100, e: `np = ${n} × ${p / 100} = ${n * p / 100}` }; },
    () => { const a = alea(2, 9), b = alea(2, 9);
      return { q: `P(A) = ${a / 10}, P<sub>A</sub>(B) = ${b / 10}. Que vaut 100 × P(A ∩ B) ?`, r: a * b, e: `${a / 10} × ${b / 10} = ${a * b / 100}` }; },
    () => { const a = alea(1, 6), b = alea(1, 9 - a);
      return { q: `A et B incompatibles, P(A) = ${a / 10}, P(B) = ${b / 10}. Que vaut 10 × P(A ∪ B) ?`, r: a + b, e: `P(A ∪ B) = ${(a + b) / 10}` }; }
  ]
});
const NOMS_SERIES = { logique: 'Vocabulaire ensembliste et logique', probabilites: 'Probabilités', derivees: 'Dérivées', analyse: 'Limites, ln et trigo', algebre: 'Second degré', geometrie: 'Géométrie', suites: 'Suites', denombrement: 'Dénombrement', arithmetique: 'Arithmétique', complexes: 'Complexes' };
