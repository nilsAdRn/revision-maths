// Séries « niveau concours » de chaque thème : 3 QCM, 2 réponses brutes, 1 question rédigée. La première réponse d'un QCM est la bonne.
(() => {
  const serie = (id, items) => {
    const t = THEMES.find(x => x.id === id);
    BLANCHES['t_' + id] = { titre: `${t.titre} · niveau concours`, theme: id, duree: 20, exercices: [X('M, L et R', '', items)] };
  };
  serie('logique', [
    M('La négation de « ∃M, ∀x ∈ ℝ, f(x) ≤ M » est :', ['∀M, ∃x ∈ ℝ, f(x) &gt; M', '∃M, ∀x ∈ ℝ, f(x) &gt; M', '∀M, ∀x ∈ ℝ, f(x) &gt; M', '∃M, ∃x ∈ ℝ, f(x) &gt; M', '∀M, ∃x ∈ ℝ, f(x) ≤ M'], 'On échange les deux quantificateurs et on nie l’inégalité. Cela signifie que f n’est pas majorée.'),
    M('Pour x réel, laquelle est une condition suffisante mais non nécessaire de x² &gt; 4 ?', ['x &gt; 3', '|x| &gt; 2', 'x &gt; −2', 'x ≠ 2', 'x² &gt; 1'], 'x &gt; 3 entraîne x² &gt; 9 &gt; 4, mais x = −5 vérifie x² &gt; 4 sans vérifier x &gt; 3. « |x| &gt; 2 » est équivalente.'),
    M('Pour n entier, « 8 divise n² − 1 » équivaut à :', ['n est impair', 'n est pair', 'n − 1 est multiple de 8', 'n est premier', 'n + 1 est multiple de 4'], 'Si n = 2k + 1, n² − 1 = 4k(k + 1) et k(k + 1) est pair. Si n est pair, n² − 1 est impair.'),
    L('Nombre de parties A de {1, …, 6} telles que A contienne 1 ou 2 (ou les deux).', ['48'], 'Complémentaire : 2⁶ − 2⁴ = 48.'),
    L('Sur 100 élèves, 60 font maths, 45 physique et 20 ni l’un ni l’autre. Combien font les deux ?', ['25'], '80 font au moins l’un des deux : 60 + 45 − 80 = 25.'),
    R('Démontrer que √3 est irrationnel.', 'Par l’absurde : √3 = p/q irréductible. Alors p² = 3q², donc 3 divise p² puis p (3 premier). Avec p = 3k : q² = 3k², donc 3 divise q. Contradiction avec l’irréductibilité.')]);
  serie('algebre', [
    M('L’ensemble des réels m tels que x² + mx + m + 3 &gt; 0 pour tout réel x est :', [']−2 ; 6[', '[−2 ; 6]', ']−6 ; 2[', ']−∞ ; −2[ ∪ ]6 ; +∞[', ']−3 ; +∞['], 'Il faut Δ = m² − 4m − 12 = (m − 6)(m + 2) &lt; 0.'),
    M('Les solutions de √(x + 6) = x sont :', ['3 seulement', '−2 et 3', '−2 seulement', '6 seulement', 'il n’y en a pas'], 'On élève au carré : x² − x − 6 = 0, soit x = 3 ou −2. Il faut x ≥ 0 : −2 est une solution parasite.'),
    M('L’ensemble des solutions de |x − 1| + |x + 2| = 3 est :', ['[−2 ; 1]', '{−2 ; 1}', '{0}', '∅', '[−1 ; 2]'], 'La somme des distances à 1 et à −2 vaut au moins 3, avec égalité exactement entre les deux points.'),
    L('x₁ et x₂ sont les racines de x² − 5x + 3 = 0. Valeur de x₁² + x₂².', ['19'], '(x₁ + x₂)² − 2x₁x₂ = 25 − 6.'),
    L('Nombre d’entiers x vérifiant (x − 1)/(x − 4) ≤ 0.', ['3'], 'L’ensemble est [1 ; 4[ : les entiers 1, 2, 3.'),
    R('Démontrer que, pour a &gt; 0 et b &gt; 0, (a + b)(1/a + 1/b) ≥ 4.', 'Le membre de gauche vaut 2 + a/b + b/a. Or a/b + b/a − 2 = (a − b)²/(ab) ≥ 0.')]);
  serie('fonctions', [
    M('La dérivée de x e<sup>1/x</sup> est :', ['(1 − 1/x) e<sup>1/x</sup>', '(1 + 1/x) e<sup>1/x</sup>', 'e<sup>1/x</sup>', '−e<sup>1/x</sup>/x', '(1 − x) e<sup>1/x</sup>'], 'e<sup>1/x</sup> + x × (−1/x²) e<sup>1/x</sup>.'),
    M('x³ − 3x + m = 0 a trois solutions distinctes exactement pour m dans :', [']−2 ; 2[', '[−2 ; 2]', ']−1 ; 1[', ']0 ; 2[', 'ℝ'], 'Les extremums valent m + 2 (en −1) et m − 2 (en 1) : ils doivent être de signes stricts opposés.'),
    M('Le minimum de x + 4/x sur ]0 ; +∞[ vaut :', ['4', '2', '5', '0', 'il n’existe pas'], 'La dérivée 1 − 4/x² s’annule en 2.'),
    L('Réel a tel que la droite y = ax soit tangente à la courbe de exp.', ['e'], 'Au point t : e<sup>t</sup> = a et e<sup>t</sup> = at, donc t = 1.'),
    L('Nombre de solutions de e<sup>x</sup> = x + 2.', ['2'], 'e<sup>x</sup> − x − 2 décroît puis croît, minimum −1 en 0, limites +∞.'),
    R('Démontrer que e<sup>x</sup> ≥ x + 1 pour tout réel x.', 'h(x) = e<sup>x</sup> − x − 1 a pour dérivée e<sup>x</sup> − 1, négative puis positive : minimum h(0) = 0.')]);
  serie('geometrie', [
    M('La distance de l’origine à la droite 3x + 4y − 10 = 0 vaut :', ['2', '10', '10/7', '√2', '5/2'], '|−10|/√(3² + 4²) = 2.'),
    M('A(−1 ; 0), B(3 ; 0). L’ensemble des M tels que MA·MB = 5 est :', ['le cercle de centre (1 ; 0) et de rayon 3', 'le cercle de centre (1 ; 0) et de rayon √5', 'le cercle de diamètre [AB]', 'une droite', 'le cercle de centre (0 ; 0) et de rayon 3'], 'MA·MB = MI² − AB²/4 = MI² − 4, donc MI² = 9.'),
    M('La droite y = x + k est tangente au cercle x² + y² = 2 pour :', ['k = 2 ou k = −2', 'k = √2 ou k = −√2', 'k = 2 seulement', 'k = 1 ou k = −1', 'k = 4 ou k = −4'], 'La distance au centre |k|/√2 doit valoir √2.'),
    L('Aire du triangle de sommets (0 ; 0), (6 ; 0), (2 ; 5).', ['15'], 'Base 6, hauteur 5.'),
    L('Un triangle a pour côtés 5, 7 et 8. Cosinus de l’angle opposé au côté 7.', ['1/2', '0.5'], '(25 + 64 − 49)/80 = 1/2.'),
    R('I est le milieu de [AB]. Démontrer que MA² + MB² = 2 MI² + AB²/2.', 'En vecteurs, MA = MI + IA et MB = MI − IA. En ajoutant les carrés, les produits scalaires se compensent : 2MI² + 2IA², avec IA = AB/2.')]);
  serie('probabilites', [
    M('3 boules rouges et 2 blanches ; on en tire deux sans remise. Probabilité qu’elles soient de même couleur :', ['2/5', '13/25', '3/10', '1/2', '3/5'], '(3 × 2 + 2 × 1)/(5 × 4) = 8/20.'),
    M('Une maladie touche 1 % des gens. Un test est positif chez 99 % des malades et 1 % des non-malades. Probabilité d’être malade si le test est positif :', ['1/2', '99/100', '1/100', '9/10', '2/3'], 'Malades positifs : 0,0099. Sains positifs : 0,0099. La moitié des positifs sont malades.'),
    M('X est le résultat d’un dé équilibré. E(X²) vaut :', ['91/6', '49/4', '7/2', '35/12', '21'], '(1 + 4 + 9 + 16 + 25 + 36)/6. Ne pas confondre avec E(X)².'),
    L('A et B indépendants, P(A) = 1/3, P(B) = 1/4. Probabilité que ni A ni B ne se réalise.', ['1/2', '0.5'], '2/3 × 3/4.'),
    L('Nombre minimal de lancers d’une pièce pour avoir au moins un pile avec une probabilité ≥ 0,99.', ['7'], 'Il faut 2ⁿ ≥ 100.'),
    R('Démontrer que si A et B sont indépendants, alors A et le contraire de B le sont aussi.', 'P(A ∩ non B) = P(A) − P(A ∩ B) = P(A) − P(A)P(B) = P(A)(1 − P(B)) = P(A)P(non B).')]);
  serie('suites', [
    M('u<sub>0</sub> = 1 et u<sub>n+1</sub> = u<sub>n</sub>/(1 + u<sub>n</sub>). Alors u<sub>n</sub> vaut :', ['1/(n + 1)', '1/2ⁿ', '1/(2n + 1)', 'n/(n + 1)', '1/(n² + 1)'], 'La suite 1/u<sub>n</sub> est arithmétique de raison 1.'),
    M('La limite de (2ⁿ + 3ⁿ)<sup>1/n</sup> est :', ['3', '5', '2', '1', '+∞'], 'On factorise 3ⁿ : 3 × (1 + (2/3)ⁿ)<sup>1/n</sup>.'),
    M('u<sub>0</sub> = 0 et u<sub>n+1</sub> = √(2 + u<sub>n</sub>). La suite est :', ['croissante et converge vers 2', 'croissante et tend vers +∞', 'décroissante et converge vers −1', 'non monotone', 'croissante et converge vers √2'], 'Par récurrence 0 ≤ u<sub>n</sub> ≤ u<sub>n+1</sub> ≤ 2 ; la limite vérifie ℓ² = ℓ + 2 et ℓ ≥ 0.'),
    L('Limite de 1 + 2/3 + (2/3)² + … + (2/3)ⁿ.', ['3'], '1/(1 − 2/3).'),
    L('u<sub>0</sub> = 2 et u<sub>n+1</sub> = 3u<sub>n</sub> − 2. Valeur de u<sub>5</sub>.', ['244'], 'u<sub>n</sub> − 1 = 3ⁿ.'),
    R('Démontrer que n! ≥ 2<sup>n−1</sup> pour tout n ≥ 1.', 'Vrai pour n = 1. Si n! ≥ 2<sup>n−1</sup>, alors (n + 1)! = (n + 1) n! ≥ 2 × 2<sup>n−1</sup> = 2ⁿ car n + 1 ≥ 2.')]);
  serie('denombrement', [
    M('Nombre de façons d’aligner 5 personnes dont deux précises sont côte à côte :', ['48', '24', '120', '60', '72'], '4! blocs, puis 2 ordres à l’intérieur du bloc.'),
    M('Nombre de chemins de (0 ; 0) à (4 ; 3) par pas d’une unité vers la droite ou vers le haut :', ['35', '12', '21', '128', '210'], 'On choisit les 3 pas vers le haut parmi 7.'),
    M('La somme des C(n,k)² pour k de 0 à n vaut :', ['C(2n,n)', '4ⁿ', '2ⁿ', 'C(n,2)', '(n!)²'], 'On choisit n éléments parmi deux groupes de n, avec C(n,k) = C(n,n−k).'),
    L('Nombre d’anagrammes de MISSISSIPPI.', ['34650'], '11!/(4! × 4! × 2!).'),
    L('Nombre de poignées de main entre 15 personnes (une par paire).', ['105'], 'C(15,2).'),
    R('Démontrer que k C(n,k) = n C(n−1,k−1), puis calculer la somme des k C(n,k).', 'Les deux membres comptent les comités de k personnes avec un chef choisi parmi elles. La somme vaut n fois la somme des C(n−1,j), soit n 2<sup>n−1</sup>.')]);
  serie('limites', [
    M('En 1, (x³ − 1)/(x − 1) tend vers :', ['3', '0', '1', '+∞', 'aucune limite'], 'x³ − 1 = (x − 1)(x² + x + 1).'),
    M('En +∞, (ln x)²/√x tend vers :', ['0', '+∞', '1', '2', 'aucune limite'], 'Toute puissance de x l’emporte sur toute puissance de ln x.'),
    M('La courbe de (x² + 1)/(x − 1) a en +∞ pour asymptote :', ['y = x + 1', 'y = x', 'y = x − 1', 'y = 1', 'elle n’en a pas'], '(x² + 1)/(x − 1) = x + 1 + 2/(x − 1).'),
    L('Limite en 0 de (√(1 + x) − 1)/x.', ['1/2', '0.5'], 'Quantité conjuguée : 1/(√(1 + x) + 1).'),
    L('Nombre de points d’inflexion de x ↦ x⁴ − 6x².', ['2'], 'f″(x) = 12x² − 12 change de signe en −1 et 1.'),
    R('Démontrer par convexité que (1 + x)ⁿ ≥ 1 + nx pour x ≥ −1 et n ≥ 1.', 'f(x) = (1 + x)ⁿ a pour dérivée seconde n(n − 1)(1 + x)<sup>n−2</sup> ≥ 0 sur [−1 ; +∞[ : f est convexe, donc au-dessus de sa tangente en 0, y = 1 + nx.')]);
  serie('logarithme', [
    M('Les solutions de ln x + ln(x − 3) = ln 4 sont :', ['4 seulement', '−1 et 4', '−1 seulement', '7/2', 'il n’y en a pas'], 'x(x − 3) = 4 donne 4 ou −1, mais il faut x &gt; 3.'),
    M('L’ensemble des solutions de ln(x² − 3) &lt; 0 est :', [']−2 ; −√3[ ∪ ]√3 ; 2[', ']−2 ; 2[', ']√3 ; 2[', ']−∞ ; 2[', ']−√3 ; √3['], 'Il faut 0 &lt; x² − 3 &lt; 1, soit 3 &lt; x² &lt; 4.'),
    M('En +∞, ln(x² + 1) − 2 ln x tend vers :', ['0', '1', '+∞', '−∞', '2'], 'C’est ln(1 + 1/x²).'),
    L('Sachant que log₁₀ 2 ≈ 0,30103, combien de chiffres a 2¹⁰⁰ ?', ['31'], '100 × 0,30103 = 30,103, donc 31 chiffres.'),
    L('Maximum de ln(x)/x².', ['1/(2e)'], 'La dérivée (1 − 2 ln x)/x³ s’annule en √e ; la valeur est (1/2)/e.'),
    R('Démontrer que ln x &lt; √x pour tout x &gt; 0.', 'h(x) = √x − ln x a pour dérivée (√x − 2)/(2x) : minimum en 4, où h(4) = 2 − 2 ln 2 = 2(1 − ln 2) &gt; 0.')]);
  serie('trigonometrie', [
    M('Nombre de solutions de sin 2x = sin x dans [0 ; 2π[ :', ['4', '2', '3', '5', '6'], 'sin x (2 cos x − 1) = 0 : 0, π, π/3 et 5π/3.'),
    M('cos(π/12) vaut :', ['(√6 + √2)/4', '(√6 − √2)/4', '√3/4', '(√3 + 1)/4', '√2/3'], 'π/12 = π/3 − π/4, puis formule d’addition.'),
    M('Le maximum de sin x + cos x vaut :', ['√2', '2', '1', '√3', '3/2'], 'sin x + cos x = √2 sin(x + π/4).'),
    L('Si cos x = 3/5, valeur de cos 2x.', ['-7/25', '-0.28'], '2 × 9/25 − 1.'),
    L('Plus petite période strictement positive de sin(3x) + cos(2x).', ['2π', '2pi'], 'Périodes 2π/3 et π : le plus petit multiple commun est 2π.'),
    R('Démontrer que |sin x| ≤ |x| pour tout réel x.', 'Pour x ≥ 0, x − sin x a pour dérivée 1 − cos x ≥ 0 et vaut 0 en 0, donc sin x ≤ x. De même x + sin x ≥ 0. Les deux fonctions comparées sont paires, d’où le résultat pour x &lt; 0.')]);
  serie('arithmetique', [
    M('Le dernier chiffre de 3<sup>2027</sup> est :', ['7', '3', '9', '1', '5'], 'Cycle 3, 9, 7, 1 et 2027 ≡ 3 [4].'),
    M('Si n ≡ 3 [5], alors n² + n est congru modulo 5 à :', ['2', '0', '1', '3', '4'], '9 + 3 = 12.'),
    M('Deux entiers naturels ont pour PGCD 6 et pour produit 720. Leur PPCM est :', ['120', '60', '4320', '714', '30'], 'PGCD × PPCM = produit.'),
    L('Nombre de zéros à la fin de 100!.', ['24'], 'On compte les facteurs 5 : 20 + 4.'),
    L('Plus petit entier naturel x tel que 5x ≡ 1 [17].', ['7'], '5 × 7 = 35 = 2 × 17 + 1.'),
    R('Démontrer qu’il existe une infinité de nombres premiers.', 'Par l’absurde : si p₁, …, p<sub>k</sub> sont tous les premiers, N = p₁…p<sub>k</sub> + 1 admet un diviseur premier, qui est l’un des p<sub>i</sub> et divise donc 1. Contradiction.')]);
  serie('complexes', [
    M('(1 − i)⁶ vaut :', ['8i', '−8i', '8', '−8', '64i'], '(1 − i)² = −2i et (−2i)³ = 8i.'),
    M('Si |z| = 1 et z ≠ 1, alors (1 + z)/(1 − z) est :', ['imaginaire pur', 'réel', 'de module 1', 'égal à z', 'réel positif'], 'Avec z = e<sup>iθ</sup>, le quotient vaut i/tan(θ/2) (et 0 pour z = −1).'),
    M('Le produit des quatre solutions de z⁴ = 1 vaut :', ['−1', '1', '0', 'i', '−i'], '1 × i × (−1) × (−i) = −1.'),
    L('Valeur de |(3 + 4i)/(1 − 2i)|².', ['5'], '25/5.'),
    L('Plus petit n ≥ 1 tel que ((1 + i)/√2)ⁿ = 1.', ['8'], 'C’est e<sup>iπ/4</sup>.'),
    R('Démontrer que |z + z′|² + |z − z′|² = 2(|z|² + |z′|²).', 'On développe |w|² = w × conjugué de w. Les termes croisés z z̄′ + z̄ z′ apparaissent avec des signes opposés et se compensent.')]);
})();
