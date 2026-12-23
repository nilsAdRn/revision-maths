// Exercices générés à l'infini. Chaque générateur renvoie { q, r, e } : énoncé, réponse exacte (entier), explication.
const alea = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nonNul = (a, b) => { let x = 0; while (x === 0) x = alea(a, b); return x; };
const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
const comb = (n, p) => fact(n) / (fact(p) * fact(n - p));
const signe = x => (x < 0 ? '− ' + -x : '+ ' + x);
const nb = x => String(x).replace('-', '−');
const coef = x => (x === 1 ? '' : x === -1 ? '−' : nb(x)); // devant une variable : x plutôt que 1x
const terme = x => (x < 0 ? '− ' : '+ ') + (Math.abs(x) === 1 ? '' : Math.abs(x));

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
    () => { const n = alea(5, 9), p = alea(2, 3), r = fact(n) / fact(n - p);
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
const NOMS_SERIES = { suites: 'Suites', denombrement: 'Dénombrement', derivees: 'Dérivées' };
