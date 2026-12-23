// Grands thèmes → chapitres. Dans "qcm", la PREMIÈRE réponse de c est la bonne (l'ordre est mélangé à l'affichage).
const THEMES_COMBI = [
{
  id: 'suites', groupe: 'Suites et dénombrement', titre: 'Suites numériques', icone: 'u<sub>n</sub>',
  chapitres: [
  {
    id: 'arithmetiques', titre: 'Suites arithmétiques',
    cours: `
<h3>Définition</h3>
<p>Une suite est arithmétique si l'on passe d'un terme au suivant en ajoutant toujours le même nombre r, la <b>raison</b> : u<sub>n+1</sub> = u<sub>n</sub> + r.</p>
<p>Pour le démontrer : calculer u<sub>n+1</sub> − u<sub>n</sub> et vérifier que le résultat ne dépend pas de n.</p>
<h3>Terme général</h3>
<p><b>u<sub>n</sub> = u<sub>0</sub> + nr</b>, et plus généralement u<sub>n</sub> = u<sub>p</sub> + (n − p)r.</p>
<h3>Somme de termes consécutifs</h3>
<p><b>(nombre de termes) × (premier + dernier) / 2</b></p>
<p>En particulier, 1 + 2 + … + n = n(n+1)/2.</p>
<h3>Exemple</h3>
<p>u<sub>0</sub> = 3 et r = 4. Alors u<sub>10</sub> = 3 + 40 = 43. De u<sub>0</sub> à u<sub>10</sub> il y a 11 termes, de somme 11 × (3 + 43)/2 = 253.</p>`,
    resume: `<ul><li>u<sub>n+1</sub> = u<sub>n</sub> + r</li><li>u<sub>n</sub> = u<sub>p</sub> + (n − p)r</li><li>Somme : nb de termes × (premier + dernier)/2</li></ul>`,
    qcm: [
      { q: 'u est arithmétique avec u₃ = 7 et u₇ = 19. Que vaut u₀ ?', c: ['−2', '1', '−5', '3'], e: '4r = 19 − 7 = 12, donc r = 3 et u₀ = 7 − 3×3 = −2.' },
      { q: 'Combien y a-t-il de termes de u₅ à u₂₀ inclus ?', c: ['16', '15', '20', '14'], e: '20 − 5 + 1 = 16.' },
      { q: '1 + 2 + … + 50 vaut :', c: ['1275', '1250', '2550', '1225'], e: '50 × 51 / 2 = 1275.' },
      { q: 'Laquelle de ces suites est arithmétique ?', c: ['uₙ = 5 − 2n', 'uₙ = n²', 'uₙ = 2ⁿ', 'uₙ = 1/(n+1)'], e: 'uₙ₊₁ − uₙ = −2 pour tout n.' }
    ]
  },
  {
    id: 'geometriques', titre: 'Suites géométriques',
    cours: `
<h3>Définition</h3>
<p>Une suite est géométrique si l'on passe d'un terme au suivant en multipliant toujours par le même nombre q, la <b>raison</b> : u<sub>n+1</sub> = q·u<sub>n</sub>.</p>
<h3>Terme général</h3>
<p><b>u<sub>n</sub> = u<sub>0</sub>·q<sup>n</sup></b>, et plus généralement u<sub>n</sub> = u<sub>p</sub>·q<sup>n−p</sup>.</p>
<h3>Somme de termes consécutifs</h3>
<p>Pour q ≠ 1 : <b>premier terme × (1 − q<sup>nb de termes</sup>)/(1 − q)</b>.</p>
<h3>Limite de q<sup>n</sup></h3>
<ul><li>|q| &lt; 1 : limite 0</li><li>q = 1 : limite 1</li><li>q &gt; 1 : limite +∞</li><li>q ≤ −1 : pas de limite</li></ul>
<h3>Exemple</h3>
<p>1 + 1/2 + 1/4 + … + 1/2<sup>n</sup> = (1 − (1/2)<sup>n+1</sup>)/(1 − 1/2) = 2 − 1/2<sup>n</sup>, qui tend vers 2.</p>`,
    resume: `<ul><li>u<sub>n+1</sub> = q·u<sub>n</sub> et u<sub>n</sub> = u<sub>0</sub>q<sup>n</sup></li><li>Somme : premier × (1 − q<sup>nb</sup>)/(1 − q), si q ≠ 1</li><li>|q| &lt; 1 ⇒ q<sup>n</sup> → 0</li></ul>`,
    qcm: [
      { q: 'La somme 1 + 2 + 4 + … + 2¹⁰ vaut :', c: ['2047', '1023', '2048', '1024'], e: 'Il y a 11 termes : 2¹¹ − 1 = 2047.' },
      { q: 'u géométrique, u₁ = 6 et u₃ = 54, raison positive. u₀ vaut :', c: ['2', '3', '1', '18'], e: 'q² = 9, donc q = 3 et u₀ = 6/3 = 2.' },
      { q: 'La limite de (−½)ⁿ est :', c: ['0', '−∞', 'elle n’existe pas', '−½'], e: '|−½| < 1.' },
      { q: 'Laquelle de ces suites tend vers +∞ ?', c: ['1,01ⁿ', '0,99ⁿ', '(−2)ⁿ', '1ⁿ'], e: 'La raison 1,01 est strictement supérieure à 1.' }
    ]
  },
  {
    id: 'arithmetico-geometriques', titre: 'Arithmético-géométriques',
    cours: `
<h3>Définition</h3>
<p>u<sub>n+1</sub> = a·u<sub>n</sub> + b, avec a ≠ 1.</p>
<h3>La méthode en trois étapes</h3>
<ol><li>Chercher le <b>point fixe</b> ℓ tel que ℓ = aℓ + b, soit ℓ = b/(1 − a).</li>
<li>Poser v<sub>n</sub> = u<sub>n</sub> − ℓ et montrer que v<sub>n+1</sub> = a·v<sub>n</sub>.</li>
<li>Conclure : <b>u<sub>n</sub> = ℓ + (u<sub>0</sub> − ℓ)·a<sup>n</sup></b>.</li></ol>
<h3>Exemple</h3>
<p>u<sub>n+1</sub> = ½u<sub>n</sub> + 3, u<sub>0</sub> = 10. Point fixe : ℓ = 6. Donc u<sub>n</sub> = 6 + 4 × (½)<sup>n</sup>, qui tend vers 6.</p>`,
    resume: `<ul><li>Point fixe ℓ = aℓ + b</li><li>v<sub>n</sub> = u<sub>n</sub> − ℓ est géométrique de raison a</li><li>u<sub>n</sub> = ℓ + (u<sub>0</sub> − ℓ)a<sup>n</sup></li></ul>`,
    qcm: [
      { q: 'uₙ₊₁ = ½uₙ + 3 et u₀ = 10. La limite de u est :', c: ['6', '3', '0', '10'], e: 'Le point fixe vérifie ℓ = ℓ/2 + 3, soit ℓ = 6, et |½| < 1.' },
      { q: 'Le point fixe de uₙ₊₁ = 3uₙ − 8 est :', c: ['4', '−4', '8', '2'], e: 'ℓ = 3ℓ − 8 donne ℓ = 4.' },
      { q: 'uₙ₊₁ = 2uₙ + 1 et u₀ = 0. Alors uₙ vaut :', c: ['2ⁿ − 1', '2ⁿ + 1', '2n', '2ⁿ'], e: 'ℓ = −1, donc uₙ = −1 + (0 + 1)·2ⁿ.' }
    ]
  },
  {
    id: 'recurrence', titre: 'Variations et récurrence',
    cours: `
<h3>Étudier les variations</h3>
<ul><li>Étudier le signe de u<sub>n+1</sub> − u<sub>n</sub>.</li>
<li>Si tous les termes sont strictement positifs, comparer u<sub>n+1</sub>/u<sub>n</sub> à 1.</li>
<li>Si u<sub>n</sub> = f(n) avec f croissante sur [0 ; +∞[, alors u est croissante.</li></ul>
<h3>Démontrer par récurrence</h3>
<ol><li><b>Initialisation</b> : vérifier P(n<sub>0</sub>).</li>
<li><b>Hérédité</b> : supposer P(n) pour un n ≥ n<sub>0</sub> fixé, puis démontrer P(n+1).</li>
<li><b>Conclusion</b> : P(n) est vraie pour tout n ≥ n<sub>0</sub>.</li></ol>
<h3>Exemple</h3>
<p>u<sub>0</sub> = 1, u<sub>n+1</sub> = √(2 + u<sub>n</sub>). Montrons que 0 ≤ u<sub>n</sub> ≤ 2. C'est vrai pour n = 0. Si 0 ≤ u<sub>n</sub> ≤ 2, alors 2 ≤ 2 + u<sub>n</sub> ≤ 4, donc √2 ≤ u<sub>n+1</sub> ≤ 2.</p>`,
    resume: `<ul><li>Variations : signe de u<sub>n+1</sub> − u<sub>n</sub></li><li>Récurrence : initialisation, hérédité, conclusion</li></ul>`,
    qcm: [
      { q: 'uₙ = n² − 4n. La suite est croissante à partir du rang :', c: ['2', '0', '4', '5'], e: 'uₙ₊₁ − uₙ = 2n − 3, positif dès n = 2.' },
      { q: 'Dans l’hérédité d’une récurrence, on suppose :', c: ['P(n) pour un n fixé', 'P(n) pour tout n', 'P(n+1)', 'seulement P(0)'], e: 'Supposer P(n) pour tout n reviendrait à supposer ce qu’on veut démontrer.' },
      { q: 'Si l’hérédité est vraie mais pas l’initialisation :', c: ['on ne peut rien conclure', 'P(n) est vraie pour tout n', 'P(n) est fausse pour tout n', 'P(n) est vraie pour n ≥ 1'], e: 'L’initialisation est indispensable.' }
    ]
  },
  {
    id: 'limites', titre: 'Limites et convergence',
    cours: `
<h3>Vocabulaire</h3>
<p>Une suite <b>converge</b> si elle a une limite finie. Sinon elle <b>diverge</b> (limite infinie ou pas de limite).</p>
<h3>Comparaison et gendarmes</h3>
<ul><li>Si u<sub>n</sub> ≥ v<sub>n</sub> et v<sub>n</sub> → +∞, alors u<sub>n</sub> → +∞.</li>
<li>Si v<sub>n</sub> ≤ u<sub>n</sub> ≤ w<sub>n</sub> et v, w tendent vers ℓ, alors u<sub>n</sub> → ℓ.</li></ul>
<h3>Suites monotones</h3>
<ul><li>Croissante et majorée ⇒ converge.</li><li>Décroissante et minorée ⇒ converge.</li><li>Croissante et non majorée ⇒ tend vers +∞.</li></ul>
<h3>Suites u<sub>n+1</sub> = f(u<sub>n</sub>)</h3>
<p>Si u converge vers ℓ et si f est continue en ℓ, alors <b>f(ℓ) = ℓ</b>.</p>
<h3>Exemple</h3>
<p>(−1)<sup>n</sup>/n est comprise entre −1/n et 1/n : elle tend vers 0.</p>`,
    resume: `<ul><li>Gendarmes et comparaison</li><li>Croissante et majorée ⇒ converge (le majorant n'est pas forcément la limite)</li><li>Limite d'une suite récurrente : f(ℓ) = ℓ</li></ul>`,
    qcm: [
      { q: 'Une suite croissante et majorée par 5 :', c: ['converge vers une limite ≤ 5', 'converge vers 5', 'peut diverger vers +∞', 'est constante à partir d’un rang'], e: 'Elle converge, mais 5 n’est qu’un majorant.' },
      { q: 'La suite de terme général (−1)ⁿ/n (n ≥ 1) :', c: ['converge vers 0', 'n’a pas de limite', 'est décroissante', 'converge vers 1'], e: '−1/n ≤ uₙ ≤ 1/n : théorème des gendarmes.' },
      { q: 'Si uₙ → +∞, alors :', c: ['u n’est pas majorée', 'u est croissante à partir d’un rang', 'uₙ₊₁ − uₙ → +∞', 'u est positive pour tout n'], e: 'n + 2(−1)ⁿ tend vers +∞ sans être monotone.' }
    ]
  }]
},
{
  id: 'denombrement', groupe: 'Suites et dénombrement', titre: 'Dénombrement', icone: 'C',
  chapitres: [
  {
    id: 'principes', titre: 'Les principes de comptage',
    cours: `
<h3>Principe additif</h3>
<p>Si les cas sont <b>disjoints</b> (« ou »), on additionne.</p>
<h3>Principe multiplicatif</h3>
<p>Pour des choix <b>successifs</b> (« et puis »), on multiplie.</p>
<h3>Le complémentaire</h3>
<p>Pour « au moins un », compter tous les cas et retirer ceux où il n'y en a aucun.</p>
<h3>Exemple</h3>
<p>3 entrées et 4 plats : 3 × 4 = 12 menus « entrée et plat ». Choisir une seule chose, entrée ou plat : 3 + 4 = 7 choix.</p>`,
    resume: `<ul><li>« ou » (cas disjoints) : +</li><li>« et puis » : ×</li><li>« au moins un » : total − aucun</li></ul>`,
    qcm: [
      { q: '5 chemises et 3 pantalons. Combien de tenues (une chemise et un pantalon) ?', c: ['15', '8', '125', '53'], e: '5 × 3 = 15.' },
      { q: 'On choisit un seul livre parmi 4 romans ou 6 BD. Combien de choix ?', c: ['10', '24', '6', '4'], e: 'Cas disjoints : 4 + 6 = 10.' },
      { q: 'On lance 3 fois un dé. Nombre de résultats avec au moins un 6 :', c: ['91', '108', '125', '75'], e: '6³ − 5³ = 216 − 125 = 91.' }
    ]
  },
  {
    id: 'listes', titre: 'Listes, arrangements, permutations',
    cours: `
<h3>Listes (p-uplets)</h3>
<p>L'ordre compte, les répétitions sont permises : <b>n<sup>p</sup></b>.</p>
<p>Conséquence : un ensemble à n éléments a 2<sup>n</sup> parties.</p>
<h3>Arrangements</h3>
<p>L'ordre compte, sans répétition : <b>n(n−1)…(n−p+1) = n!/(n−p)!</b></p>
<h3>Permutations</h3>
<p>Ranger les n éléments : <b>n!</b> façons. Convention : 0! = 1.</p>
<p>Avec des lettres répétées, diviser par la factorielle de chaque répétition.</p>
<h3>Exemple</h3>
<p>Un podium de 3 parmi 8 coureurs : 8 × 7 × 6 = 336.</p>`,
    resume: `<ul><li>Avec répétition : n<sup>p</sup></li><li>Sans répétition : n!/(n−p)!</li><li>Tout ranger : n!</li></ul>`,
    qcm: [
      { q: 'Combien de codes de 4 chiffres (répétitions permises) ?', c: ['10 000', '5040', '210', '40'], e: '10⁴ = 10 000.' },
      { q: 'Combien d’anagrammes a le mot ANANAS ?', c: ['60', '720', '120', '30'], e: '6!/(3!·2!) = 60 (trois A, deux N).' },
      { q: 'De combien de façons ranger 5 livres sur une étagère ?', c: ['120', '25', '3125', '10'], e: '5! = 120.' },
      { q: 'Nombre de parties d’un ensemble à 6 éléments :', c: ['64', '36', '720', '12'], e: '2⁶ = 64.' }
    ]
  },
  {
    id: 'combinaisons', titre: 'Combinaisons et triangle de Pascal',
    cours: `
<h3>Combinaisons</h3>
<p>L'ordre ne compte pas, sans répétition : <b>C(n,p) = n!/(p!(n−p)!)</b></p>
<h3>Propriétés</h3>
<ul><li>C(n,0) = C(n,n) = 1 et C(n,1) = n</li><li>Symétrie : C(n,p) = C(n,n−p)</li><li>Pascal : C(n,p) = C(n−1,p−1) + C(n−1,p)</li></ul>
<h3>Triangle de Pascal</h3>
<p>1<br>1 &nbsp;1<br>1 &nbsp;2 &nbsp;1<br>1 &nbsp;3 &nbsp;3 &nbsp;1<br>1 &nbsp;4 &nbsp;6 &nbsp;4 &nbsp;1<br>1 &nbsp;5 &nbsp;10 &nbsp;10 &nbsp;5 &nbsp;1</p>
<h3>Exemple</h3>
<p>Choisir 2 délégués parmi 30 : C(30,2) = 30 × 29 / 2 = 435.</p>`,
    resume: `<ul><li>Sans ordre : C(n,p) = n!/(p!(n−p)!)</li><li>C(n,p) = C(n,n−p)</li><li>Pascal : C(n,p) = C(n−1,p−1) + C(n−1,p)</li></ul>`,
    qcm: [
      { q: 'Dans un groupe de 10, combien d’équipes de 3 ?', c: ['120', '720', '30', '1000'], e: 'L’ordre ne compte pas : C(10,3) = 120.' },
      { q: 'C(20,18) vaut :', c: ['190', '380', '20', '360'], e: 'C(20,18) = C(20,2) = 190.' },
      { q: 'C(7,3) + C(7,4) vaut :', c: ['C(8,4)', 'C(14,7)', 'C(8,3) + 1', 'C(7,7)'], e: 'Formule de Pascal : C(7,3) + C(7,4) = C(8,4).' }
    ]
  },
  {
    id: 'binome', titre: 'Binôme de Newton',
    cours: `
<h3>La formule</h3>
<p><b>(a+b)<sup>n</sup> = Σ C(n,k)·a<sup>k</sup>·b<sup>n−k</sup></b>, pour k allant de 0 à n.</p>
<h3>Cas particuliers</h3>
<ul><li>a = b = 1 : la somme des C(n,k) vaut 2<sup>n</sup>.</li><li>a = −1, b = 1 (n ≥ 1) : la somme alternée des C(n,k) vaut 0.</li></ul>
<h3>Exemple</h3>
<p>(1 + x)<sup>4</sup> = 1 + 4x + 6x² + 4x³ + x⁴.</p>`,
    resume: `<ul><li>(a+b)<sup>n</sup> = Σ C(n,k)a<sup>k</sup>b<sup>n−k</sup></li><li>Σ C(n,k) = 2<sup>n</sup></li></ul>`,
    qcm: [
      { q: 'Le coefficient de x² dans (1 + 2x)⁵ est :', c: ['40', '10', '20', '80'], e: 'C(5,2)·2² = 10 × 4 = 40.' },
      { q: 'C(n,0) + C(n,1) + … + C(n,n) vaut :', c: ['2ⁿ', 'n!', 'n²', '2n'], e: 'Binôme de Newton avec a = b = 1.' },
      { q: 'Le coefficient de x³ dans (x − 1)⁴ est :', c: ['−4', '4', '6', '−6'], e: 'C(4,3)·(−1)¹ = −4.' }
    ]
  }]
}
];

const THEMES = [...THEMES_BASES, ...THEMES_COMBI, ...THEMES_ANALYSE, ...THEMES_EXPERT];
