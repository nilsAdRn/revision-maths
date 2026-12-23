// Analyse de Terminale et compléments de l'option maths expertes.
const ANALYSE = 'Analyse de Terminale';
const EXPERT = 'Option maths expertes';

const THEMES_ANALYSE = [
T('limites', ANALYSE, 'Limites et dérivation', 'lim', [
C('limites-fonctions', 'Limites et asymptotes', `
<h3>Formes indéterminées</h3><p>∞ − ∞, 0 × ∞, ∞/∞, 0/0 : il faut transformer l'expression.</p>
<h3>Méthodes</h3><ul><li>Mettre le terme dominant en facteur.</li><li>Multiplier par la quantité conjuguée (racines).</li><li>Comparaison, gendarmes, composition.</li></ul>
<h3>Asymptotes</h3><ul><li>f(x) → ℓ en ±∞ : asymptote horizontale y = ℓ.</li><li>f(x) → ±∞ en a : asymptote verticale x = a.</li></ul>`,
['Factoriser le terme dominant', 'Limite finie à l’infini ⇒ asymptote horizontale', 'Limite infinie en a ⇒ asymptote verticale'],
[['La limite en +∞ de (3x² + 1)/(x² − x) est :', ['3', '0', '+∞', '1'], 'Rapport des termes dominants.'],
 ['La limite en +∞ de √(x² + x) − x est :', ['1/2', '0', '+∞', '1'], 'Avec le conjugué : x/(√(x²+x) + x) → ½.'],
 ['La courbe de 1/(x − 4) admet comme asymptote verticale :', ['x = 4', 'y = 4', 'x = 0', 'x = −4'], 'La limite est infinie en 4.']]),
C('croissances', 'Croissances comparées', `
<h3>En +∞</h3><p>e<sup>x</sup>/x<sup>n</sup> → +∞ et ln(x)/x<sup>n</sup> → 0 (n ≥ 1).</p>
<h3>En −∞ et en 0</h3><p>x<sup>n</sup>e<sup>x</sup> → 0 en −∞. x<sup>n</sup>ln(x) → 0 en 0⁺.</p>
<h3>Idée</h3><p>L'exponentielle l'emporte sur les puissances, qui l'emportent sur le logarithme.</p>
<h3>Limites de référence</h3><p>(e<sup>x</sup> − 1)/x → 1, ln(1 + x)/x → 1 et sin(x)/x → 1 en 0.</p>`,
['exp ≫ puissances ≫ ln', 'x·ln x → 0 en 0⁺', '(e^x − 1)/x → 1'],
[['La limite en +∞ de e^x − x¹⁰⁰ est :', ['+∞', '−∞', '0', '1'], 'x¹⁰⁰(e^x/x¹⁰⁰ − 1).'],
 ['La limite en −∞ de x²e^x est :', ['0', '+∞', '−∞', '1'], 'Croissances comparées.'],
 ['La limite en 0⁺ de x ln x est :', ['0', '−∞', '1', '+∞'], 'La puissance l’emporte.']]),
C('derivation-composee', 'Compléments sur la dérivation', `
<h3>Fonction composée</h3><p><b>(v ∘ u)′ = u′ × v′(u)</b>.</p>
<ul><li>(u<sup>n</sup>)′ = n u′u<sup>n−1</sup></li><li>(√u)′ = u′/(2√u)</li><li>(e<sup>u</sup>)′ = u′e<sup>u</sup></li><li>(ln u)′ = u′/u</li></ul>
<h3>Valeurs intermédiaires</h3><p>Si f est continue sur [a ; b], elle prend toute valeur comprise entre f(a) et f(b). Si elle est de plus strictement monotone, la solution de f(x) = k est <b>unique</b>.</p>`,
['(v∘u)′ = u′ × v′(u)', 'Continue + strictement monotone ⇒ solution unique'],
[['La dérivée de (2x + 1)⁵ est :', ['10(2x+1)⁴', '5(2x+1)⁴', '2(2x+1)⁴', '10(2x+1)⁵'], 'n u′ uⁿ⁻¹.'],
 ['La dérivée de √(x² + 1) est :', ['x/√(x²+1)', '1/(2√(x²+1))', '2x/√(x²+1)', '√(2x)'], 'u′/(2√u).'],
 ['L’équation x³ + x = 1 a, dans ℝ :', ['exactement une solution', 'aucune solution', 'trois solutions', 'deux solutions'], 'La fonction est continue, strictement croissante, de −∞ à +∞.']]),
C('convexite', 'Convexité et études de fonctions', `
<h3>Définition</h3><p>f est <b>convexe</b> si sa courbe est sous ses cordes (et au-dessus de ses tangentes) ; concave dans le cas contraire.</p>
<h3>Critères</h3><p>Pour f deux fois dérivable : convexe ⇔ f′ croissante ⇔ f″ ≥ 0.</p>
<h3>Point d'inflexion</h3><p>f″ s'annule <b>en changeant de signe</b> ; la courbe traverse sa tangente.</p>
<h3>Plan d'étude</h3><p>Domaine, limites, dérivée, tableau de variations, convexité si demandée.</p>`,
['Convexe ⇔ f″ ≥ 0', 'Convexe ⇒ au-dessus des tangentes', 'Inflexion : f″ change de signe'],
[['La fonction x ↦ x³ a un point d’inflexion en :', ['0', '1', '−1', 'aucun point'], 'f″(x) = 6x change de signe en 0.'],
 ['Comme exp est convexe, pour tout réel x :', ['e^x ≥ 1 + x', 'e^x ≤ 1 + x', 'e^x ≥ 2x + 1', 'e^x ≤ ex'], 'La courbe est au-dessus de sa tangente en 0.'],
 ['ln est, sur ]0 ; +∞[ :', ['concave', 'convexe', 'ni l’un ni l’autre', 'convexe puis concave'], 'ln″(x) = −1/x² < 0.']])
]),
T('logarithme', ANALYSE, 'Logarithme népérien', 'ln', [
C('ln-algebre', 'Propriétés et équations', `
<h3>Définition</h3><p>Pour x &gt; 0, ln x est le réel y tel que e<sup>y</sup> = x. ln 1 = 0, ln e = 1.</p>
<h3>Règles (a, b &gt; 0)</h3>
<p>ln(ab) = ln a + ln b ; ln(a/b) = ln a − ln b ; ln(a<sup>n</sup>) = n ln a ; ln √a = ½ ln a.</p>
<h3>Équations et inéquations</h3><p>ln est strictement croissante. Toujours <b>commencer par le domaine</b>.</p>
<h3>Exposant inconnu</h3><p>q<sup>n</sup> &lt; s avec 0 &lt; q &lt; 1 : n &gt; ln s / ln q (le sens change car ln q &lt; 0).</p>`,
['ln(ab) = ln a + ln b', 'ln(a^n) = n ln a', 'Vérifier le domaine avant de résoudre'],
[['ln 8 − ln 2 est égal à :', ['2 ln 2', 'ln 6', 'ln 8 / ln 2', '4'], 'ln(8/2) = ln 4 = 2 ln 2.'],
 ['La solution de ln(x − 1) = 0 est :', ['2', '1', '0', 'e + 1'], 'x − 1 = 1.'],
 ['Le plus petit entier n tel que (1/2)^n < 0,001 est :', ['10', '9', '500', '11'], '2¹⁰ = 1024 > 1000.']]),
C('ln-fonction', 'Étude de la fonction ln', `
<h3>Variations et limites</h3><p>ln est définie sur ]0 ; +∞[, dérivée 1/x, strictement croissante, concave. Limite −∞ en 0⁺ et +∞ en +∞.</p>
<h3>Composée</h3><p>(ln u)′ = u′/u, avec u &gt; 0.</p>
<h3>Inégalité classique</h3><p>Pour tout x &gt; 0 : ln x ≤ x − 1.</p>`,
['(ln u)′ = u′/u', 'ln x ≤ x − 1', 'ln x < 0 sur ]0 ; 1['],
[['La dérivée de ln(x² + 1) est :', ['2x/(x²+1)', '1/(x²+1)', '2x ln(x²+1)', '1/(2x)'], 'u′/u.'],
 ['La dérivée de x ln x − x est :', ['ln x', '1/x − 1', 'ln x − 1', 'ln x + 1'], 'ln x + 1 − 1.'],
 ['ln x est négatif pour :', ['0 < x < 1', 'x < 0', 'x > 1', '0 < x < e'], 'ln est croissante et ln 1 = 0.']])
]),
T('trigonometrie', ANALYSE, 'Sinus et cosinus', 'π', [
C('cercle', 'Cercle trigonométrique', `
<h3>Valeurs à connaître</h3>
<table><tr><th>x</th><th>0</th><th>π/6</th><th>π/4</th><th>π/3</th><th>π/2</th></tr><tr><th>cos</th><td>1</td><td>√3/2</td><td>√2/2</td><td>1/2</td><td>0</td></tr><tr><th>sin</th><td>0</td><td>1/2</td><td>√2/2</td><td>√3/2</td><td>1</td></tr></table>
<h3>Relations</h3><p>cos²x + sin²x = 1. cos(−x) = cos x ; sin(−x) = −sin x ; cos(π − x) = −cos x ; sin(π − x) = sin x ; cos(π/2 − x) = sin x.</p>
<h3>Équations</h3><ul><li>cos x = cos a ⇔ x = ±a + 2kπ</li><li>sin x = sin a ⇔ x = a + 2kπ ou x = π − a + 2kπ</li></ul>`,
['cos² + sin² = 1', 'cos paire, sin impaire', 'cos x = cos a ⇔ x = ±a + 2kπ'],
[['cos(2π/3) vaut :', ['−1/2', '1/2', '−√3/2', '√3/2'], 'cos(π − π/3) = −cos(π/3).'],
 ['Dans [0 ; 2π[, l’équation sin x = 1/2 a pour solutions :', ['π/6 et 5π/6', 'π/3 et 2π/3', 'π/6 et 11π/6', 'π/6 seulement'], 'x = a ou π − a.'],
 ['Si sin x = 3/5 avec x dans [π/2 ; π], cos x vaut :', ['−4/5', '4/5', '2/5', '−2/5'], 'cos² x = 16/25 et cos x ≤ 0.']]),
C('fonctions-trigo', 'Les fonctions sin et cos', `
<h3>Dérivées</h3><p>sin′ = cos ; cos′ = −sin. (sin u)′ = u′cos u ; (cos u)′ = −u′ sin u.</p>
<h3>Périodicité</h3><p>sin et cos ont pour période 2π ; x ↦ cos(ax) a pour période 2π/|a|.</p>
<h3>Formules d'addition</h3><p>cos(a+b) = cos a cos b − sin a sin b.<br>sin(a+b) = sin a cos b + cos a sin b.</p>
<p>cos 2x = 2cos²x − 1 = 1 − 2sin²x ; sin 2x = 2 sin x cos x.</p>`,
['cos′ = −sin', 'Période de cos(ax) : 2π/|a|', 'sin 2x = 2 sin x cos x'],
[['La dérivée de cos(3x) est :', ['−3 sin(3x)', '3 sin(3x)', '−sin(3x)', '3 cos(3x)'], '−u′ sin u.'],
 ['La période de x ↦ sin(4x) est :', ['π/2', '8π', '4π', 'π/4'], '2π/4.'],
 ['La limite en 0 de sin(x)/x est :', ['1', '0', '+∞', 'elle n’existe pas'], 'C’est le nombre dérivé de sin en 0.']])
])
];

const THEMES_EXPERT = [
T('arithmetique', EXPERT, 'Arithmétique', '≡', [
C('divisibilite', 'Divisibilité et division euclidienne', `
<h3>Divisibilité</h3><p>b divise a s'il existe un entier k tel que a = kb. Si d divise a et b, alors d divise toute combinaison au + bv.</p>
<h3>Division euclidienne</h3><p>Pour b &gt; 0 : a = bq + r avec <b>0 ≤ r &lt; b</b>, de façon unique.</p>
<h3>Exemple</h3><p>−17 = 5 × (−4) + 3 : le reste est 3, pas −2.</p>`,
['a = bq + r, 0 ≤ r < b', 'd | a et d | b ⇒ d | au + bv'],
[['Le reste de la division euclidienne de −23 par 7 est :', ['5', '−2', '2', '−5'], '−23 = 7 × (−4) + 5.'],
 ['Si d divise n et n + 1, alors d divise :', ['1', 'n', '2', 'n² seulement'], 'Il divise la différence.'],
 ['Les entiers naturels n tels que n divise n + 6 sont :', ['1, 2, 3 et 6', '2 et 3', '6 seulement', '0 et 6'], 'n divise n + 6 ⇔ n divise 6.']]),
C('congruences', 'Congruences', `
<h3>Définition</h3><p>a ≡ b [n] signifie que n divise a − b.</p>
<h3>Compatibilité</h3><p>On peut additionner, multiplier et élever à une puissance. On ne peut pas diviser sans précaution.</p>
<h3>Méthode pour une grande puissance</h3><p>Chercher une puissance congrue à 1 ou −1. Exemple : 2³ ≡ 1 [7], donc 2<sup>100</sup> = (2³)<sup>33</sup> × 2 ≡ 2 [7].</p>`,
['a ≡ b [n] ⇔ n | a − b', 'Compatibles avec +, ×, puissances', 'Chercher une puissance ≡ ±1'],
[['Le reste de 3¹⁰⁰ dans la division par 8 est :', ['1', '3', '0', '7'], '3² ≡ 1 [8].'],
 ['Le dernier chiffre de 7²⁰²⁴ est :', ['1', '7', '9', '3'], 'Cycle 7, 9, 3, 1 de longueur 4.'],
 ['2x ≡ 2y [6] entraîne :', ['x ≡ y [3]', 'x ≡ y [6]', 'x = y', 'x ≡ y [12]'], '6 divise 2(x − y), donc 3 divise x − y.']]),
C('pgcd', 'PGCD, Bézout et Gauss', `
<h3>Algorithme d'Euclide</h3><p>PGCD(a, b) = PGCD(b, r). Le dernier reste non nul est le PGCD.</p>
<h3>Bézout</h3><p>a et b sont premiers entre eux ⇔ il existe u, v entiers tels que <b>au + bv = 1</b>. L'équation ax + by = c a des solutions ⇔ PGCD(a, b) divise c.</p>
<h3>Gauss</h3><p>Si a divise bc et si a est premier avec b, alors a divise c.</p>`,
['Euclide : PGCD(a,b) = PGCD(b,r)', 'Bézout : au + bv = 1', 'Gauss : a | bc et PGCD(a,b) = 1 ⇒ a | c'],
[['PGCD(84, 36) vaut :', ['12', '6', '4', '18'], '84 = 2×36 + 12 et 36 = 3×12.'],
 ['L’équation 6x + 9y = 5 a, dans les entiers :', ['aucune solution', 'une seule solution', 'une infinité de solutions', 'deux solutions'], 'PGCD(6, 9) = 3 ne divise pas 5.'],
 ['Les solutions entières de 3x = 5y sont :', ['x = 5k, y = 3k', 'x = 3k, y = 5k', 'x = 5, y = 3 seulement', 'x = y = 0 seulement'], 'Théorème de Gauss.']]),
C('premiers', 'Nombres premiers', `
<h3>Définition</h3><p>Un entier ≥ 2 est premier s'il n'a que deux diviseurs positifs : 1 et lui-même. Il y en a une infinité.</p>
<h3>Test</h3><p>n ≥ 2 est premier s'il n'est divisible par aucun premier ≤ √n.</p>
<h3>Décomposition</h3><p>Tout entier ≥ 2 s'écrit de façon unique p<sub>1</sub><sup>a1</sup>…p<sub>k</sub><sup>ak</sup>. Son nombre de diviseurs positifs est <b>(a1+1)…(ak+1)</b>.</p>
<h3>Petit théorème de Fermat</h3><p>Si p est premier et ne divise pas a : a<sup>p−1</sup> ≡ 1 [p].</p>`,
['Tester les premiers ≤ √n', 'Nombre de diviseurs : produit des (exposant + 1)', 'Fermat : a^(p−1) ≡ 1 [p]'],
[['Le nombre de diviseurs positifs de 72 est :', ['12', '6', '8', '10'], '72 = 2³×3², donc 4 × 3.'],
 ['Lequel est premier ?', ['97', '91', '87', '51'], '91 = 7×13, 87 = 3×29, 51 = 3×17.'],
 ['Le reste de 2¹⁰ dans la division par 11 est :', ['1', '2', '10', '0'], 'Petit théorème de Fermat.']])
]),
T('complexes', EXPERT, 'Nombres complexes', 'i', [
C('algebrique', 'Forme algébrique', `
<h3>Définition</h3><p>z = a + ib avec a, b réels et <b>i² = −1</b>. a est la partie réelle, b la partie imaginaire.</p>
<h3>Conjugué et module</h3><p>Le conjugué de z est a − ib. |z| = √(a² + b²) et z × conjugué = |z|².</p>
<h3>Quotient</h3><p>Multiplier en haut et en bas par le conjugué du dénominateur.</p>`,
['i² = −1', 'z × conj(z) = |z|²', 'Quotient : multiplier par le conjugué'],
[['(2 + i)(3 − i) est égal à :', ['7 + i', '5 + i', '6 − i', '7 − i'], '6 − 2i + 3i + 1.'],
 ['1/(1 + i) est égal à :', ['(1 − i)/2', '1 − i', '(1 + i)/2', '−i'], '(1 − i)/((1+i)(1−i)).'],
 ['i²⁰²³ vaut :', ['−i', 'i', '1', '−1'], '2023 = 4×505 + 3.']]),
C('trigonometrique', 'Module, argument et trigonométrie', `
<h3>Forme trigonométrique</h3><p>z = r(cos θ + i sin θ) = r e<sup>iθ</sup>, avec r = |z| et θ un argument.</p>
<h3>Règles</h3><p>|zz′| = |z||z′| ; arg(zz′) = arg z + arg z′ ; arg(z<sup>n</sup>) = n arg z.</p>
<h3>Moivre et Euler</h3><p>(cos θ + i sin θ)<sup>n</sup> = cos nθ + i sin nθ.<br>cos θ = (e<sup>iθ</sup> + e<sup>−iθ</sup>)/2 ; sin θ = (e<sup>iθ</sup> − e<sup>−iθ</sup>)/(2i).</p>
<h3>Géométrie</h3><p>AB = |z<sub>B</sub> − z<sub>A</sub>|. Les racines n-ièmes de 1 sont les e<sup>2ikπ/n</sup>.</p>`,
['z = r e^(iθ)', 'Modules multipliés, arguments ajoutés', 'AB = |z_B − z_A|'],
[['Un argument de 1 + i√3 est :', ['π/3', 'π/6', 'π/4', '2π/3'], 'Module 2, cos θ = ½, sin θ = √3/2.'],
 ['(1 + i)⁸ est égal à :', ['16', '8', '−16', '16i'], '(1+i)² = 2i et (2i)⁴ = 16.'],
 ['L’ensemble des points tels que |z − 2i| = 3 est :', ['le cercle de centre 2i et de rayon 3', 'le cercle de centre 3 et de rayon 2', 'une droite', 'le cercle de centre −2i et de rayon 3'], 'Distance au point d’affixe 2i égale à 3.']]),
C('equations-complexes', 'Équations du second degré', `
<h3>Coefficients réels</h3><p>Si Δ &lt; 0 : deux racines conjuguées (−b ± i√(−Δ))/(2a).</p>
<h3>Coefficients complexes</h3><p>Chercher δ tel que δ² = Δ, puis z = (−b ± δ)/(2a).</p>
<h3>Racine carrée d'un complexe</h3><p>Poser (x + iy)² = a + ib et résoudre : x² − y² = a, 2xy = b, x² + y² = |a + ib|.</p>`,
['Δ < 0 : racines conjuguées', 'Chercher δ avec δ² = Δ', 'x² + y² = module'],
[['Les solutions de z² + 4 = 0 sont :', ['2i et −2i', '2 et −2', '4i et −4i', 'aucune'], 'z² = (2i)².'],
 ['Les solutions de z² − 2z + 2 = 0 sont :', ['1 + i et 1 − i', '−1 + i et −1 − i', '2 + i et 2 − i', '1 + 2i et 1 − 2i'], 'Δ = −4.'],
 ['Une racine carrée de 2i est :', ['1 + i', '√2 i', '1 − i', '2 + i'], '(1+i)² = 2i.']])
])
];
