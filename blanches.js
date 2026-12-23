// Épreuves blanches originales (aucun énoncé repris des annales). QCM : la première réponse est la bonne.
const M = (q, c, e) => ({ t: 'M', q, c, e });
const L = (q, r, e) => ({ t: 'L', q, r, e });
const R = (q, e) => ({ t: 'R', q, e });
const X = (titre, intro, items) => ({ titre, intro, items });
const DUREE_BLANCHE = 90 * 60000;
const CLE_BLANCHE = 'revision-maths-blanche';

const BLANCHES = {
c1: { titre: 'Blanche n° 1 · Générales', exercices: [
X('Géométrie plane', 'Repère orthonormé : A(−1 ; 2), B(3 ; 0), C(4 ; 7).', [
M('Le triangle ABC est :', ['isocèle en C sans être rectangle', 'isocèle en A sans être rectangle', 'rectangle et isocèle', 'rectangle sans être isocèle', 'équilatéral'], 'AB² = 4² + (−2)² = 20, AC² = 5² + 5² = 50, BC² = 1² + 7² = 50. Donc CA = CB. Comme 20 + 50 ≠ 50 et 50 + 50 ≠ 20, il n’est pas rectangle.'),
M('L’aire de ABC vaut :', ['15', '30', '10', '5', '25'], 'AB(4 ; −2) et AC(5 ; 5). Aire = |xy′ − yx′|/2 = |4×5 − (−2)×5|/2 = 30/2 = 15.'),
M('Le cosinus de l’angle en A vaut :', ['1/√10', '1/√5', '3/√10', '1/10', '−1/√10'], 'AB·AC = 20 − 10 = 10. On divise par AB × AC = √20 × √50 = √1000 = 10√10.'),
M('L’orthocentre H a pour coordonnées :', ['(4/3 ; 5/3)', '(2 ; 3)', '(5/3 ; 4/3)', '(2 ; 1)', '(7/3 ; 3)'], 'Hauteur issue de C (perpendiculaire à AB) : 4(x − 4) − 2(y − 7) = 0, soit y = 2x − 1. Hauteur issue de A (perpendiculaire à BC) : (x + 1) + 7(y − 2) = 0, soit x + 7y = 13. On résout : 15x = 20.'),
M('Le centre O du cercle circonscrit est :', ['(7/3 ; 11/3)', '(2 ; 3)', '(3/2 ; 9/2)', '(7/3 ; 10/3)', '(8/3 ; 13/3)'], 'Médiatrice de [AB] : y = 2x − 1. Médiatrice de [AC] : x + y = 6. On résout : 3x − 1 = 6.'),
L('Carré du rayon du cercle circonscrit.', ['125/9'], 'OA² = (10/3)² + (5/3)² = 125/9.'),
R('Soit G le centre de gravité. Démontrer que O, G et H sont alignés et préciser la relation entre les vecteurs GH et OG.', 'G est la moyenne des sommets : G(2 ; 3). OG = (2 − 7/3 ; 3 − 11/3) = (−1/3 ; −2/3). GH = (4/3 − 2 ; 5/3 − 3) = (−2/3 ; −4/3). Donc GH = 2 OG : les vecteurs sont colinéaires, les trois points sont alignés (droite d’Euler).')]),
X('Limites', '', [
M('En +∞, ln(e<sup>2x</sup> + x) − 2x tend vers :', ['0', '+∞', '2', '−∞', 'aucune limite'], 'On factorise : ln(e<sup>2x</sup>(1 + x e<sup>−2x</sup>)) − 2x = ln(1 + x e<sup>−2x</sup>), qui tend vers ln 1 = 0.'),
M('En +∞, √(x² + 3x + 1) − √(x² − x) tend vers :', ['2', '1', '3/2', '0', '+∞'], 'Quantité conjuguée : (4x + 1)/(√(x² + 3x + 1) + √(x² − x)). Le dénominateur est équivalent à 2x, donc la limite est 4/2 = 2.'),
M('En +∞, x (ln(x + 3) − ln x) tend vers :', ['3', '0', '1', 'ln 3', '+∞'], 'C’est x ln(1 + 3/x) = 3 × ln(1 + h)/h avec h = 3/x → 0.'),
M('En +∞, x + x sin x :', ['n’a aucune limite, finie ou non', 'tend vers +∞', 'tend vers 0', 'tend vers −∞', 'tend vers 1'], 'Aux points où sin x = −1 la quantité vaut 0 ; là où sin x = 1 elle vaut 2x. Deux comportements différents : pas de limite.'),
M('En +∞, 2x + x sin x :', ['tend vers +∞', 'n’a aucune limite, finie ou non', 'tend vers 0', 'tend vers 2', 'tend vers −∞'], 'x(2 + sin x) ≥ x, qui tend vers +∞ : comparaison. Contraste avec la question précédente.'),
L('Limite en 0 de (e<sup>3x</sup> − 1)/ln(1 − 2x).', ['-3/2', '-1.5'], '(e<sup>3x</sup> − 1) se comporte comme 3x et ln(1 − 2x) comme −2x. Le quotient tend vers −3/2.'),
M('En 0<sup>+</sup>, x<sup>x</sup> tend vers :', ['1', '0', '+∞', 'e', 'aucune limite'], 'x<sup>x</sup> = e<sup>x ln x</sup> et x ln x → 0.'),
M('En +∞, (1 − 2/x)<sup>x</sup> tend vers :', ['e<sup>−2</sup>', '1', '0', 'e<sup>2</sup>', '−2'], 'C’est exp(x ln(1 − 2/x)), et x ln(1 − 2/x) → −2. La forme « 1 puissance l’infini » est indéterminée.')]),
X('Étude de x²e<sup>−x</sup>', 'f(x) = x² e<sup>−x</sup> sur ℝ. On rappelle que 2,7 &lt; e &lt; 2,8.', [
M('f′(x) vaut :', ['x(2 − x)e<sup>−x</sup>', '2x e<sup>−x</sup>', '−2x e<sup>−x</sup>', 'x(x − 2)e<sup>−x</sup>', '(2x + x²)e<sup>−x</sup>'], 'f′(x) = 2x e<sup>−x</sup> − x² e<sup>−x</sup>.'),
M('Nombre de solutions de f(x) = 1/2 :', ['3', '0', '1', '2', '4'], 'f décroît de +∞ à 0 sur ]−∞ ; 0], croît jusqu’à 4/e² sur [0 ; 2], puis décroît vers 0. Comme e² &lt; 8, 4/e² &gt; 1/2 : une solution dans chaque intervalle.'),
M('Nombre de solutions de f(x) = 1 :', ['1', '0', '2', '3', '4'], '4/e² &lt; 1 (car e² &gt; 4) : seule la branche sur ]−∞ ; 0] atteint 1.'),
M('L’ensemble des m tels que f(x) = m ait exactement deux solutions est :', ['{4/e²}', '{0 ; 4/e²}', ']0 ; 4/e²[', '{0}', ']4/e² ; +∞['], 'Pour m = 4/e² : une solution négative et x = 2. Pour m = 0, seule x = 0 convient. Entre les deux il y en a trois.'),
M('La courbe de f a :', ['deux points d’inflexion, d’abscisses 2 − √2 et 2 + √2', 'deux points d’inflexion, d’abscisses 0 et 2', 'un seul point d’inflexion, d’abscisse 2', 'aucun point d’inflexion', 'deux points d’inflexion, d’abscisses −2 − √2 et −2 + √2'], 'f″(x) = (x² − 4x + 2)e<sup>−x</sup> change de signe en 2 ± √2.'),
M('Nombre de réels a tels que la tangente au point d’abscisse a passe par l’origine :', ['2', '0', '1', '3', 'une infinité'], 'La tangente passe par l’origine quand f(a) − a f′(a) = 0, soit a²(a − 1)e<sup>−a</sup> = 0 : a = 0 ou a = 1.'),
R('Démontrer que f(x) = 1/2 a exactement trois solutions réelles.', 'Signe de f′ = signe de x(2 − x) : f décroît, croît, décroît. f(0) = 0, f(2) = 4/e², lim en −∞ = +∞, lim en +∞ = 0. Comme e &lt; 2,8, e² &lt; 7,84 &lt; 8 donc f(2) &gt; 1/2. f est continue et strictement monotone sur chacun des trois intervalles, et 1/2 est compris entre les bornes : le théorème des valeurs intermédiaires donne exactement une solution par intervalle.')]),
X('Une suite récurrente', 'u<sub>0</sub> = a (réel) et u<sub>n+1</sub> = u<sub>n</sub>² − 2u<sub>n</sub> + 2.', [
M('Les constantes solutions de ℓ = ℓ² − 2ℓ + 2 sont :', ['1 et 2', '0 et 2', '1 seulement', '−1 et −2', '0 et 1'], 'ℓ² − 3ℓ + 2 = (ℓ − 1)(ℓ − 2).'),
M('Avec v<sub>n</sub> = u<sub>n</sub> − 1 :', ['v<sub>n+1</sub> = v<sub>n</sub>²', 'v<sub>n+1</sub> = 2v<sub>n</sub>', 'v<sub>n+1</sub> = v<sub>n</sub>² + 1', 'v<sub>n+1</sub> = v<sub>n</sub>² − 1', 'v<sub>n+1</sub> = 2v<sub>n</sub>²'], 'u<sub>n+1</sub> = (u<sub>n</sub> − 1)² + 1.'),
M('u<sub>n</sub> vaut :', ['1 + (a − 1)<sup>2ⁿ</sup>', '1 + (a − 1)<sup>2n</sup>', '1 + (a − 1)<sup>n²</sup>', '(a − 1)<sup>2ⁿ</sup>', '1 + 2ⁿ(a − 1)'], 'On élève au carré n fois : l’exposant est multiplié par 2 à chaque étape.'),
M('(u<sub>n</sub>) converge exactement pour a appartenant à :', ['[0 ; 2]', ']0 ; 2[', '[1 ; 2]', ']−∞ ; 2]', '[−1 ; 1]'], 'Il faut |a − 1| ≤ 1. Aux bornes (a = 0 ou 2), v<sub>n</sub> = 1 pour n ≥ 1 : la suite converge aussi.'),
M('Si 0 &lt; a &lt; 2, la limite de (u<sub>n</sub>) est :', ['1', '2', '0', 'a', 'elle dépend de a'], '|a − 1| &lt; 1, donc (a − 1)<sup>2ⁿ</sup> → 0.'),
M('Pour a &gt; 1, a ≠ 2, la suite est :', ['croissante si a &gt; 2, décroissante si a &lt; 2', 'toujours croissante', 'toujours décroissante', 'décroissante si a &gt; 2, croissante si a &lt; 2', 'jamais monotone'], 'v<sub>n+1</sub> = v<sub>n</sub>² avec v<sub>n</sub> &gt; 0 : on compare v<sub>n</sub> à 1.'),
L('Pour a = 3, plus petit n tel que u<sub>n</sub> &gt; 1000.', ['4'], 'v<sub>n</sub> = 2<sup>2ⁿ</sup> : 2, 4, 16, 256, 65536.'),
R('Démontrer par récurrence l’expression de v<sub>n</sub>, puis étudier la convergence pour a ∈ [0 ; 2].', 'v<sub>0</sub> = v<sub>0</sub><sup>1</sup>. Si v<sub>n</sub> = v<sub>0</sub><sup>2ⁿ</sup>, alors v<sub>n+1</sub> = v<sub>n</sub>² = v<sub>0</sub><sup>2ⁿ⁺¹</sup>. Si |v<sub>0</sub>| &lt; 1, v<sub>n</sub> → 0 et u<sub>n</sub> → 1. Si |v<sub>0</sub>| = 1, v<sub>n</sub> = 1 pour n ≥ 1 et u<sub>n</sub> → 2.')]),
X('Trigonométrie', 'g(x) = cos 2x + 2 cos x.', [
M('Parmi : g est 2π-périodique ; π-périodique ; paire ; impaire. Combien sont vraies ?', ['2', '0', '1', '3', '4'], 'g est 2π-périodique et paire. Elle n’est pas π-périodique car g(0) = 3 et g(π) = −1.'),
M('g′(x) vaut :', ['−2 sin x (2 cos x + 1)', '−2 sin x (2 cos x − 1)', '2 sin x (2 cos x + 1)', '−sin 2x − 2 sin x', '−4 sin x cos x'], 'g′(x) = −2 sin 2x − 2 sin x = −4 sin x cos x − 2 sin x.'),
M('Le minimum de g sur ℝ vaut :', ['−3/2', '−3', '−1', '−2', '0'], 'Avec c = cos x : g = 2c² + 2c − 1, minimal en c = −1/2. La valeur −3 est un piège : les deux cosinus ne valent pas −1 ensemble.'),
M('Le maximum de g sur ℝ vaut :', ['3', '2', '1', '4', '5/2'], 'En x = 0 : 1 + 2 = 3.'),
M('Sur [0 ; π], g est :', ['décroissante puis croissante, avec un changement en 2π/3', 'décroissante', 'croissante puis décroissante, avec un changement en 2π/3', 'décroissante puis croissante, avec un changement en π/3', 'croissante'], 'sin x ≥ 0 ; 2 cos x + 1 est positif avant 2π/3 et négatif après.'),
L('Nombre de solutions de g(x) = 0 dans [0 ; 2π[.', ['2'], '2c² + 2c − 1 = 0 donne c = (−1 ± √3)/2. Seule la valeur (−1 + √3)/2 est dans [−1 ; 1], atteinte deux fois.')]),
X('Dénombrement et logique', 'On considère les mots de 5 lettres sur l’alphabet {a, b, c}.', [
M('Nombre de mots :', ['243', '125', '60', '15', '10'], '3⁵.'),
M('Nombre de mots avec exactement deux a :', ['80', '10', '40', '90', '32'], 'C(5,2) places pour les a, puis 2³ choix pour les autres.'),
M('Nombre de mots contenant les trois lettres :', ['150', '147', '180', '210', '60'], 'Inclusion-exclusion : 3⁵ − 3 × 2⁵ + 3 = 150.'),
M('Nombre de mots sans deux lettres consécutives identiques :', ['48', '243', '96', '32', '72'], '3 choix pour la première lettre, puis 2 à chaque fois.'),
L('Nombre de mots dont les lettres sont dans l’ordre alphabétique (au sens large).', ['21'], 'Un tel mot est fixé par les nombres de a, b, c de somme 5 : C(7,2) = 21.'),
M('La négation de « ∀ε &gt; 0, ∃N, ∀n ≥ N, |u<sub>n</sub>| &lt; ε » est :', ['∃ε &gt; 0, ∀N, ∃n ≥ N, |u<sub>n</sub>| ≥ ε', '∃ε &gt; 0, ∃N, ∀n ≥ N, |u<sub>n</sub>| ≥ ε', '∀ε &gt; 0, ∀N, ∃n ≥ N, |u<sub>n</sub>| ≥ ε', '∃ε ≤ 0, ∀N, ∃n ≥ N, |u<sub>n</sub>| ≥ ε', '∃ε &gt; 0, ∀N, ∀n ≥ N, |u<sub>n</sub>| ≥ ε'], 'On échange chaque quantificateur et on nie la conclusion ; « ε &gt; 0 » reste une restriction.'),
M('Quelle affirmation est vraie pour toute suite ?', ['si (u<sub>n</sub>) converge, alors (|u<sub>n</sub>|) converge', 'si (|u<sub>n</sub>|) converge, alors (u<sub>n</sub>) converge', 'si (u<sub>n</sub>) est bornée, alors elle converge', 'si (u<sub>n</sub>) est croissante, alors elle tend vers +∞', 'si u<sub>n+1</sub> − u<sub>n</sub> → 0, alors (u<sub>n</sub>) converge'], 'Contre-exemples : (−1)ⁿ, 1 − 1/n, et √n pour la dernière.'),
L('Valeur de ln(1 + 1/1) + ln(1 + 1/2) + … + ln(1 + 1/99).', ['ln100', 'ln(100)', '2ln10', '2ln(10)'], 'ln((k+1)/k) = ln(k+1) − ln k : la somme est télescopique et vaut ln 100.'),
R('Démontrer que ln(1 + x) ≤ x pour tout x &gt; −1, puis en déduire (1 + 1/n)ⁿ ≤ e pour n ≥ 1.', 'h(x) = x − ln(1 + x) a pour dérivée x/(1 + x), négative avant 0 et positive après : son minimum est h(0) = 0. Avec x = 1/n puis en multipliant par n : n ln(1 + 1/n) ≤ 1. On conclut par croissance de exp.')])
] },
c2: { titre: 'Blanche n° 2 · Maths expertes', exercices: [
X('Nombres complexes', '', [
M('(a + 2i)(1 − i), avec a réel, est réel si et seulement si a vaut :', ['2', '−2', '1', '0', '1/2'], 'Le produit vaut (a + 2) + (2 − a)i.'),
M('La partie réelle de (2 + i)/(1 − 3i) vaut :', ['−1/10', '7/10', '1/2', '−1/8', '2'], 'On multiplie par 1 + 3i : (−1 + 7i)/10.'),
M('Le module de cos(π/3) + i sin(π/6) vaut :', ['√2/2', '1', '1/2', '√3/2', '√2'], 'Les angles diffèrent : c’est 1/2 + i/2, ce n’est pas une forme trigonométrique.'),
M('L’ensemble des points tels que (1 − i)z + (1 + i)z̄ = 4 est :', ['la droite x + y = 2', 'la droite x − y = 2', 'le cercle de centre 0 et de rayon 2', 'la droite x = 2', 'l’ensemble vide'], 'Les deux termes sont conjugués : leur somme vaut 2 Re((1 − i)(x + iy)) = 2(x + y).'),
M('L’ensemble des points tels que z² = z̄² est :', ['la réunion de deux droites perpendiculaires', 'une seule droite', 'un cercle', 'le point O', 'la réunion de deux droites non perpendiculaires'], 'z² − z̄² = 4ixy : il faut x = 0 ou y = 0, les deux axes.'),
M('L’ensemble des points tels que |z|² = z + z̄ + 3 est :', ['le cercle de centre 1 et de rayon 2', 'le cercle de centre −1 et de rayon 2', 'le cercle de centre 1 et de rayon √3', 'une droite', 'l’ensemble vide'], 'x² + y² = 2x + 3 donne (x − 1)² + y² = 4.'),
L('Nombre de solutions de z<sup>2027</sup> = 1 de partie réelle strictement positive.', ['1013'], 'z = e<sup>2ikπ/2027</sup> avec |k| &lt; 2027/4 = 506,75 : k va de −506 à 506.'),
M('(√3 + i)<sup>12</sup> vaut :', ['4096', '−4096', '4096i', '64', '−64'], 'Module 2, argument π/6 : 2¹² e<sup>2iπ</sup>.'),
M('Avec ω = e<sup>2iπ/7</sup>, la partie réelle de ω + ω² + ω⁴ vaut :', ['−1/2', '1/2', '0', '−1', '√7/2'], 'Les conjugués de ω, ω², ω⁴ sont ω⁶, ω⁵, ω³. Donc 2 Re(S) = ω + … + ω⁶ = −1.'),
M('Les solutions de z² − (3 + i)z + 2 + 2i = 0 sont :', ['2 et 1 + i', '1 et 2 + i', '−2 et −1 − i', '2i et 1 − i', '3 et i'], 'Somme 3 + i et produit 2(1 + i) = 2 + 2i.'),
M('Pour θ ∈ ]−π ; π[, un argument de 1 + e<sup>iθ</sup> est :', ['θ/2', 'θ', '2θ', 'θ + π', 'θ/2 + π'], '1 + e<sup>iθ</sup> = 2 cos(θ/2) e<sup>iθ/2</sup>, avec cos(θ/2) &gt; 0.'),
L('Pour θ = π/3, valeur de |1 + e<sup>iθ</sup>|⁴.', ['9'], 'Le module vaut 2 cos(π/6) = √3.'),
R('Démontrer que 1 + e<sup>iθ</sup> = 2 cos(θ/2) e<sup>iθ/2</sup> et en déduire le module pour θ ∈ ℝ.', 'On met e<sup>iθ/2</sup> en facteur : e<sup>iθ/2</sup>(e<sup>−iθ/2</sup> + e<sup>iθ/2</sup>), puis formule d’Euler. Le module est 2|cos(θ/2)|, avec la valeur absolue.')]),
X('Arithmétique', '', [
M('Le reste de 2<sup>2027</sup> dans la division par 7 est :', ['4', '1', '2', '3', '6'], '2³ ≡ 1 et 2027 ≡ 2 [3].'),
M('Les deux derniers chiffres de 7<sup>2026</sup> sont :', ['49', '07', '43', '01', '57'], '7⁴ = 2401 ≡ 1 [100] et 2026 ≡ 2 [4].'),
M('Pour tout entier naturel n, PGCD(2n + 3, n + 1) vaut :', ['1', '2', '3', 'n + 1', '1 ou 3 selon n'], '2n + 3 = 2(n + 1) + 1.'),
M('Les valeurs possibles de PGCD(n + 5, n − 2) pour n entier sont :', ['1 et 7', '1 seulement', '7 seulement', '1, 3 et 7', 'tous les diviseurs de n'], 'Il divise la différence 7 ; les deux cas se produisent (n = 3 et n = 2).'),
M('Nombre d’entiers relatifs n tels que n − 2 divise n + 5 :', ['4', '2', '1', '3', '8'], 'n − 2 divise 7 : n − 2 ∈ {−7, −1, 1, 7}. Ne pas oublier les négatifs.'),
M('Les solutions entières de 12x + 18y = 30 sont (k ∈ ℤ) :', ['(1 + 3k ; 1 − 2k)', '(1 + 18k ; 1 − 12k)', '(1 + 2k ; 1 − 3k)', '(1 + 3k ; 1 + 2k)', 'il n’y en a pas'], 'On simplifie par 6 : 2x + 3y = 5, puis Gauss.'),
L('Nombre de couples d’entiers naturels tels que 3x + 5y = 100.', ['7'], 'Il faut y ≡ 2 [3] et y ≤ 20 : y = 2, 5, 8, 11, 14, 17, 20.'),
M('Dans {0, …, 7}, les solutions de x² ≡ 1 [8] sont au nombre de :', ['4', '2', '1', '0', '8'], '1, 3, 5, 7. Modulo un non-premier, il peut y avoir plus de deux racines.'),
M('Parmi les diviseurs positifs de 2⁴ × 3³ × 5, combien sont des carrés ?', ['6', '4', '12', '8', '40'], 'Exposants pairs : 3 choix pour 2, 2 pour 3, 1 pour 5.'),
M('Le plus petit entier naturel ayant exactement 6 diviseurs positifs est :', ['12', '18', '32', '24', '20'], '6 = 3 × 2 donne p²q, minimal pour 2² × 3.'),
M('Si p &gt; 3 est premier, le reste de p² modulo 24 est :', ['1', '5', '7', 'il dépend de p', '13'], '(p − 1)(p + 1) est divisible par 8 et par 3.'),
M('L’inverse de 17 modulo 43, entre 0 et 42, est :', ['38', '5', '26', '33', '17'], '17 × 38 = 646 = 15 × 43 + 1.'),
L('Reste de 10! dans la division par 11.', ['10'], 'On apparie chaque facteur de 2 à 9 avec son inverse modulo 11 : il reste 10.'),
M('Quelle affirmation est vraie pour tous entiers a, b, c non nuls ?', ['si a et b sont premiers entre eux et divisent c, alors ab divise c', 'si a divise bc, alors a divise b ou c', 'si a et b divisent c, alors ab divise c', 'si a² divise b³, alors a divise b', 'si a divise b + c, alors a divise b et c'], 'Contre-exemples : 4 | 2×2 ; 2 et 4 divisent 4 ; 8² divise 4³ mais 8 ne divise pas 4.'),
R('Démontrer que n⁵ − n est divisible par 30 pour tout entier n.', 'n⁵ − n = n(n − 1)(n + 1)(n² + 1). Les trois entiers consécutifs donnent la divisibilité par 6. Modulo 5 : par Fermat, n⁵ ≡ n. Comme 5 et 6 sont premiers entre eux, 30 divise n⁵ − n.')]),
X('Une famille de fonctions', 'Pour a réel, f<sub>a</sub>(x) = ln x − ax sur ]0 ; +∞[.', [
M('f<sub>a</sub>′(x) vaut :', ['1/x − a', '1/x − ax', 'ln x − a', '1 − a', 'x − a'], 'Dérivée de ln x moins celle de ax.'),
M('Pour a &gt; 0, le maximum de f<sub>a</sub> vaut :', ['−ln a − 1', 'ln a − 1', '−ln a + 1', 'ln a − a', '−1/a'], 'Atteint en x = 1/a : ln(1/a) − 1.'),
M('L’équation ln x = ax a exactement deux solutions si et seulement si :', ['0 &lt; a &lt; 1/e', 'a &lt; 1/e', '0 ≤ a ≤ 1/e', 'a &gt; 1/e', '0 &lt; a &lt; e'], 'Il faut un maximum strictement positif, et a &gt; 0. Pour a ≤ 0, f est croissante : une seule solution.'),
M('La fonction a ↦ maximum de f<sub>a</sub>, sur ]0 ; +∞[, est :', ['décroissante, de +∞ à −∞', 'croissante, de −∞ à +∞', 'décroissante, de +∞ à 0', 'constante', 'non monotone'], '−ln a − 1.'),
M('Les deux solutions x<sub>1</sub> &lt; x<sub>2</sub> vérifient :', ['1 &lt; x<sub>1</sub> &lt; e &lt; x<sub>2</sub>', '0 &lt; x<sub>1</sub> &lt; 1 &lt; x<sub>2</sub>', 'e &lt; x<sub>1</sub> &lt; x<sub>2</sub>', 'x<sub>1</sub> &lt; x<sub>2</sub> &lt; e', 'x<sub>1</sub> &lt; 1 &lt; x<sub>2</sub> &lt; e'], 'f(1) = −a &lt; 0, f(e) = 1 − ae &gt; 0, et x<sub>2</sub> &gt; 1/a &gt; e.'),
L('Valeur de a pour laquelle la droite y = ax est tangente à la courbe de ln.', ['1/e', 'e^-1', 'e^(-1)'], 'C’est le cas où le maximum est nul : ln a = −1.'),
M('Quand a tend vers 0 par valeurs positives, x<sub>1</sub> tend vers :', ['1', '0', 'e', '+∞', 'aucune limite'], 'x<sub>1</sub> ∈ ]1 ; e[ et ln x<sub>1</sub> = a x<sub>1</sub> → 0.'),
R('Justifier le nombre de solutions de ln x = ax pour 0 &lt; a &lt; 1/e.', 'f croît sur ]0 ; 1/a] et décroît ensuite. Ses limites en 0 et en +∞ valent −∞ et son maximum −ln a − 1 est strictement positif. Par continuité et stricte monotonie, il y a exactement une solution de chaque côté de 1/a.')]),
X('Suites et combinatoire', '', [
M('1/(1×2) + 1/(2×3) + … + 1/(n(n+1)) vaut :', ['n/(n + 1)', '1/(n + 1)', '(n − 1)/n', '1 − 1/n', '(n + 1)/(n + 2)'], '1/(k(k+1)) = 1/k − 1/(k+1) : somme télescopique.'),
M('Avec H<sub>n</sub> = 1 + 1/2 + … + 1/n, on a pour tout n ≥ 1 :', ['H<sub>2n</sub> − H<sub>n</sub> ≥ 1/2', 'H<sub>2n</sub> − H<sub>n</sub> ≤ 1/2', 'H<sub>2n</sub> − H<sub>n</sub> → 0', 'H<sub>n</sub> converge', 'H<sub>2n</sub> = 2H<sub>n</sub>'], 'Il y a n termes tous au moins égaux à 1/(2n). C’est ce qui prouve que H<sub>n</sub> diverge.'),
M('Nombre de parties de {1, …, 10} sans deux entiers consécutifs (vide comprise) :', ['144', '89', '55', '512', '120'], 'Le nombre pour n vérifie s<sub>n</sub> = s<sub>n−1</sub> + s<sub>n−2</sub>, avec s<sub>1</sub> = 2 et s<sub>2</sub> = 3.'),
M('La somme des C(n,k)(−1)<sup>k</sup> 3<sup>n−k</sup> pour k de 0 à n vaut :', ['2ⁿ', '4ⁿ', '(−2)ⁿ', '3ⁿ − 1', '0'], 'Binôme : (3 − 1)ⁿ.'),
M('Nombre de surjections d’un ensemble à 4 éléments sur un ensemble à 2 éléments :', ['14', '16', '12', '6', '8'], '2⁴ applications, moins les 2 constantes.'),
L('Nombre de diagonales d’un polygone convexe à 20 côtés.', ['170'], 'C(20,2) − 20 = 190 − 20.'),
R('Démontrer qu’un ensemble à n ≥ 1 éléments a autant de parties de cardinal pair que de cardinal impair.', 'Le binôme appliqué à (1 − 1)ⁿ = 0 donne que la somme alternée des C(n,k) est nulle. Les sommes paire et impaire sont donc égales, et leur total vaut 2ⁿ : chacune vaut 2<sup>n−1</sup>.')])
] }
};

let blanche = null;
try { blanche = JSON.parse(localStorage.getItem(CLE_BLANCHE)); } catch (_) {}
const sauverBlanche = () => { try { localStorage.setItem(CLE_BLANCHE, JSON.stringify(blanche)); } catch (_) {} };
const questionsDe = id => BLANCHES[id].exercices.flatMap(x => x.items);
const normaliser = s => String(s || '').toLowerCase().replace(/\s/g, '').replace(/−/g, '-').replace(/,/g, '.');

function boutonsBlanches() {
  return (typeof boutonsNiveaux === 'function' ? boutonsNiveaux() : '') + '<h3>Épreuves blanches, tout dans l’application</h3><p>1 h 30, niveau concours, correction expliquée.</p>' +
    (blanche && !blanche.finie && BLANCHES[blanche.id] ? bouton(`<b>Reprendre : ${BLANCHES[blanche.id].titre}</b>`, 'ep-breprendre', 'principal') : '') +
    Object.entries(BLANCHES).filter(([, b]) => !b.theme && !b.duree).map(([id, b]) => {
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
  const th = BLANCHES[id].theme;
  afficher((th ? retour('Retour au thème', `theme:${th}`) : retour('Toutes les épreuves', 'onglet:annales')) + `<h2>${BLANCHES[id].titre}</h2>
    <p>${th ? '20 minutes' : '1 h 30'}, sans calculatrice. Il n’est pas nécessaire de tout traiter. Réponses brutes : écris une fraction sous la forme 3/4. QCM : juste +1, faux −0,25. Réponses brutes et rédigées : 1 point, sans pénalité. Le chrono continue même si tu quittes l’application.</p>` +
    (blanche && !blanche.finie ? '<p class="explication">Commencer effacera la copie en cours.</p>' : '') +
    bouton('Commencer', `ep-bdebut:${id}`, 'principal'));
}
function commencerBlanche(id) {
  blanche = { id, fin: Date.now() + (BLANCHES[id].duree ? BLANCHES[id].duree * 60000 : DUREE_BLANCHE), reponses: {}, notes: {}, ordre: questionsDe(id).map(q => (q.t === 'M' ? melanger(q.c.map((_, j) => j)) : null)), finie: false, etape: 'epreuve' };
  sauverBlanche();
  sujetBlanche();
}
function sujetBlanche() {
  blanche.etape = 'epreuve';
  afficher(retour('Toutes les épreuves', 'onglet:annales') + '<p class="chrono" id="temps"></p>' +
    parcourir((q, i) => q.t === 'M'
      ? blanche.ordre[i].map(j => `<button class="choix${blanche.reponses[i] === j ? ' coche' : ''}" data-action="ep-bm:${i}-${j}">${q.c[j]}</button>`).join('')
      : q.t === 'L' ? `<input data-b="${i}" placeholder="Ta réponse" autocomplete="off">` : `<p class="info">À rédiger sur papier.</p>${bouton('Copier la demande de note pour une IA', `ep-bcopier:${i}`)}`) +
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
        const juste = q.r.includes(normaliser(r));
        return `<p class="explication ${juste ? 'ok' : 'ko'}">${juste ? 'Juste.' : 'Faux ou sans réponse.'} Réponse : <b>${q.r[0]}</b>. ${q.e}</p>`;
      }
      return `<p class="explication">${q.e}</p>${bouton('Copier la demande de note pour une IA', `ep-bcopier:${i}`)}<div class="ligne">${[['0', 0], ['½', 0.5], ['1', 1]].map(([t, v]) =>
        `<button class="case${blanche.notes[i] === v ? ' coche' : ''}" data-action="ep-bnote:${i}_${v}">${t}</button>`).join('')}</div>`;
    }) + bouton('Voir mon total', 'ep-btotal', 'principal'));
}
// Prépare le message à coller dans une IA, avec la photo de la copie.
const texteBrut = html => { const d = document.createElement('div'); d.innerHTML = html.replace(/<sup>(.*?)<\/sup>/g, '^($1)').replace(/<sub>/g, '_'); return d.textContent; };
const consigneNotation = `Tu es correcteur de mathématiques du concours TeSciA. Je joins à ce message la ou les photos de ma réponse écrite à la main. Note ce que j'ai réellement écrit, pas ce que j'ai voulu dire.

Réponds dans cet ordre :
1. NOTE : une note sur 10, puis la note à reporter dans mon application (0, 0,5 ou 1).
2. Ce qui est juste.
3. Ce qui est faux ou manque, ligne par ligne.
4. Une rédaction modèle courte.

Si aucune photo n'est jointe, demande-la-moi et ne note rien. Si un passage est illisible, dis lequel au lieu de le deviner.`;
function copier(message, b) {
  const secours = () => {
    const z = document.createElement('textarea');
    z.value = message; z.rows = 8; z.style.width = '100%'; z.readOnly = true;
    b.after(z); z.select();
  };
  if (!navigator.clipboard) return secours();
  navigator.clipboard.writeText(message).then(() => (b.textContent = 'Copié : colle-le dans l’IA avec ta photo'), secours);
}
function copierDemande(i, b) {
  const q = questionsDe(blanche.id)[i];
  const donnees = BLANCHES[blanche.id].exercices.find(x => x.items.includes(q)).intro;
  // Le corrigé n'est joint qu'après l'épreuve, pour ne pas le dévoiler pendant.
  copier(`${consigneNotation}\n\n${donnees ? `Données de l'exercice : ${texteBrut(donnees)}\n\n` : ''}Question posée : ${texteBrut(q.q)}` +
    (blanche.etape === 'correction' ? `\n\nCorrigé de référence (une autre démonstration correcte vaut autant) : ${texteBrut(q.e)}` : ''), b);
}
function totalBlanche() {
  const qs = questionsDe(blanche.id), d = { M: 0, L: 0, R: 0 }, max = { M: 0, L: 0, R: 0 };
  if (qs.some((q, i) => q.t === 'R' && blanche.notes[i] === undefined)) return alert('Note d’abord toutes les questions rédigées (0, ½ ou 1).');
  qs.forEach((q, i) => {
    const r = blanche.reponses[i];
    max[q.t]++;
    if (q.t === 'M') d.M += r === undefined ? 0 : r === 0 ? 1 : -0.25;
    else if (q.t === 'L') d.L += q.r.includes(normaliser(r)) ? 1 : 0;
    else d.R += blanche.notes[i];
  });
  const points = d.M + d.L + d.R, sur100 = Math.round(Math.max(0, points) / qs.length * 1000) / 10;
  etat.scores[`blanche:${blanche.id}`] = { points, total: qs.length, sur100 };
  sauver();
  blanche.finie = true;
  sauverBlanche();
  afficher(`<h2>${BLANCHES[blanche.id].titre}</h2><p class="score">${fr(sur100)}/100</p>
    <p class="explication">QCM : ${fr(d.M)}/${max.M}<br>Réponses brutes : ${d.L}/${max.L}<br>Rédigées : ${fr(d.R)}/${max.R}<br><b>Total : ${fr(points)}/${qs.length}</b></p>` +
    bouton('Revoir la correction', 'ep-bcorrige') + (BLANCHES[blanche.id].theme ? bouton('Retour au thème', `theme:${BLANCHES[blanche.id].theme}`, 'principal') : bouton('Retour aux épreuves', 'onglet:annales', 'principal')));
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
  else if (a === 'ep-bcopier') copierDemande(Number(v), b);
});
