export type LessonSection = { heading: string; body: string };
export type Lesson = {
  slug: string; number: string; title: string; level: "Débutant" | "Intermédiaire" | "Avancé";
  duration: string; icon: string; summary: string; objectives: string[];
  sections: LessonSection[]; keyPoints: string[]; exercise: string;
};

export const lessons: Lesson[] = [
  {
    slug: "introduction-meteorologie", number: "01", title: "Introduction à la météorologie",
    level: "Débutant", duration: "25 min", icon: "🌍",
    summary: "Découvrir ce qu'étudie la météorologie, ses instruments et la différence entre météo et climat.",
    objectives: ["Définir la météorologie et ses domaines", "Distinguer temps sensible et climat", "Identifier les principales variables mesurées"],
    sections: [
      { heading: "Qu'est-ce que la météorologie ?", body: "La météorologie est la science qui étudie l'atmosphère et ses phénomènes : température, vent, nuages, précipitations et pression. Elle cherche à comprendre les mécanismes physiques qui produisent le temps qu'il fait, puis à prévoir son évolution sur quelques heures à une quinzaine de jours. Le météorologue combine observations au sol, mesures en altitude, images satellite, radars et modèles numériques pour construire une prévision argumentée." },
      { heading: "Météo ou climat ?", body: "Le temps sensible décrit l'état de l'atmosphère à un moment et un lieu donnés : il fait 18 °C et il pleut à Lyon cet après-midi. Le climat, lui, décrit les conditions moyennes et leur variabilité sur au moins trente ans. Une vague de froid en hiver ne contredit donc pas un réchauffement climatique de fond : ce sont deux échelles de temps différentes, et les confondre est l'erreur la plus fréquente du grand public." },
      { heading: "Les variables de base", body: "Six variables décrivent l'essentiel de l'état de l'atmosphère : la température, l'humidité, la pression, le vent (direction et vitesse), la nébulosité et les précipitations. Elles sont mesurées par des stations automatiques, des ballons-sondes qui profilent l'atmosphère jusqu'à 30 km, des avions, des bouées et des satellites. Toutes ces observations alimentent en continu les modèles de prévision." },
    ],
    keyPoints: ["La météo prévoit le temps sur quelques jours, le climat décrit des moyennes sur 30 ans", "Température, humidité, pression, vent, nuages et précipitations sont les variables de base", "L'observation est le socle de toute prévision"],
    exercise: "Relevez aujourd'hui la température, le vent et la nébulosité de votre ville, puis comparez-les aux normales climatiques du mois. Que pouvez-vous conclure — et ne pas conclure ?",
  },
  {
    slug: "comprendre-atmosphere", number: "02", title: "Comprendre l'atmosphère",
    level: "Débutant", duration: "30 min", icon: "☁️",
    summary: "Structure verticale de l'atmosphère, composition de l'air et rôle de la troposphère dans notre météo quotidienne.",
    objectives: ["Décrire les couches de l'atmosphère", "Expliquer pourquoi la température décroît avec l'altitude", "Comprendre l'effet de serre naturel"],
    sections: [
      { heading: "Les couches de l'atmosphère", body: "L'atmosphère se divise en couches superposées. La troposphère, de la surface à environ 8 km aux pôles et 16 km à l'équateur, concentre 80 % de la masse d'air et la quasi-totalité des phénomènes météo. Au-dessus, la stratosphère abrite la couche d'ozone qui absorbe les ultraviolets. Viennent ensuite la mésosphère, la thermosphère et l'exosphère, de plus en plus ténues." },
      { heading: "Pourquoi fait-il plus froid en altitude ?", body: "Dans la troposphère, la température diminue en moyenne de 6,5 °C par kilomètre. Le Soleil chauffe d'abord le sol, qui réchauffe l'air à son contact ; en s'élevant, l'air se détend car la pression baisse, et cette détente le refroidit. C'est pour cela qu'il peut neiger en montagne pendant qu'il pleut en plaine, et que les sommets restent enneigés en été." },
      { heading: "Composition et effet de serre", body: "L'air sec est composé d'environ 78 % d'azote, 21 % d'oxygène et 1 % d'autres gaz, dont la vapeur d'eau en quantité variable et le dioxyde de carbone. Certains gaz — vapeur d'eau, CO₂, méthane — absorbent le rayonnement infrarouge émis par la Terre et le réémettent : c'est l'effet de serre naturel, sans lequel la température moyenne serait d'environ −18 °C au lieu de +15 °C." },
    ],
    keyPoints: ["La météo se joue dans la troposphère", "Température : −6,5 °C par kilomètre en moyenne", "L'effet de serre naturel rend la Terre habitable"],
    exercise: "Il fait 24 °C en plaine à 200 m d'altitude. Estimez la température à 2 200 m avec le gradient moyen, puis expliquez pourquoi la valeur réelle peut différer.",
  },
  {
    slug: "nuages-classifications", number: "03", title: "Les nuages et leurs classifications",
    level: "Débutant", duration: "35 min", icon: "⛅",
    summary: "Les dix genres de nuages, leur altitude, leur formation et ce qu'ils annoncent pour les prochaines heures.",
    objectives: ["Classer les nuages par altitude et forme", "Reconnaître cumulus, stratus, cirrus et cumulonimbus", "Lire un ciel pour anticiper le temps"],
    sections: [
      { heading: "Comment naît un nuage ?", body: "Un nuage se forme quand de l'air humide s'élève et se refroidit jusqu'au point de rosée : la vapeur d'eau se condense alors sur de minuscules particules, les noyaux de condensation, en gouttelettes ou cristaux de glace. L'ascension peut être provoquée par le chauffage du sol (convection), le relief (soulèvement orographique) ou l'arrivée d'une masse d'air qui en surmonte une autre (front)." },
      { heading: "Les dix genres de nuages", body: "La classification internationale distingue dix genres selon l'altitude et la forme. Étage élevé (au-delà de 6 km) : cirrus, cirrocumulus, cirrostratus, faits de cristaux de glace. Étage moyen (2 à 6 km) : altocumulus et altostratus. Étage bas (sous 2 km) : stratus, stratocumulus, cumulus. Enfin, le nimbostratus apporte des pluies durables et le cumulonimbus, à développement vertical, produit averses, orages et grêle." },
      { heading: "Ce que le ciel annonce", body: "Des cirrus qui s'épaississent en voile de cirrostratus, puis en altostratus, signalent souvent l'approche d'un front chaud et de la pluie dans les 12 à 24 heures. Des cumulus qui bourgeonnent verticalement en milieu de journée annoncent des averses, voire des orages si le sommet s'étale en enclume : c'est le cumulonimbus. Un ciel de stratocumulus le matin se dissipe souvent avec le réchauffement diurne." },
    ],
    keyPoints: ["Condensation au point de rosée = naissance du nuage", "10 genres classés par altitude et forme", "L'évolution des nuages annonce le temps des prochaines heures"],
    exercise: "Photographiez le ciel trois fois dans la journée et identifiez les genres présents. L'évolution observée correspond-elle au temps qui a suivi ?",
  },
  {
    slug: "precipitations", number: "04", title: "Les précipitations",
    level: "Débutant", duration: "30 min", icon: "🌧️",
    summary: "Pluie, neige, grêle, bruine : mécanismes de formation, mesure en millimètres et types d'épisodes.",
    objectives: ["Expliquer la formation de la pluie et de la neige", "Interpréter une hauteur de précipitations en mm", "Distinguer pluie frontale et averse convective"],
    sections: [
      { heading: "De la gouttelette à la pluie", body: "Les gouttelettes d'un nuage sont trop légères pour tomber. Pour pleuvoir, elles doivent grossir : par coalescence, quand de grosses gouttes en captent de plus petites en tombant, ou par le processus de Bergeron, quand des cristaux de glace croissent aux dépens des gouttelettes surfondues puis fondent en traversant l'air doux. Une goutte de pluie mesure typiquement 1 à 5 mm de diamètre." },
      { heading: "Neige, grêle et bruine", body: "La neige se forme quand les cristaux de glace s'agrègent en flocons sans fondre avant le sol, ce qui exige une colonne d'air proche de 0 °C ou en dessous. La grêle naît dans les cumulonimbus puissants : des grêlons sont soulevés plusieurs fois par les courants ascendants et grossissent en couches de glace successives. La bruine, elle, tombe de stratus bas sous forme de gouttelettes de moins de 0,5 mm." },
      { heading: "Mesurer et interpréter", body: "Les précipitations se mesurent en millimètres : 1 mm correspond à 1 litre d'eau par mètre carré. Quelques millimètres suffisent à mouiller les sols ; 10 mm en une heure est une pluie forte ; au-delà de 50 mm en quelques heures, le risque d'inondation devient sérieux, surtout sur des sols saturés ou urbanisés. En neige, 1 mm d'équivalent en eau donne environ 1 cm de neige fraîche." },
    ],
    keyPoints: ["1 mm = 1 litre par mètre carré", "La grêle exige un cumulonimbus à forts courants ascendants", "L'intensité et la durée comptent autant que le total"],
    exercise: "Un épisode dépose 30 mm en 3 heures sur un bassin de 10 km². Quel volume d'eau cela représente-t-il ?",
  },
  {
    slug: "masses-air-fronts", number: "05", title: "Les masses d'air et les fronts",
    level: "Intermédiaire", duration: "40 min", icon: "🌡️",
    summary: "Masses d'air polaires et tropicales, fronts chaud, froid et occlus : le moteur des perturbations des latitudes moyennes.",
    objectives: ["Identifier les grandes masses d'air", "Décrire le passage d'un front chaud puis froid", "Lire les symboles frontaux sur une carte"],
    sections: [
      { heading: "Les masses d'air", body: "Une masse d'air est un vaste volume d'air aux propriétés homogènes, acquises au contact de sa région source. L'air polaire maritime, frais et humide, nous arrive de l'Atlantique Nord ; l'air tropical maritime, doux et humide, remonte des Açores ; l'air continental, sec, vient d'Europe de l'Est et apporte les grands froids hivernaux ou les canicules estivales. La France, carrefour de ces influences, connaît un temps très changeant." },
      { heading: "Front chaud, front froid", body: "Un front est la limite entre deux masses d'air. Au front chaud, l'air doux glisse lentement au-dessus de l'air froid : nuages élevés, puis voile épais, pluies durables et redoux. Au front froid, l'air froid, plus dense, soulève brutalement l'air doux : averses parfois orageuses, rafales, puis ciel de traîne avec éclaircies et cumulus. La séquence classique d'une perturbation enchaîne front chaud, secteur chaud, puis front froid." },
      { heading: "L'occlusion et la fin de vie", body: "Le front froid, plus rapide, finit par rattraper le front chaud : l'air doux est rejeté en altitude, c'est l'occlusion. La dépression perd alors son alimentation en air chaud et se comble progressivement. Sur les cartes, le front chaud est une ligne rouge à demi-cercles, le front froid une ligne bleue à triangles, et l'occlusion une ligne violette mêlant les deux symboles, pointés dans le sens du déplacement." },
    ],
    keyPoints: ["La France est au carrefour des masses d'air polaires et tropicales", "Front chaud = pluie durable et redoux ; front froid = averses et fraîcheur", "L'occlusion marque le déclin de la perturbation"],
    exercise: "Sur une carte d'analyse du jour, repérez les fronts et décrivez le temps attendu dans les 24 heures pour une ville située devant le front chaud.",
  },
  {
    slug: "depressions-anticyclones", number: "06", title: "Les dépressions et les anticyclones",
    level: "Intermédiaire", duration: "40 min", icon: "🌀",
    summary: "Centres d'action, isobares, force de Coriolis et circulation des vents autour des hautes et basses pressions.",
    objectives: ["Lire des isobares et estimer le vent", "Expliquer le sens de rotation autour des centres d'action", "Relier dépression et mauvais temps, anticyclone et beau temps"],
    sections: [
      { heading: "Pression et isobares", body: "La pression atmosphérique moyenne au niveau de la mer vaut 1 013 hPa. Sur une carte, les isobares relient les points d'égale pression. Des isobares resserrées indiquent un fort gradient de pression, donc un vent soutenu ; des isobares espacées annoncent un vent faible. Une dépression est une zone de basse pression, un anticyclone une zone de haute pression." },
      { heading: "Pourquoi le vent tourne-t-il ?", body: "L'air tend à s'écouler des hautes vers les basses pressions, mais la rotation de la Terre dévie sa trajectoire : c'est la force de Coriolis, qui dévie vers la droite dans l'hémisphère Nord. Résultat : le vent tourne dans le sens antihoraire autour d'une dépression et dans le sens horaire autour d'un anticyclone, en suivant presque les isobares. Près du sol, le frottement le fait légèrement rentrer vers les basses pressions." },
      { heading: "Le temps associé", body: "Dans une dépression, l'air converge et s'élève, se refroidit et condense : nuages et précipitations. Dans un anticyclone, l'air descend (subsidence), se réchauffe et s'assèche : ciel dégagé et temps stable, mais aussi brouillards hivernaux et accumulation de pollution. L'anticyclone des Açores protège souvent la France en été, tandis que les dépressions atlantiques rythment nos hivers." },
    ],
    keyPoints: ["Isobares resserrées = vent fort", "Dépression : rotation antihoraire et ascendance (pluie)", "Anticyclone : rotation horaire et subsidence (beau temps, parfois brouillard)"],
    exercise: "Sur une carte de pression, déterminez la direction du vent à Paris selon la position des centres d'action, et justifiez avec la règle de Buys-Ballot.",
  },
  {
    slug: "cartes-meteorologiques", number: "07", title: "Les cartes météorologiques",
    level: "Intermédiaire", duration: "45 min", icon: "🗺️",
    summary: "Cartes d'analyse et de prévision, symboles d'observation, géopotentiel à 500 hPa et lecture synoptique complète.",
    objectives: ["Décoder un pointage d'observation", "Lire une carte de surface et une carte d'altitude", "Construire une analyse synoptique simple"],
    sections: [
      { heading: "La carte de surface", body: "La carte d'analyse de surface représente la pression au niveau de la mer (isobares), les fronts et les centres d'action. Chaque station y est pointée avec un symbole codé : température, point de rosée, vent (direction et force en barbules), nébulosité et temps présent. C'est la photographie de la situation à une heure donnée, point de départ de toute prévision." },
      { heading: "Les cartes d'altitude", body: "À 500 hPa, vers 5 500 m, on trace le géopotentiel : les lignes de niveau de cette surface de pression dessinent dorsales (hautes valeurs, temps stable) et talwegs (basses valeurs, air froid et instabilité). La carte à 850 hPa, vers 1 500 m, sert à suivre les masses d'air chaudes et froides, notamment pour prévoir neige ou canicule. Le jet-stream, courant d'altitude rapide, guide la trajectoire des dépressions." },
      { heading: "Méthode de lecture", body: "Une bonne lecture suit un ordre : repérer les centres d'action et le flux général, localiser les fronts, évaluer l'humidité et l'instabilité, puis zoomer sur la région visée. Comparer l'analyse du jour aux prévisions des jours suivants permet de suivre le déplacement des systèmes et d'anticiper les changements de temps. La cohérence entre surface et altitude est la clé d'une prévision fiable." },
    ],
    keyPoints: ["Surface : isobares, fronts, pointages", "500 hPa : dorsales et talwegs guident le temps", "850 hPa : température des masses d'air"],
    exercise: "À partir d'une carte d'analyse récente, rédigez un bulletin de cinq lignes pour votre région, en citant centres d'action, fronts et flux.",
  },
  {
    slug: "modeles-numeriques", number: "08", title: "Les modèles numériques GFS, ECMWF, ICON",
    level: "Avancé", duration: "50 min", icon: "🖥️",
    summary: "Comment fonctionnent les modèles de prévision, leurs résolutions, leurs échéances et comment comparer leurs sorties.",
    objectives: ["Expliquer le principe d'un modèle numérique", "Comparer GFS, ECMWF (IFS) et ICON", "Interpréter une prévision d'ensemble et ses incertitudes"],
    sections: [
      { heading: "Le principe du modèle", body: "Un modèle numérique découpe l'atmosphère en une grille tridimensionnelle et résout, pas de temps par pas de temps, les équations de la dynamique des fluides et de la thermodynamique. L'état initial provient de l'assimilation de millions d'observations. Les phénomènes plus petits que la maille — cumulus, turbulence — sont paramétrés, c'est-à-dire représentés par des formules simplifiées, source majeure d'incertitude." },
      { heading: "GFS, ECMWF, ICON", body: "Le modèle IFS du centre européen ECMWF, réputé le plus performant à moyenne échéance, maille l'atmosphère à environ 9 km et prévoit jusqu'à 15 jours. Le GFS américain (NOAA) offre 16 jours avec une maille d'environ 13 km et des sorties gratuites très diffusées. ICON, modèle allemand du DWD, utilise une grille triangulaire d'environ 13 km en global et des versions régionales plus fines. Aucun modèle n'a toujours raison : les comparer fait partie du métier." },
      { heading: "Ensembles et incertitude", body: "Parce que l'atmosphère est chaotique, une petite erreur initiale grandit avec l'échéance. Les prévisions d'ensemble lancent des dizaines de simulations légèrement perturbées : leur dispersion mesure la confiance. Des scénarios regroupés indiquent une prévision robuste ; des scénarios éclatés signalent une forte incertitude, fréquente au-delà de 7 jours. Communiquer cette incertitude fait partie d'une prévision professionnelle honnête." },
    ],
    keyPoints: ["Grille + équations physiques + assimilation d'observations", "ECMWF/IFS : référence à moyenne échéance, 15 jours", "L'ensemble quantifie l'incertitude de la prévision"],
    exercise: "Comparez les cartes de précipitations à J+5 de GFS et d'ECMWF pour la France. Où s'accordent-elles, où divergent-elles, et qu'en déduisez-vous ?",
  },
  {
    slug: "satellites-radars", number: "09", title: "Les satellites et les radars météo",
    level: "Intermédiaire", duration: "40 min", icon: "🛰️",
    summary: "Imagerie visible, infrarouge et vapeur d'eau, satellites géostationnaires et polaires, et principes du radar de précipitations.",
    objectives: ["Distinguer les canaux satellite et leurs usages", "Interpréter une image infrarouge", "Expliquer ce que mesure un radar météo"],
    sections: [
      { heading: "Les satellites géostationnaires et polaires", body: "Les satellites géostationnaires, à 36 000 km au-dessus de l'équateur, observent en permanence le même disque terrestre : Meteosat, opéré par EUMETSAT, fournit des images de l'Europe toutes les 10 minutes. Les satellites à défilement polaire, vers 800 km, offrent une résolution plus fine mais ne repassent que quelques fois par jour au-dessus d'un lieu. Les deux se complètent pour le suivi et la prévision immédiate." },
      { heading: "Visible, infrarouge, vapeur d'eau", body: "Le canal visible montre les nuages comme l'œil les verrait, uniquement de jour : utile pour les textures et les brouillards. L'infrarouge mesure la température du sommet des nuages, jour et nuit : plus un sommet est froid (blanc sur l'image), plus le nuage est élevé et potentiellement actif. Le canal vapeur d'eau révèle la circulation d'altitude, les dorsales sèches et les intrusions d'air stratosphérique." },
      { heading: "Le radar de précipitations", body: "Le radar émet des impulsions micro-ondes et mesure l'écho renvoyé par les gouttes et flocons : on en déduit la localisation et l'intensité des précipitations, actualisées toutes les 5 minutes sur la France par le réseau de Météo-France. Le radar voit la pluie en cours, pas celle à venir ; en extrapolant le déplacement des échos, on prévoit les prochaines 1 à 2 heures, c'est la prévision immédiate ou nowcasting." },
    ],
    keyPoints: ["Meteosat : une image toutes les 10 minutes", "Infrarouge : température du sommet des nuages, jour et nuit", "Radar : précipitations en cours, base du nowcasting"],
    exercise: "Sur une animation satellite infrarouge, suivez une perturbation atlantique et estimez son heure d'arrivée sur la Bretagne.",
  },
  {
    slug: "pression-vent", number: "10", title: "La pression atmosphérique et le vent",
    level: "Intermédiaire", duration: "35 min", icon: "💨",
    summary: "Baromètres, échelle de Beaufort, vents régionaux français — mistral, tramontane, foehn — et rafales.",
    objectives: ["Mesurer et interpréter la pression", "Utiliser l'échelle de Beaufort", "Expliquer mistral, tramontane et effet de foehn"],
    sections: [
      { heading: "Mesurer la pression", body: "Le baromètre mesure le poids de la colonne d'air. Une pression qui baisse rapidement annonce l'approche d'une dépression et une dégradation ; une hausse régulière signe le retour de l'anticyclone. Les valeurs sont ramenées au niveau de la mer pour être comparables entre stations d'altitudes différentes. Les variations diurnes normales restent de l'ordre de 1 à 2 hPa." },
      { heading: "Le vent et l'échelle de Beaufort", body: "Le vent naît des différences de pression et est dévié par la rotation terrestre, puis freiné et rendu turbulent par le relief et la rugosité du sol. L'échelle de Beaufort, de 0 (calme) à 12 (ouragan), décrit ses effets observables : force 6, vent frais, les grandes branches s'agitent ; force 8, coup de vent, la marche contre le vent devient difficile. Les rafales, pointes brèves, dépassent souvent la vitesse moyenne de 50 %." },
      { heading: "Les vents régionaux", body: "Le mistral, vent de nord froid et sec, s'engouffre dans la vallée du Rhône quand une dépression se creuse sur le golfe de Gênes. La tramontane souffle du nord-ouest sur le Languedoc-Roussillon. Le foehn, vent descendant d'une montagne, se réchauffe par compression et assèche l'air : il peut faire gagner 10 °C en quelques heures au pied des Pyrénées ou des Alpes, et faire fondre la neige très vite." },
    ],
    keyPoints: ["Pression en baisse rapide = dégradation en approche", "Beaufort 8 = coup de vent", "Mistral, tramontane et foehn structurent les climats régionaux"],
    exercise: "Un baromètre chute de 12 hPa en 6 heures pendant que le vent tourne au sud-ouest et fraîchit. Que se passe-t-il, et que prévoyez-vous ?",
  },
  {
    slug: "previsions-meteorologiques", number: "11", title: "Les prévisions météorologiques",
    level: "Avancé", duration: "45 min", icon: "🔭",
    summary: "De l'observation au bulletin : chaîne de prévision, échéances, vigilance et communication de l'incertitude.",
    objectives: ["Décrire la chaîne complète de prévision", "Choisir l'outil selon l'échéance", "Comprendre les niveaux de vigilance"],
    sections: [
      { heading: "La chaîne de prévision", body: "Tout commence par l'observation mondiale coordonnée par l'Organisation météorologique mondiale : stations, radiosondages, satellites, radars, avions et navires. Ces données sont assimilées dans les modèles, dont les sorties sont ensuite expertisées par des prévisionnistes qui les confrontent à l'expérience et aux particularités locales. Le bulletin final traduit cette expertise en langage clair, avec des échéances et des probabilités." },
      { heading: "L'outil selon l'échéance", body: "À moins de 2 heures, le radar et le satellite dominent (nowcasting). De quelques heures à 3 jours, les modèles régionaux à maille fine, comme AROME en France, décrivent orages et reliefs. De 3 à 15 jours, les modèles globaux et leurs ensembles prennent le relais, avec une incertitude croissante. Au-delà, on parle de tendances saisonnières, probabilistes et jamais déterministes." },
      { heading: "Vigilance et incertitude", body: "En France, la vigilance météorologique signale en quatre couleurs — vert, jaune, orange, rouge — les phénomènes dangereux attendus : vent, pluie-inondation, orages, neige, canicule ou grand froid. Une bonne prévision annonce aussi son degré de confiance : dire « risque d'averses, confiance moyenne » est plus utile et plus honnête qu'une certitude feinte. C'est cette transparence qui fonde la crédibilité du prévisionniste." },
    ],
    keyPoints: ["Observer → assimiler → modéliser → expertiser → communiquer", "Nowcasting, maille fine, puis ensembles selon l'échéance", "La vigilance couleur protège les populations"],
    exercise: "Rédigez un bulletin complet pour demain dans votre ville : situation, évolution par tranche horaire, températures, vent et niveau de confiance justifié.",
  },
];

export const lessonBySlug = (slug: string) => lessons.find((l) => l.slug === slug);
