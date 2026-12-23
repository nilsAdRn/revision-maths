// Cours, résumés et QCM. Dans chaque question, "a" est l'indice (à partir de 0) de la bonne réponse.
const CHAPITRES = [
  {
    id: 'suites',
    titre: 'Suites numériques',
    cours: `
<h3>1. Suites arithmétiques</h3>
<p>u<sub>n+1</sub> = u<sub>n</sub> + r. Alors <b>u<sub>n</sub> = u<sub>0</sub> + nr</b> et, plus généralement, u<sub>n</sub> = u<sub>p</sub> + (n − p)r.</p>
<p>Somme de termes consécutifs : (nombre de termes) × (premier + dernier) / 2.<br>En particulier 1 + 2 + … + n = n(n+1)/2.</p>
<h3>2. Suites géométriques</h3>
<p>u<sub>n+1</sub> = q·u<sub>n</sub>. Alors <b>u<sub>n</sub> = u<sub>0</sub>·q<sup>n</sup></b>.</p>
<p>Pour q ≠ 1 : 1 + q + … + q<sup>n</sup> = (1 − q<sup>n+1</sup>)/(1 − q).</p>
<p>Limite de q<sup>n</sup> : 0 si |q| &lt; 1 ; 1 si q = 1 ; +∞ si q &gt; 1 ; pas de limite si q ≤ −1.</p>
<h3>3. Arithmético-géométriques</h3>
<p>u<sub>n+1</sub> = a·u<sub>n</sub> + b avec a ≠ 1. Méthode :</p>
<ol><li>chercher le point fixe ℓ tel que ℓ = aℓ + b ;</li><li>poser v<sub>n</sub> = u<sub>n</sub> − ℓ, qui est géométrique de raison a ;</li><li>conclure : u<sub>n</sub> = ℓ + (u<sub>0</sub> − ℓ)·a<sup>n</sup>.</li></ol>
<h3>4. Variations</h3>
<p>Étudier le signe de u<sub>n+1</sub> − u<sub>n</sub>, ou comparer u<sub>n+1</sub>/u<sub>n</sub> à 1 si tous les termes sont strictement positifs.</p>
<h3>5. Limites et convergence</h3>
<ul><li>Théorème des gendarmes et théorèmes de comparaison.</li>
<li>Toute suite croissante et majorée converge ; toute suite décroissante et minorée converge.</li>
<li>Si u<sub>n+1</sub> = f(u<sub>n</sub>), u converge vers ℓ et f est continue en ℓ, alors f(ℓ) = ℓ.</li></ul>
<h3>6. Récurrence</h3>
<p>Initialisation, hérédité (on suppose P(n), on démontre P(n+1)), conclusion. Les deux premières étapes sont indispensables.</p>`,
    resume: `
<ul><li>Arithmétique : u<sub>n</sub> = u<sub>0</sub> + nr.</li>
<li>Géométrique : u<sub>n</sub> = u<sub>0</sub>q<sup>n</sup>.</li>
<li>Somme géométrique : premier terme × (1 − q<sup>nb de termes</sup>)/(1 − q).</li>
<li>u<sub>n+1</sub> = au<sub>n</sub> + b : point fixe, puis suite géométrique.</li>
<li>Croissante et majorée ⇒ converge (mais le majorant n'est pas forcément la limite).</li></ul>`,
    qcm: [
      { q: 'u est arithmétique avec u₃ = 7 et u₇ = 19. Que vaut u₀ ?', c: ['−2', '1', '−5', '3'], a: 0, e: '4r = 19 − 7 = 12, donc r = 3 et u₀ = 7 − 3×3 = −2.' },
      { q: 'La somme 1 + 2 + 4 + … + 2¹⁰ vaut :', c: ['1023', '2047', '2048', '1024'], a: 1, e: 'Il y a 11 termes : 2¹¹ − 1 = 2047.' },
      { q: 'uₙ₊₁ = ½uₙ + 3 et u₀ = 10. La limite de u est :', c: ['3', '0', '6', '10'], a: 2, e: 'Le point fixe vérifie ℓ = ℓ/2 + 3, soit ℓ = 6, et |½| < 1.' },
      { q: 'Une suite croissante et majorée par 5 :', c: ['converge vers 5', 'converge vers une limite ≤ 5', 'peut diverger vers +∞', 'est forcément constante à partir d’un rang'], a: 1, e: 'Elle converge, mais 5 n’est qu’un majorant.' },
      { q: 'La suite de terme général (−1)ⁿ/n (n ≥ 1) :', c: ['n’a pas de limite', 'est décroissante', 'converge vers 0', 'converge vers 1'], a: 2, e: '−1/n ≤ uₙ ≤ 1/n : théorème des gendarmes.' },
      { q: 'Si uₙ → +∞, alors :', c: ['u est croissante à partir d’un rang', 'u n’est pas majorée', 'uₙ₊₁ − uₙ → +∞', 'u est positive pour tout n'], a: 1, e: 'Contre-exemple à la première : n + 2(−1)ⁿ tend vers +∞ sans être monotone.' }
    ]
  },
  {
    id: 'denombrement',
    titre: 'Combinatoire et dénombrement',
    cours: `
<h3>1. Les deux principes</h3>
<p><b>Additif</b> : si les cas sont disjoints (« ou »), on additionne.<br><b>Multiplicatif</b> : pour des choix successifs (« et puis »), on multiplie.</p>
<h3>2. Listes (p-uplets)</h3>
<p>L'ordre compte et les répétitions sont permises : <b>n<sup>p</sup></b> listes de p éléments parmi n.</p>
<p>Un ensemble à n éléments possède 2<sup>n</sup> parties.</p>
<h3>3. Arrangements et permutations</h3>
<p>L'ordre compte, sans répétition : <b>n(n−1)…(n−p+1) = n!/(n−p)!</b></p>
<p>Permutations des n éléments : n!. Convention : 0! = 1.</p>
<h3>4. Combinaisons</h3>
<p>L'ordre ne compte pas, sans répétition : <b>C(n,p) = n! / (p!(n−p)!)</b></p>
<ul><li>C(n,p) = C(n,n−p)</li><li>Pascal : C(n,p) = C(n−1,p−1) + C(n−1,p)</li></ul>
<h3>5. Binôme de Newton</h3>
<p>(a+b)<sup>n</sup> = Σ C(n,k)·a<sup>k</sup>·b<sup>n−k</sup>, pour k de 0 à n.</p>
<p>Avec a = b = 1 : la somme des C(n,k) vaut 2<sup>n</sup>.</p>
<h3>6. Réflexes</h3>
<ul><li>« Au moins un » : compter le complémentaire (total − aucun).</li>
<li>Anagrammes avec lettres répétées : diviser par les factorielles des répétitions.</li></ul>`,
    resume: `
<table><tr><th></th><th>Répétition</th><th>Sans répétition</th></tr>
<tr><th>Ordre</th><td>n<sup>p</sup></td><td>n!/(n−p)!</td></tr>
<tr><th>Sans ordre</th><td>hors liste</td><td>C(n,p)</td></tr></table>
<ul><li>« Au moins un » ⇒ complémentaire.</li><li>Σ C(n,k) = 2<sup>n</sup>.</li></ul>`,
    qcm: [
      { q: 'Combien de codes de 4 chiffres (répétitions permises) ?', c: ['5040', '10 000', '210', '40'], a: 1, e: '10⁴ = 10 000.' },
      { q: 'Combien d’anagrammes a le mot ANANAS ?', c: ['720', '120', '60', '30'], a: 2, e: '6!/(3!·2!) = 720/12 = 60 (trois A, deux N).' },
      { q: 'Dans un groupe de 10, combien d’équipes de 3 ?', c: ['720', '120', '30', '1000'], a: 1, e: 'L’ordre ne compte pas : C(10,3) = 120.' },
      { q: 'On lance 3 fois un dé. Nombre de résultats avec au moins un 6 :', c: ['91', '108', '125', '75'], a: 0, e: '6³ − 5³ = 216 − 125 = 91.' },
      { q: 'Le coefficient de x² dans (1 + 2x)⁵ est :', c: ['10', '20', '40', '80'], a: 2, e: 'C(5,2)·2² = 10 × 4 = 40.' },
      { q: 'C(n,0) + C(n,1) + … + C(n,n) vaut :', c: ['n!', 'n²', '2ⁿ', '2n'], a: 2, e: 'Binôme de Newton avec a = b = 1.' }
    ]
  }
];
