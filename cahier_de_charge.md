Cahier des Charges : Site Web "Burkina Découverte" - Tourisme au Burkina Faso
1. Objectifs du Projet
Cible : Voyageurs nationaux et internationaux, touristes, expatriés, agences de voyage.

Style : Authentique, chaleureux, moderne avec des touches culturelles burkinabè.

Contrainte technique : Code HTML/CSS/JS pur (Vanilla), sans frameworks, structuré de manière claire et maintenable.

2. Identité Visuelle (Design)
2.1 Palette de Couleurs
Élément	Couleur	Code Hex
Primaire (Terre)	Ocre / Terre de Latérite	#B76E2E
Secondaire (Nature)	Vert Savane	#2E7D32
Accent (Soleil)	Orange Doré	#F9A826
Fond clair	Beige Sable	#FEF7E9
Fond foncé	Brun Terreux	#5D3A1A
Texte principal	Gris Anthracite	#333333
Blanc pur	-	#FFFFFF
2.2 Typographie
Titres : Police 'Montserrat' (Google Fonts) - Aspect moderne et élégant

Corps de texte : Police 'Open Sans' (Google Fonts) - Excellente lisibilité

2.3 Éléments Graphiques
Glassmorphism : Barre de navigation translucide avec flou d'arrière-plan.

Cards : Utiliser des cartes blanches avec des ombres portées douces (box-shadow) et des bordures arrondies (16px).

Effets : Transitions de survol (hover) sur les boutons et les cartes (légère élévation).

Bordures décoratives : Touches de couleurs (vert, jaune, rouge) sur certains éléments.

3. Structure de la Landing Page
Le site doit être une Single Page découpée comme suit :

3.1 Navigation (Sticky)
Logo à gauche : "Burkina Découverte" avec icône de baobab.

Liens à droite : Accueil, Destinations, Expériences, Infos, Contact.

Comportement : Reste fixe en haut au défilement, fond blanc translucide avec effet de flou.

3.2 Section Hero
Fond : Grande image des Falaises de Sindou ou du Parc W.

Badge : "Explorez le Burkina Faso - Pays des Hommes Intègres".

Titre H1 : "Osez l'aventure burkinabè".

Sous-titre : "Entre traditions, nature et authenticité".

Barre de recherche : Champ "Où voulez-vous aller ?" (simulation visuelle).

Boutons CTA : "Découvrir" et "Nos circuits".

3.3 Section Destinations Incontournables
Titre : "Explorez nos destinations".

Mise en page : Grille de 4 cartes (2x2 sur desktop, 1 colonne sur mobile).

Carte	Image	Description
Ouagadougou	Palais de Kossyam	"Capitale culturelle, festivals, artisanat"
Bobo-Dioulasso	Mosquée de Dioulassoba	"Ambiance conviviale, quartier historique"
Banfora	Cascades de Karfiguéla	"Cascades, pics de Sindou, verdure"
Parc W	Éléphants / Savane	"Safari, faune exceptionnelle"
3.4 Section Expériences à Vivre
Titre : "Vivez des expériences uniques".

Mise en page : Grille de 3 cartes alignées horizontalement.

Carte	Icône	Description
Immersions culturelles	Masque traditionnel	"Festivals, rencontres avec les artisans, villages traditionnels"
Randonnées et nature	Montagne	"Falaises de Sindou, Cascades de Banfora, Parc national"
Expéditions aventure	4x4 / Sac à dos	"Carnaval de Loumbila, Gorom-Gorom, marché aux bestiaux"
3.5 Section Météo / Meilleure Période
Fond : Dégradé ocre/orange.

Titre : "Quand partir au Burkina ?".

Information principale : "Novembre à février (saison sèche et fraîche)".

Widget : Petit tableau indicatif des températures par mois.

Conseil : "Évitez la saison des pluies (juin à septembre)".

3.6 Section Témoignages (Carrousel)
Titre : "Ils ont voyagé avec nous".

Contenu : Carrousel d'avis avec navigation par flèches.

Chaque témoignage contient :

Photo de profil (avatar)

Nom et pays du voyageur

5 étoiles (notation)

Texte du témoignage

3.7 Section Contact / Newsletter
Carte large : Fond dégradé ocre/orange.

Titre : "Préparez votre voyage".

Sous-titre : "Recevez notre guide gratuit par email".

Formulaire : Champ email + bouton "S'inscrire".

Coordonnées : Email, téléphone, adresse (Office du Tourisme).

3.8 Pied de page (Footer)
Colonnes :

Logo + description courte

Liens rapides

Coordonnées de contact

Icônes réseaux sociaux (Facebook, Instagram, YouTube, Twitter)

Copyright : "© 2026 Burkina Découverte - Tous droits réservés"

4. Fonctionnalités et Interactivité (JavaScript)
4.1 Navigation
Smooth Scroll : Défilement fluide entre les sections lors du clic sur les liens.

Menu actif : Surlignage du lien correspondant à la section visible.

Sticky Navigation : Barre fixe au défilement avec effet de flou.

4.2 Bouton Scroll-to-Top
Apparition : Après 300px de défilement vertical.

Position : Bas à droite, forme circulaire avec icône flèche.

Action : Retour en haut avec animation fluide.

4.3 Scroll Reveal (Animations)
Principe : Les éléments apparaissent avec un effet de fondu vers le haut.

Déclencheur : Intersection Observer API.

Éléments concernés : Cartes, titres, images.

4.4 Carrousel de Témoignages
Navigation : Flèches gauche/droite et points indicateurs.

Auto-play : Optionnel avec pause au survol.

5. Spécifications Techniques du Code
HTML5 : Utiliser des balises sémantiques (<header>, <nav>, <section>, <footer>).

CSS3 :

Utiliser des variables CSS (:root) pour les couleurs et transitions.

Utiliser Flexbox et Grid pour le positionnement.

Responsive : Menu hamburger sur mobile, adaptation des grilles.

JavaScript : Code clair, utilisant addEventListener et Intersection Observer. Éviter les bibliothèques lourdes.

6. Exemple de Ton du Contenu
Le contenu textuel doit refléter l'authenticité, la chaleur humaine et la richesse culturelle du Burkina Faso.

Exemples :

"Bienvenue au pays des hommes intègres, où chaque rencontre est une invitation au voyage."

"Du Sahel aux cascades verdoyantes, laissez-vous surprendre par la diversité burkinabè."

"Entre traditions ancestrales et modernité, le Burkina Faso vous ouvre ses portes."


