/**
 * Bibliothèque payante des abonnés — catalogue piloté par les données.
 * Le contenu complet (sections) n'est JAMAIS envoyé aux non-abonnés :
 * les pages publiques n'affichent que les métadonnées (titre, description).
 * Pour ajouter un document : ajoutez une entrée ici (minTier = formule minimale),
 * ou déposez un PDF dans content-protected/ et référencez-le via `file`.
 * Niveaux d'accès : 1 = NORMAL, 2 = PRO, 3 = PRO MAX.
 */
export type LibraryItem = {
  id: string;
  title: string;
  description: string;
  category: string;
  level: "Débutant" | "Intermédiaire" | "Avancé";
  kind: "Cours PDF" | "Fiche pratique" | "Exercices" | "Quiz";
  minTier: 1 | 2 | 3;
  icon: string;
  file?: string; // PDF protégé dans content-protected/ (jamais dans public/)
  sections: { heading: string; body: string }[];
};

export const libraryCategories = [
  "Fondamentaux", "Cartes et modèles ECMWF / GFS", "Satellite et radar",
  "Nuages, pluie, neige et orages", "Climat de la France et de l’Europe", "Exercices et quiz",
];

export const libraryItems: LibraryItem[] = [
  {
    id: "fondamentaux-pression-vent", icon: "🧭", kind: "Cours PDF", level: "Débutant", minTier: 1,
    category: "Fondamentaux", title: "Pression atmosphérique et vent : le guide complet",
    description: "Isobares, gradient de pression, force de Coriolis et règle de Buys-Ballot, avec exemples commentés.",
    sections: [
      { heading: "Lire un champ de pression", body: "La pression réduite au niveau de la mer se trace en isobares, le plus souvent tous les 4 hPa. Plus les isobares sont resserrées, plus le gradient de pression est fort et plus le vent est soutenu. Une dépression (L ou D) attire l'air en rotation antihoraire dans l'hémisphère Nord ; un anticyclone (H ou A) le repousse en rotation horaire. Retenez la règle de Buys-Ballot : dos au vent, les basses pressions sont à votre gauche dans l'hémisphère Nord." },
      { heading: "Vent géostrophique et frottement", body: "En altitude, l'équilibre entre force de gradient de pression et force de Coriolis donne un vent parallèle aux isobares : le vent géostrophique. Près du sol, le frottement ralentit le vent et le fait dévier vers les basses pressions d'environ 20 à 40 degrés. C'est pourquoi le vent observé en station rentre légèrement vers le centre d'une dépression, alimentant l'ascendance et donc les précipitations." },
      { heading: "Exercice guidé", body: "Sur une carte d'analyse du jour, repérez le centre dépressionnaire le plus proche, tracez la direction du vent attendu dans votre ville, puis comparez avec l'observation réelle. Écart de direction supérieur à 45 degrés ? Cherchez l'explication : brise locale, relief, ou front en approche." },
    ],
  },
  {
    id: "lire-carte-surface", icon: "🗺️", kind: "Fiche pratique", level: "Débutant", minTier: 1,
    category: "Fondamentaux", title: "Lire une carte météo de surface en 10 minutes",
    description: "Méthode pas à pas : centres d'action, fronts, pointages et rédaction d'un mini-bulletin.",
    sections: [
      { heading: "La méthode en cinq temps", body: "1) Repérez les centres d'action et le flux général. 2) Localisez les fronts et leur sens de déplacement. 3) Évaluez l'humidité : points de rosée proches de la température = air saturé, brouillard ou pluie probable. 4) Zoomez sur votre région : vent, nébulosité, temps présent des stations. 5) Comparez avec la carte de la veille pour mesurer la vitesse d'évolution des systèmes." },
      { heading: "Décoder un pointage", body: "Chaque station affiche température (en haut à gauche), point de rosée (en bas à gauche), vent en barbules (une barbule pleine = 10 nœuds), couverture nuageuse au centre et symbole du temps présent. Un point de rosée égal à la température signale la saturation : brouillard, bruine ou pluie en cours." },
    ],
  },
  {
    id: "ecmwf-vs-gfs", icon: "🖥️", kind: "Cours PDF", level: "Intermédiaire", minTier: 2,
    category: "Cartes et modèles ECMWF / GFS", title: "ECMWF contre GFS : comparer les modèles comme un pro",
    description: "Résolution, échéances, biais connus et méthode de comparaison des champs de précipitation accumulée.",
    sections: [
      { heading: "Deux modèles, deux philosophies", body: "Le modèle européen ECMWF (IFS HRES) tourne à environ 9 km de résolution avec des sorties toutes les 12 heures jusqu'à 15 jours ; le GFS américain tourne à environ 13 km (0,25°) avec des sorties toutes les 6 heures jusqu'à 16 jours. En vérification objective, l'ECMWF devance légèrement le GFS sur les champs de géopotentiel à moyenne échéance, mais aucun modèle ne gagne partout : le GFS réagit plus vite grâce à ses runs fréquents." },
      { heading: "Comparer les précipitations accumulées", body: "Ne comparez jamais une carte d'accumulation sans vérifier trois choses : l'heure d'initialisation du run, l'échéance finale (+240 h, +360 h…) et l'unité (mm ou pouces). Un écart de 20 mm entre modèles sur les Cévennes à +360 h n'est pas une erreur : c'est la dispersion normale à longue échéance. La bonne pratique : regarder la tendance commune (signal), pas le chiffre exact d'un seul run." },
      { heading: "Quand les modèles divergent", body: "Divergence forte = incertitude forte. Dans ce cas, appuyez-vous sur les ensembles (EPS pour l'ECMWF, GEFS pour le GFS) : la dispersion des membres quantifie l'incertitude, et la probabilité d'un seuil (par exemple plus de 10 mm) est plus honnête qu'une valeur déterministe unique." },
    ],
  },
  {
    id: "analyse-500hpa", icon: "📈", kind: "Cours PDF", level: "Intermédiaire", minTier: 2,
    category: "Cartes et modèles ECMWF / GFS", title: "Analyse synoptique à 500 hPa : dorsales et talwegs",
    description: "Lire le géopotentiel, repérer les ondes de Rossby et anticiper les changements de régime.",
    sections: [
      { heading: "Pourquoi 500 hPa ?", body: "Vers 5 500 m, le frottement disparaît et le vent suit le géopotentiel : c'est le niveau de pilotage des systèmes de surface. Une dorsale (hautes valeurs) correspond à de l'air chaud et stable ; un talweg (basses valeurs) à de l'air froid et instable. Les dépressions de surface se creusent préférentiellement en aval (à l'est) des talwegs d'altitude." },
      { heading: "Ondes et régimes", body: "Le flux d'ouest ondule en ondes de Rossby. Flux zonal rapide = dépressions atlantiques successives sur la France et l'Europe du Nord. Flux méridien bloqué = dorsale persistante, sécheresse ou, selon la position, descente d'air froid et épisodes pluvieux méditerranéens. Identifier le régime en cours est la première étape d'une prévision à 7-15 jours." },
    ],
  },
  {
    id: "satellite-radar", icon: "🛰️", kind: "Cours PDF", level: "Intermédiaire", minTier: 2,
    category: "Satellite et radar", title: "Lire les images satellite et radar",
    description: "Canaux visible, infrarouge et vapeur d'eau ; réflectivité radar et estimation des pluies.",
    sections: [
      { heading: "Les trois canaux essentiels", body: "Le canal visible montre la lumière réfléchie : excellent le jour pour la texture des nuages, inutilisable la nuit. L'infrarouge mesure la température au sommet des nuages : plus c'est froid (blanc éclatant en palette inversée), plus le nuage est haut et potentiellement actif. Le canal vapeur d'eau révèle la circulation en moyenne et haute troposphère, même sans nuages : zones sombres = air sec subsident, zones claires = air humide ascendant." },
      { heading: "Le radar en pratique", body: "Le radar mesure la réflectivité des hydrométéores : en dBZ, 20 dBZ = pluie faible, 35 dBZ = pluie modérée à forte, 50 dBZ et plus = cœur convectif intense, grêle possible. Limites à connaître : le faisceau s'élève avec la distance (il peut passer au-dessus des pluies basses loin du radar), et le relief masque certaines zones, notamment en montagne." },
    ],
  },
  {
    id: "orages-convection", icon: "⛈️", kind: "Cours PDF", level: "Avancé", minTier: 3,
    category: "Nuages, pluie, neige et orages", title: "Orages et convection profonde : prévoir l'instabilité",
    description: "CAPE, CIN, cisaillement, soulèvement : les ingrédients d'un épisode orageux organisé.",
    sections: [
      { heading: "Les trois ingrédients", body: "Un orage exige instabilité (air chaud et humide en basses couches, air froid en altitude), humidité suffisante et un mécanisme de soulèvement (front, relief, convergence, chauffage diurne). La CAPE quantifie l'énergie disponible pour les ascendances ; le cisaillement vertical du vent organise les cellules et conditionne leur sévérité : supercellules et lignes de grain naissent d'un fort cisaillement." },
      { heading: "Lire un sondage", body: "Sur un émagramme, comparez le profil de température à la courbe d'état d'une parcelle soulevée : l'aire positive entre les deux est la CAPE, l'aire négative près du sol est la CIN, le « couvercle » qui empêche le déclenchement. Un couvercle fort le matin suivi d'un forçage l'après-midi est le scénario classique des orages violents de fin de journée." },
    ],
  },
  {
    id: "neige-limite-pluie-neige", icon: "❄️", kind: "Fiche pratique", level: "Intermédiaire", minTier: 2,
    category: "Nuages, pluie, neige et orages", title: "Neige : prévoir la limite pluie-neige",
    description: "Isotherme 0 °C, température du thermomètre mouillé et effets du relief sur les chutes de neige.",
    sections: [
      { heading: "Le bon indicateur", body: "La limite pluie-neige se situe typiquement 200 à 400 m sous l'isotherme 0 °C, mais le paramètre le plus fiable est la température du thermomètre mouillé : la neige atteint le sol quand elle reste inférieure ou égale à environ 1 °C sur toute la colonne. En air sec, l'évaporation refroidit la colonne et la neige peut tomber alors qu'il fait 3 ou 4 °C au sol au début de l'épisode." },
      { heading: "Cas des Alpes et des Pyrénées", body: "Sur les Alpes et les Pyrénées, les versants exposés au flux humide de nord-ouest reçoivent l'essentiel des chutes par soulèvement orographique, tandis que les versants sous le vent restent secs par effet de foehn. Une différence de 500 m d'altitude peut séparer pluie battante à Grenoble et 20 cm de neige à Chamrousse : toujours raisonner en altitude, jamais en moyenne régionale." },
    ],
  },
  {
    id: "climat-france-europe", icon: "🇫🇷", kind: "Cours PDF", level: "Intermédiaire", minTier: 2,
    category: "Climat de la France et de l’Europe", title: "Climat de la France et de l'Europe : les grands mécanismes",
    description: "Anticyclone des Açores, flux atlantiques, mistral, épisodes cévenols et climats régionaux français.",
    sections: [
      { heading: "Le duel Açores – dépressions atlantiques", body: "Le climat français est gouverné par deux centres d'action : l'anticyclone des Açores, qui apporte stabilité et temps sec surtout en été, et les dépressions atlantiques qui défilent de la Bretagne vers la mer du Nord en hiver. Entre les deux, les flux de sud remontent l'air chaud méditerranéen, et les flux d'est continentaux apportent les grands froids. Le mistral et la tramontane naissent quand une dépression se creuse sur le golfe de Gênes." },
      { heading: "Épisodes méditerranéens intenses", body: "Les épisodes de pluie les plus intenses en France sont souvent liés à des gouttes froides d'altitude qui stationnent sur la Méditerranée occidentale, aspirant un air humide que les Cévennes et les Alpes du Sud soulèvent : 200 à 400 mm en 24 h et des crues éclair. C'est le mécanisme des épisodes cévenols d'automne, surveillés par radar et modèles à maille fine." },
      { heading: "Climats régionaux", body: "Océanique à Brest (hivers doux, pluies fréquentes), continental à Strasbourg (étés chauds, hivers froids), méditerranéen à Marseille (étés secs, automnes pluvieux), montagnard à Chamonix (neige durable). Les minima hivernaux les plus bas se relèvent dans l'Est et en montagne ; les maxima records, dans le Sud-Est lors des canicules bloquantes." },
    ],
  },
  {
    id: "europe-previsions-pratique", icon: "🌦️", kind: "Exercices", level: "Avancé", minTier: 3,
    category: "Climat de la France et de l’Europe", title: "Étude de cas : construire la prévision France/Europe à 7 jours",
    description: "Workflow complet d'un prévisionniste : modèles, ensembles, satellite et rédaction du bulletin.",
    sections: [
      { heading: "Le workflow", body: "1) Situation du jour : analyse de surface, image satellite Meteosat, minima et maxima relevés. 2) Régime d'altitude à 500 hPa sur 7 jours (ECMWF, GFS, ICON). 3) Champs de précipitation accumulée par tranche de 24 h, pas seulement le total à +360 h. 4) Ensembles : probabilités de seuils. 5) Descente d'échelle : relief alpin et pyrénéen, mistral, foehn, inversions nocturnes. 6) Rédaction : scénario principal, incertitudes, échéances de bascule, vigilance." },
      { heading: "Erreurs fréquentes", body: "Annoncer un « retour des pluies » sur la foi d'un seul run à +360 h ; confondre accumulation sur 15 jours et pluie d'un seul épisode ; oublier que les modèles globaux lissent les Alpes et sous-estiment les maxima orographiques ; publier des températures de plaine pour des stations d'altitude." },
    ],
  },
  {
    id: "quiz-fondamentaux", icon: "📝", kind: "Quiz", level: "Débutant", minTier: 1,
    category: "Exercices et quiz", title: "Quiz fondamentaux (20 questions corrigées)",
    description: "Testez vos acquis : pression, vent, nuages, précipitations — correction détaillée incluse.",
    sections: [
      { heading: "Questions 1 à 5", body: "1) Que vaut la pression moyenne au niveau de la mer ? 2) Dans l'hémisphère Nord, dans quel sens tourne le vent autour d'une dépression ? 3) Combien de litres par mètre carré vaut 1 mm de pluie ? 4) Quel nuage produit la grêle ? 5) Comment s'appelle la couche où se joue la météo ?" },
      { heading: "Correction 1 à 5", body: "1) 1 013 hPa. 2) Sens antihoraire. 3) 1 litre. 4) Le cumulonimbus. 5) La troposphère. Barème : 5/5 excellent, 3-4/5 bon, moins de 3 : relisez les cours fondamentaux de la bibliothèque avant de continuer." },
    ],
  },
  {
    id: "exercices-cartes", icon: "✏️", kind: "Exercices", level: "Intermédiaire", minTier: 2,
    category: "Exercices et quiz", title: "Exercices d'analyse de cartes (corrigés)",
    description: "Six cartes commentées : fronts, talwegs, accumulations ECMWF et pièges d'interprétation.",
    sections: [
      { heading: "Exercice type", body: "On vous donne une carte d'accumulation ECMWF à +360 h montrant 80 mm sur les Cévennes et 0 mm sur la plaine du Roussillon. Questions : quel régime d'altitude explique ce contraste ? Quelle part du total peut tomber en un seul épisode ? Quelles vérifications faire avant de publier un titre ? Corrigé : flux de nord-ouest perturbé sur le nord, dorsale sur le sud ; un seul épisode peut fournir la moitié du total ; vérifier run, échéance, unité et accord GFS/ensembles avant toute annonce." },
    ],
  },
  {
    id: "modeles-ensembles-avance", icon: "🎯", kind: "Cours PDF", level: "Avancé", minTier: 3,
    category: "Cartes et modèles ECMWF / GFS", title: "Prévision d'ensemble et probabilités : niveau avancé",
    description: "EPS, GEFS, diagrammes spaghetti, météogrammes et communication de l'incertitude.",
    sections: [
      { heading: "Pourquoi des ensembles ?", body: "L'atmosphère est chaotique : de minuscules erreurs d'analyse croissent et font diverger les prévisions à longue échéance. La prévision d'ensemble lance des dizaines de simulations légèrement perturbées ; leur dispersion mesure l'incertitude du jour. Un faisceau resserré à +240 h autorise un message ferme ; un faisceau éclaté impose un message probabiliste." },
      { heading: "Produits à maîtriser", body: "Cartes de probabilité de seuil (plus de 10 mm, température sous 0 °C), météogrammes d'ensemble pour une ville, diagrammes spaghetti du géopotentiel 500 hPa pour visualiser les scénarios de régime, et indices de prévisibilité. La compétence clé du prévisionniste moderne n'est pas de choisir un run, mais de traduire la distribution des scénarios en décision utile." },
    ],
  },
];
