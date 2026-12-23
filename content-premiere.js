// Bases : logique et notions de Première. La première réponse de chaque question est la bonne.
const T = (id, groupe, titre, icone, chapitres) => ({ id, groupe, titre, icone, chapitres });
const C = (id, titre, cours, resume, qcm) => ({ id, titre, cours, resume: `<ul>${resume.map(x => `<li>${x}</li>`).join('')}</ul>`, qcm: qcm.map(([q, c, e]) => ({ q, c, e })) });
const BASES = 'Les bases';

const THEMES_BASES = [
T('logique', BASES, 'Vocabulaire ensembliste et logique', '∀', [
C('ensembles', 'Ensembles', `
<h3>Vocabulaire</h3>
<p>x ∈ E : x est un élément de E. A ⊂ E : tous les éléments de A sont dans E. ∅ est l'ensemble vide.</p>
<h3>Opérations</h3>
<ul><li>Intersection A ∩ B : dans A <b>et</b> dans B.</li><li>Réunion A ∪ B : dans A <b>ou</b> dans B (ou les deux).</li><li>Complémentaire de A dans E : les éléments de E qui ne sont pas dans A.</li></ul>
<h3>Propriétés utiles</h3>
<p>Card(A ∪ B) = Card(A) + Card(B) − Card(A ∩ B).</p>
<p>Le complémentaire de A ∪ B est l'intersection des complémentaires ; celui de A ∩ B est leur réunion.</p>`,
['∩ : et ; ∪ : ou', 'Card(A∪B) = Card A + Card B − Card(A∩B)', 'Le complémentaire échange ∩ et ∪'],
[['Card A = 12, Card B = 9, Card(A ∩ B) = 4. Card(A ∪ B) vaut :', ['17', '21', '25', '13'], '12 + 9 − 4 = 17.'],
 ['[0 ; 3] ∩ ]2 ; 5] est égal à :', [']2 ; 3]', '[0 ; 5]', '[2 ; 3]', ']0 ; 2['], 'Il faut 0 ≤ x ≤ 3 et 2 < x ≤ 5.'],
 ['Le complémentaire de A ∩ B est :', ['la réunion des complémentaires', 'l’intersection des complémentaires', 'A ∪ B', 'l’ensemble vide'], 'Ne pas être dans les deux, c’est ne pas être dans A ou ne pas être dans B.']]),
C('parties', 'Inclusion, parties et produit cartésien', `
<h3>Inclusion et égalité</h3>
<p>A ⊂ B signifie : ∀x, x ∈ A ⇒ x ∈ B. Pour le démontrer, on prend x quelconque dans A et on montre qu'il est dans B.</p>
<p>A = B ⇔ A ⊂ B <b>et</b> B ⊂ A (double inclusion).</p>
<h3>Différence</h3><p>A \ B : les éléments de A qui ne sont pas dans B.</p>
<h3>Ensemble des parties</h3>
<p>𝒫(E) est l'ensemble de toutes les parties de E, y compris ∅ et E. Si E a n éléments, 𝒫(E) en a 2<sup>n</sup>.</p>
<p>Attention : x ∈ E (élément), {x} ⊂ E (partie), {x} ∈ 𝒫(E).</p>
<h3>Produit cartésien</h3>
<p>E × F : les couples (x, y) avec x ∈ E et y ∈ F. L'ordre compte. Card(E × F) = Card E × Card F.</p>`,
['Égalité : double inclusion', '𝒫(E) a 2^n éléments', 'Card(E×F) = Card E × Card F'],
[['E = {1 ; 2 ; 3}. Laquelle est vraie ?', ['{1} ∈ 𝒫(E)', '1 ∈ 𝒫(E)', '{1} ∈ E', '1 ⊂ E'], '{1} est une partie de E, donc un élément de 𝒫(E).'],
 ['Pour démontrer que A = B, on montre :', ['A ⊂ B et B ⊂ A', 'A ⊂ B seulement', 'que A et B ont un élément commun', 'que A ∩ B n’est pas vide'], 'C’est la double inclusion.'],
 ['Card E = 4 et Card F = 3. Card(E × F) vaut :', ['12', '7', '64', '81'], '4 × 3.']]),
C('implications', 'Implications et quantificateurs', `
<h3>Implication et équivalence</h3>
<p>P ⇒ Q signifie : si P est vraie, alors Q est vraie. P est une condition <b>suffisante</b> de Q, et Q une condition <b>nécessaire</b> de P.</p>
<ul><li><b>Réciproque</b> : Q ⇒ P (pas forcément vraie).</li><li><b>Contraposée</b> : non Q ⇒ non P (toujours équivalente à P ⇒ Q).</li><li>P ⇔ Q : les deux implications sont vraies.</li></ul>
<h3>Quantificateurs</h3>
<p>∀ : « pour tout ». ∃ : « il existe ». L'ordre des quantificateurs compte.</p>
<h3>Négations</h3>
<ul><li>non(∀x, P(x)) : ∃x, non P(x)</li><li>non(∃x, P(x)) : ∀x, non P(x)</li><li>non(P ⇒ Q) : P et non Q</li></ul>`,
['Contraposée : non Q ⇒ non P', 'La négation échange ∀ et ∃', 'non(P ⇒ Q) = P et non Q'],
[['La négation de « ∀x ∈ ℝ, f(x) ≥ 0 » est :', ['∃x ∈ ℝ, f(x) < 0', '∀x ∈ ℝ, f(x) < 0', '∃x ∈ ℝ, f(x) ≤ 0', '∀x ∈ ℝ, f(x) ≤ 0'], 'On échange ∀ et ∃ et on nie la propriété.'],
 ['Pour x réel, « x² = 4 » est, pour « x = 2 » :', ['une condition nécessaire mais pas suffisante', 'une condition suffisante mais pas nécessaire', 'une condition équivalente', 'sans rapport'], 'x = 2 ⇒ x² = 4, mais x = −2 convient aussi.'],
 ['Laquelle est vraie ?', ['∀x ∈ ℝ, ∃y ∈ ℝ, y > x', '∃y ∈ ℝ, ∀x ∈ ℝ, y > x', '∀x ∈ ℝ, x² > 0', '∃x ∈ ℝ, x² = −1'], 'Pour chaque x on peut prendre y = x + 1, mais aucun réel n’est plus grand que tous les autres.']]),
C('raisonnements', 'Les méthodes de raisonnement', `
<h3>Contraposée</h3><p>Pour montrer P ⇒ Q, montrer non Q ⇒ non P.</p>
<h3>Absurde</h3><p>Supposer le contraire de ce qu'on veut prouver et aboutir à une contradiction.</p>
<h3>Disjonction de cas</h3><p>Séparer en cas qui couvrent toutes les possibilités.</p>
<h3>Contre-exemple</h3><p>Un seul contre-exemple suffit à réfuter un « pour tout ». Des exemples ne prouvent jamais un « pour tout ».</p>
<h3>Récurrence</h3><p>Initialisation, hérédité, conclusion.</p>
<h3>Exemple</h3><p>n(n+1) est pair : si n est pair, c'est clair ; si n est impair, n+1 est pair.</p>`,
['Contraposée, absurde, disjonction de cas, récurrence', 'Un contre-exemple réfute un « pour tout »'],
[['Pour montrer « si n² est pair alors n est pair », la contraposée est :', ['si n est impair alors n² est impair', 'si n est pair alors n² est pair', 'si n² est impair alors n est impair', 'n est pair et n² est impair'], 'non Q ⇒ non P.'],
 ['La démonstration classique de l’irrationalité de √2 est un raisonnement :', ['par l’absurde', 'par récurrence', 'par contre-exemple', 'par dénombrement'], 'On suppose √2 = p/q irréductible et on obtient une contradiction.'],
 ['Pour réfuter « tout nombre premier est impair », il suffit :', ['de citer 2', 'de citer 9', 'd’une récurrence', 'de tester plusieurs premiers impairs'], '2 est premier et pair.']])
]),
T('algebre', BASES, 'Calcul et second degré', 'x²', [
C('calcul', 'Calcul algébrique et inégalités', `
<h3>Identités remarquables</h3>
<p>(a+b)² = a² + 2ab + b² ; (a−b)² = a² − 2ab + b² ; (a−b)(a+b) = a² − b².</p>
<h3>Puissances et racines</h3>
<p>a<sup>m</sup>a<sup>n</sup> = a<sup>m+n</sup> ; (a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup> ; √(x²) = |x|.</p>
<h3>Inégalités</h3>
<p>Multiplier par un nombre négatif <b>change le sens</b>. Passer à l'inverse change le sens si les deux membres sont de même signe.</p>
<h3>Valeur absolue</h3>
<p>|x − a| ≤ r équivaut à a − r ≤ x ≤ a + r.</p>`,
['(a−b)(a+b) = a² − b²', '√(x²) = |x|', 'Multiplier par un négatif renverse l’inégalité'],
[['L’ensemble des solutions de |x − 3| ≤ 2 est :', ['[1 ; 5]', '[−1 ; 5]', ']−∞ ; 5]', '[2 ; 3]'], '3 − 2 ≤ x ≤ 3 + 2.'],
 ['√((−7)²) vaut :', ['7', '−7', '49', '±7'], '√(x²) = |x|.'],
 ['1/(√2 − 1) est égal à :', ['√2 + 1', '√2 − 1', '1 − √2', '√2/2'], 'Multiplier en haut et en bas par √2 + 1.']]),
C('second-degre', 'Équations du second degré', `
<h3>Forme canonique</h3>
<p>ax² + bx + c = a(x − α)² + β avec α = −b/(2a).</p>
<h3>Discriminant Δ = b² − 4ac</h3>
<ul><li>Δ &gt; 0 : deux racines (−b ± √Δ)/(2a)</li><li>Δ = 0 : une racine double −b/(2a)</li><li>Δ &lt; 0 : aucune racine réelle</li></ul>
<h3>Somme et produit</h3>
<p>x<sub>1</sub> + x<sub>2</sub> = −b/a et x<sub>1</sub>x<sub>2</sub> = c/a.</p>
<h3>Signe</h3>
<p>Le trinôme est du signe de a, sauf entre les racines.</p>`,
['Δ = b² − 4ac', 'Somme −b/a, produit c/a', 'Signe de a à l’extérieur des racines'],
[['Les solutions de x² − 5x + 6 = 0 sont :', ['2 et 3', '−2 et −3', '1 et 6', '−1 et 6'], 'Somme 5, produit 6.'],
 ['Pour quelles valeurs de m l’équation x² + mx + 4 = 0 a-t-elle une racine double ?', ['m = ±4', 'm = 4 seulement', 'm = ±2', 'm = ±16'], 'Δ = m² − 16 = 0.'],
 ['L’ensemble des solutions de x² − x − 2 < 0 est :', [']−1 ; 2[', ']−∞ ; −1[ ∪ ]2 ; +∞[', ']−2 ; 1[', '∅'], 'Racines −1 et 2 ; négatif entre elles car a > 0.']])
]),
T('fonctions', BASES, 'Fonctions de Première', 'f', [
C('generalites', 'Généralités sur les fonctions', `
<h3>Vocabulaire</h3>
<p>f est croissante si a ≤ b ⇒ f(a) ≤ f(b). f est <b>paire</b> si f(−x) = f(x) (courbe symétrique par rapport à l'axe des ordonnées) et <b>impaire</b> si f(−x) = −f(x) (symétrie par rapport à l'origine).</p>
<h3>Domaine de définition</h3>
<p>Pas de division par 0 ; pas de racine carrée d'un nombre négatif.</p>
<h3>Composée</h3>
<p>(g ∘ f)(x) = g(f(x)). La composée de deux fonctions de même monotonie est croissante.</p>`,
['Paire : f(−x) = f(x) ; impaire : f(−x) = −f(x)', '(g∘f)(x) = g(f(x))'],
[['Le domaine de définition de x ↦ 1/√(x − 2) est :', [']2 ; +∞[', '[2 ; +∞[', 'ℝ sauf 2', ']−∞ ; 2['], 'Il faut x − 2 > 0.'],
 ['La fonction x ↦ x³ + x est :', ['impaire', 'paire', 'ni l’une ni l’autre', 'paire et impaire'], 'f(−x) = −f(x).'],
 ['f(x) = 2x + 1 et g(x) = x². Alors g(f(1)) vaut :', ['9', '3', '5', '4'], 'f(1) = 3 puis g(3) = 9.']]),
C('derivation-1', 'Dérivation', `
<h3>Nombre dérivé</h3>
<p>f′(a) est la limite de (f(a+h) − f(a))/h quand h tend vers 0. La tangente en a : <b>y = f′(a)(x − a) + f(a)</b>.</p>
<h3>Formules</h3>
<ul><li>x<sup>n</sup> → n x<sup>n−1</sup> ; 1/x → −1/x² ; √x → 1/(2√x)</li><li>(uv)′ = u′v + uv′</li><li>(u/v)′ = (u′v − uv′)/v²</li></ul>
<h3>Variations</h3>
<p>Sur un intervalle, f′ ≥ 0 ⇔ f croissante. Un extremum à l'intérieur s'obtient où f′ s'annule <b>en changeant de signe</b>.</p>`,
['Tangente : y = f′(a)(x − a) + f(a)', '(uv)′ = u′v + uv′', '(u/v)′ = (u′v − uv′)/v²'],
[['La tangente à y = x² au point d’abscisse 3 a pour équation :', ['y = 6x − 9', 'y = 6x + 9', 'y = 3x', 'y = 2x + 3'], 'y = 6(x − 3) + 9.'],
 ['La dérivée de x/(x+1) est :', ['1/(x+1)²', '−1/(x+1)²', '1', '(2x+1)/(x+1)²'], '(1·(x+1) − x·1)/(x+1)².'],
 ['f′(a) = 0 garantit un extremum en a :', ['non', 'oui, toujours', 'oui si f(a) = 0', 'oui si a > 0'], 'x³ en 0 : la dérivée s’annule sans changer de signe.']]),
C('exponentielle', 'Fonction exponentielle', `
<h3>Définition</h3>
<p>exp est la seule fonction égale à sa dérivée avec exp(0) = 1. Elle est strictement positive et strictement croissante sur ℝ.</p>
<h3>Règles</h3>
<p>e<sup>a+b</sup> = e<sup>a</sup>e<sup>b</sup> ; e<sup>−a</sup> = 1/e<sup>a</sup> ; (e<sup>a</sup>)<sup>n</sup> = e<sup>na</sup>.</p>
<h3>Dérivée</h3>
<p>(e<sup>u</sup>)′ = u′ e<sup>u</sup>.</p>`,
['e^x > 0 et croissante', 'e^(a+b) = e^a e^b', '(e^u)′ = u′ e^u'],
[['(e^x)² × e^(−x) est égal à :', ['e^x', 'e^(−2x²)', 'e^(x²−x)', '1'], 'e^(2x − x).'],
 ['La dérivée de e^(−3x) est :', ['−3e^(−3x)', 'e^(−3x)', '3e^(−3x)', '−3xe^(−3x−1)'], '(e^u)′ = u′e^u.'],
 ['Les solutions de e^(2x) = 1 sont :', ['x = 0', 'x = 1/2', 'x = 1', 'aucune'], '2x = 0.']])
]),
T('geometrie', BASES, 'Géométrie plane', '△', [
C('vecteurs', 'Vecteurs et repérage', `
<h3>Coordonnées</h3>
<p>Le vecteur AB a pour coordonnées (x<sub>B</sub> − x<sub>A</sub> ; y<sub>B</sub> − y<sub>A</sub>). Le milieu de [AB] est la demi-somme des coordonnées.</p>
<h3>Norme</h3><p>AB = √((x<sub>B</sub> − x<sub>A</sub>)² + (y<sub>B</sub> − y<sub>A</sub>)²).</p>
<h3>Colinéarité</h3><p>u(x ; y) et v(x′ ; y′) sont colinéaires ⇔ <b>xy′ − yx′ = 0</b>.</p>
<h3>Chasles</h3><p>AB + BC = AC (en vecteurs).</p>`,
['AB(x_B − x_A ; y_B − y_A)', 'Colinéaires ⇔ xy′ − yx′ = 0', 'Chasles : AB + BC = AC'],
[['A(1 ; 2) et B(4 ; 6). La distance AB vaut :', ['5', '7', '25', '√7'], '√(3² + 4²) = 5.'],
 ['u(2 ; 3) et v(4 ; m) sont colinéaires pour m égal à :', ['6', '5', '8/3', '3/2'], '2m − 12 = 0.'],
 ['En vecteurs, AB − AC est égal à :', ['CB', 'BC', 'AB', 'le vecteur nul'], 'AB + CA = CB.']]),
C('produit-scalaire', 'Produit scalaire', `
<h3>Trois expressions</h3>
<ul><li>u·v = xx′ + yy′ (repère orthonormé)</li><li>u·v = ‖u‖ × ‖v‖ × cos(u, v)</li><li>AB·AC = AB × AH, avec H le projeté de C sur (AB) (signe négatif si H est de l'autre côté de A)</li></ul>
<h3>Orthogonalité</h3><p>u ⊥ v ⇔ u·v = 0.</p>
<h3>Al-Kashi</h3><p>a² = b² + c² − 2bc·cos(Â).</p>`,
['u·v = xx′ + yy′ = ‖u‖‖v‖cos', 'Orthogonaux ⇔ u·v = 0', 'a² = b² + c² − 2bc cos Â'],
[['u(3 ; −2) et v(4 ; 5). u·v vaut :', ['2', '22', '−2', '12'], '12 − 10 = 2.'],
 ['AB = 4, AC = 6 et l’angle en A vaut 60°. AB·AC vaut :', ['12', '24', '12√3', '10'], '4 × 6 × ½.'],
 ['b = 3, c = 5, Â = 60°. Le côté a vaut :', ['√19', '√34', '7', '4'], '9 + 25 − 15 = 19.']]),
C('droites-cercles', 'Droites et cercles', `
<h3>Droite</h3>
<p>ax + by + c = 0 : vecteur <b>normal</b> (a ; b), vecteur <b>directeur</b> (−b ; a). Si y = mx + p, m est le coefficient directeur.</p>
<p>Deux droites y = mx + p et y = m′x + p′ sont parallèles si m = m′, perpendiculaires si mm′ = −1.</p>
<h3>Cercle</h3>
<p>Centre (a ; b), rayon r : <b>(x − a)² + (y − b)² = r²</b>.</p>
<p>Cercle de diamètre [AB] : ensemble des points M tels que MA·MB = 0.</p>`,
['ax+by+c=0 : normal (a ; b)', 'Perpendiculaires ⇔ mm′ = −1', 'Cercle : (x−a)² + (y−b)² = r²'],
[['Un vecteur normal à la droite 2x − 3y + 1 = 0 est :', ['(2 ; −3)', '(3 ; 2)', '(−3 ; 2)', '(2 ; 3)'], 'Les coefficients de x et de y.'],
 ['Le cercle x² + y² − 4x + 2y − 4 = 0 a pour rayon :', ['3', '9', '2', '4'], '(x−2)² + (y+1)² = 9.'],
 ['La perpendiculaire à y = 2x + 1 a pour coefficient directeur :', ['−1/2', '2', '−2', '1/2'], 'mm′ = −1.']]),
C('configurations', 'Configurations du plan', `
<h3>Triangle</h3>
<p>La somme des angles vaut 180°. <b>Pythagore</b> et sa réciproque. <b>Thalès</b> : des droites parallèles découpent des longueurs proportionnelles.</p>
<h3>Droites remarquables</h3>
<ul><li>Médianes : concourantes au centre de gravité, aux 2/3 à partir du sommet.</li><li>Médiatrices : centre du cercle circonscrit.</li><li>Hauteurs : orthocentre.</li><li>Bissectrices : centre du cercle inscrit.</li></ul>
<h3>Aires et angles</h3>
<p>Aire = ½·bc·sin Â. Agrandissement de rapport k : longueurs × k, aires × k². Un triangle inscrit dans un cercle dont un côté est un diamètre est rectangle.</p>`,
['Médiatrices → cercle circonscrit', 'Aire = ½ bc sin Â', 'Rapport k : aires × k²'],
[['Un triangle de côtés 5, 12 et 13 a pour aire :', ['30', '60', '32,5', '78'], 'Il est rectangle : 5 × 12 / 2.'],
 ['Si on multiplie toutes les longueurs par 3, l’aire est multipliée par :', ['9', '3', '6', '27'], 'k² = 9.'],
 ['Le centre du cercle circonscrit à un triangle est le point de concours :', ['des médiatrices', 'des médianes', 'des hauteurs', 'des bissectrices'], 'Il est équidistant des trois sommets.']])
]),
T('probabilites', BASES, 'Probabilités de Première', 'P', [
C('conditionnelles', 'Probabilités conditionnelles', `
<h3>Bases</h3>
<p>P(non A) = 1 − P(A). P(A ∪ B) = P(A) + P(B) − P(A ∩ B).</p>
<h3>Conditionnement</h3>
<p>P<sub>A</sub>(B) = P(A ∩ B)/P(A), donc P(A ∩ B) = P(A) × P<sub>A</sub>(B).</p>
<h3>Probabilités totales</h3>
<p>P(B) = P(A)P<sub>A</sub>(B) + P(non A)P<sub>non A</sub>(B).</p>
<h3>Indépendance</h3>
<p>A et B sont indépendants ⇔ P(A ∩ B) = P(A) × P(B).</p>`,
['P_A(B) = P(A∩B)/P(A)', 'Indépendants ⇔ P(A∩B) = P(A)P(B)', 'Arbre : multiplier le long d’une branche, additionner les branches'],
[['P(A) = 0,4 ; P(B) = 0,5 ; A et B indépendants. P(A ∪ B) vaut :', ['0,7', '0,9', '0,2', '0,45'], '0,4 + 0,5 − 0,2.'],
 ['P(A) = 0,5 et P(A ∩ B) = 0,1. La probabilité de B sachant A vaut :', ['0,2', '0,05', '0,6', '5'], '0,1 / 0,5.'],
 ['On lance deux pièces équilibrées. Probabilité d’au moins un pile :', ['3/4', '1/2', '1/4', '2/3'], '1 − 1/4.']]),
C('variables', 'Variables aléatoires', `
<h3>Loi</h3><p>Donner la loi de X, c'est donner chaque valeur x<sub>i</sub> avec sa probabilité p<sub>i</sub> ; la somme des p<sub>i</sub> vaut 1.</p>
<h3>Espérance et variance</h3>
<p>E(X) = Σ p<sub>i</sub>x<sub>i</sub> (gain moyen).<br>V(X) = E(X²) − E(X)². Écart type σ = √V.</p>
<h3>Jeu équitable</h3><p>L'espérance du gain est nulle.</p>`,
['Σ p_i = 1', 'E(X) = Σ p_i x_i', 'V(X) = E(X²) − E(X)²'],
[['X vaut 10 avec probabilité 0,2 et −2 avec probabilité 0,8. E(X) vaut :', ['0,4', '4', '8', '−0,4'], '2 − 1,6.'],
 ['X vaut 0 ou 1 avec la même probabilité. V(X) vaut :', ['1/4', '1/2', '1', '0'], 'E(X²) − E(X)² = ½ − ¼.'],
 ['L’espérance du résultat d’un dé équilibré est :', ['3,5', '3', '4', '21'], '21/6.']])
])
];
