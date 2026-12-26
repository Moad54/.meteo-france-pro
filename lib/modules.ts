/**
 * Modules avancés France & Europe — contenu bilingue FR/EN.
 * Le contenu complet n'est envoyé qu'aux abonnés du niveau requis (voir app/modules).
 */
export type Lang = "fr" | "en";
export type ModuleSection = { heading_fr: string; heading_en: string; body_fr: string; body_en: string };
export type Module = {
  slug: string; icon: string; tier: 1 | 2 | 3;
  level_fr: string; level_en: string;
  title_fr: string; title_en: string;
  desc_fr: string; desc_en: string;
  sections: ModuleSection[];
};

export const modules: Module[] = [
  {
    slug: "synoptique", icon: "🗺️", tier: 2, level_fr: "Intermédiaire", level_en: "Intermediate",
    title_fr: "Météorologie synoptique : France et Europe",
    title_en: "Synoptic Meteorology: France and Europe",
    desc_fr: "Analyse de surface et d'altitude, régimes de circulation européens, jet-stream et trajectoires des dépressions atlantiques.",
    desc_en: "Surface and upper-air analysis, European circulation regimes, the jet stream and Atlantic depression tracks.",
    sections: [
      { heading_fr: "Les régimes de circulation européens", heading_en: "European circulation regimes",
        body_fr: "Le temps en France dépend d'abord du régime de circulation à l'échelle de l'Atlantique Nord et de l'Europe. En régime zonal, le flux d'ouest rapide fait défiler les dépressions de l'Atlantique vers la Manche et la mer du Nord : pluies fréquentes sur la Bretagne, la Normandie et les Hauts-de-France, douceur océanique. En régime de blocage, un anticyclone persistant sur la Scandinavie ou les îles Britanniques dévie les perturbations vers le sud : épisodes méditerranéens intenses sur les Cévennes et le Languedoc, ou descentes d'air froid continental sur l'est de la France. Identifier le régime sur la carte à 500 hPa est la première étape de toute prévision à 7-15 jours.",
        body_en: "Weather in France first depends on the circulation regime over the North Atlantic and Europe. In a zonal regime, a fast westerly flow sends depressions from the Atlantic toward the Channel and the North Sea: frequent rain over Brittany, Normandy and Hauts-de-France, mild oceanic air. In a blocking regime, a persistent anticyclone over Scandinavia or the British Isles deflects disturbances southward: intense Mediterranean episodes over the Cévennes and Languedoc, or continental cold-air outbreaks over eastern France. Identifying the regime on the 500 hPa chart is the first step of any 7-15 day forecast." },
      { heading_fr: "Le jet-stream et la cyclogenèse atlantique", heading_en: "The jet stream and Atlantic cyclogenesis",
        body_fr: "Le courant-jet, ruban de vent rapide vers 9 000-12 000 m, guide les dépressions. Une sortie de jet diffluente au-dessus de l'Atlantique favorise le creusement rapide : c'est le mécanisme des tempêtes qui frappent la Bretagne et les côtes de la Manche, comme Lothar en décembre 1999 ou Ciarán en novembre 2023. Le prévisionniste suit l'axe du jet, les anomalies de tourbillon potentiel et l'advection d'air chaud et humide en basses couches pour évaluer le risque de creusement explosif (plus de 24 hPa en 24 h).",
        body_en: "The jet stream, a ribbon of fast wind near 9,000-12,000 m, steers depressions. A diffluent jet exit over the Atlantic favours rapid deepening: this is the mechanism behind storms hitting Brittany and the Channel coasts, such as Lothar in December 1999 or Ciarán in November 2023. Forecasters track the jet axis, potential-vorticity anomalies and warm, moist low-level advection to assess the risk of explosive cyclogenesis (more than 24 hPa in 24 h)." },
      { heading_fr: "Schéma : lire une analyse synoptique", heading_en: "Diagram: reading a synoptic analysis",
        body_fr: "Schéma de lecture en cinq temps : 1) centres d'action et flux général ; 2) fronts et leur déplacement ; 3) carte à 500 hPa (dorsales, talwegs, gouttes froides) ; 4) carte à 850 hPa (masses d'air, advection chaude ou froide) ; 5) zoom régional (relief des Alpes et des Pyrénées, brises, foehn, mistral). Tableau de référence : dorsale à 500 hPa = subsidence et beau temps ; talweg = instabilité ; goutte froide sur le golfe de Gênes = mistral et retour d'est neigeux sur les Alpes du Sud.",
        body_en: "A five-step reading diagram: 1) pressure centres and general flow; 2) fronts and their motion; 3) the 500 hPa chart (ridges, troughs, cut-off lows); 4) the 850 hPa chart (air masses, warm or cold advection); 5) regional zoom (Alpine and Pyrenean relief, breezes, foehn, mistral). Reference table: a 500 hPa ridge means subsidence and fair weather; a trough means instability; a cut-off low over the Gulf of Genoa means mistral and snowy easterly returns over the southern Alps." },
    ],
  },
  {
    slug: "phenomenes-extremes", icon: "🌪️", tier: 3, level_fr: "Avancé", level_en: "Advanced",
    title_fr: "Phénomènes météorologiques extrêmes en Europe",
    title_en: "Extreme Weather Phenomena in Europe",
    desc_fr: "Tempêtes atlantiques, épisodes cévenols, canicules, vagues de froid, crues éclair et vigilance : mécanismes et seuils.",
    desc_en: "Atlantic storms, Cévennes episodes, heatwaves, cold waves, flash floods and warning systems: mechanisms and thresholds.",
    sections: [
      { heading_fr: "Épisodes méditerranéens et cévenols", heading_en: "Mediterranean and Cévennes episodes",
        body_fr: "À l'automne, la Méditerranée encore chaude alimente des flux de sud humides qui butent sur les Cévennes et les Alpes du Sud. Le soulèvement orographique force des pluies stationnaires : 200 à 400 mm en 24 h sont possibles, parfois davantage, avec des crues éclair des gardons et des cours d'eau côtiers. Le mécanisme combine goutte froide d'altitude, convergence de basses couches et orages régénérés sur place. La prévision repose sur les modèles à maille fine (AROME), le radar et l'observation des lames d'eau en temps réel.",
        body_en: "In autumn, the still-warm Mediterranean feeds moist southerly flows that collide with the Cévennes and southern Alps. Orographic lifting forces stationary rain: 200 to 400 mm in 24 h is possible, sometimes more, with flash floods of the Gardons and coastal rivers. The mechanism combines an upper-level cut-off low, low-level convergence and self-regenerating storms. Forecasting relies on fine-mesh models (AROME), radar and real-time rainfall monitoring." },
      { heading_fr: "Tempêtes, canicules et vagues de froid", heading_en: "Storms, heatwaves and cold waves",
        body_fr: "Les tempêtes atlantiques hivernales produisent des rafales de 120 à 180 km/h sur les côtes bretonnes et normandes. Les canicules européennes, comme celle d'août 2003 ou de juillet 2019 (46 °C à Vérargues), naissent de dorsales bloquantes qui aspirent l'air chaud du sud et assèchent les sols, amplifiant la chaleur. À l'inverse, une vague de froid continentale — flux d'est sibérien, « Moscou-Paris » — peut maintenir la France sous -10 °C plusieurs jours, comme en février 2012. Tableau des seuils de vigilance : vent orange dès 100 km/h en rafales dans les terres, pluie-inondation orange vers 80-100 mm en 24 h selon les départements.",
        body_en: "Winter Atlantic storms produce gusts of 120 to 180 km/h on Brittany and Normandy coasts. European heatwaves, such as August 2003 or July 2019 (46 °C at Vérargues), arise from blocking ridges drawing hot air from the south and drying soils, amplifying heat. Conversely, a continental cold wave — Siberian easterly flow, the 'Moscow-Paris' pattern — can hold France below -10 °C for days, as in February 2012. Warning thresholds table: orange wind warning from 100 km/h gusts inland, orange rain-flood warning around 80-100 mm in 24 h depending on the department." },
      { heading_fr: "Cyclogenèse méditerranéenne et medicane", heading_en: "Mediterranean cyclogenesis and medicanes",
        body_fr: "Le golfe de Gênes est l'une des zones de cyclogenèse les plus actives au monde : l'air froid qui franchit les Alpes rencontre la mer chaude et creuse des dépressions qui donnent mistral, tramontane et retours d'est. Rarement, une dépression méditerranéenne acquiert un cœur chaud et un œil : c'est un medicane, comme Ianos en Grèce en 2020. Ces systèmes, mal résolus par les modèles globaux, exigent les modèles régionaux et l'imagerie satellite à haute fréquence.",
        body_en: "The Gulf of Genoa is one of the most active cyclogenesis zones in the world: cold air crossing the Alps meets the warm sea and spins up depressions that drive mistral, tramontane and easterly returns. Rarely, a Mediterranean depression acquires a warm core and an eye: a medicane, such as Ianos over Greece in 2020. Poorly resolved by global models, these systems require regional models and high-frequency satellite imagery." },
    ],
  },
  {
    slug: "modeles-avance", icon: "🖥️", tier: 3, level_fr: "Avancé", level_en: "Advanced",
    title_fr: "Analyse avancée des modèles : ECMWF, GFS, ICON",
    title_en: "Advanced Model Analysis: ECMWF, GFS, ICON",
    desc_fr: "Ensembles EPS/GEFS, probabilités de seuils, biais régionaux européens et communication de l'incertitude.",
    desc_en: "EPS/GEFS ensembles, threshold probabilities, European regional biases and communicating uncertainty.",
    sections: [
      { heading_fr: "Comparer les modèles sur l'Europe", heading_en: "Comparing models over Europe",
        body_fr: "ECMWF IFS (~9 km, 15 jours), GFS (~13 km, 16 jours) et ICON du DWD (~13 km global, versions régionales fines) ne racontent pas toujours la même histoire sur la France. Méthode professionnelle : vérifier l'heure d'initialisation, l'échéance et l'unité ; comparer les champs à 500 hPa avant les précipitations ; puis confronter les accumulations par tranche de 24 h. Un écart de 30 mm sur les Cévennes à +240 h n'est pas une erreur, c'est la dispersion normale : le signal commun compte plus que le chiffre d'un seul run.",
        body_en: "ECMWF IFS (~9 km, 15 days), GFS (~13 km, 16 days) and DWD ICON (~13 km global, fine regional versions) do not always tell the same story over France. Professional method: check initialisation time, lead time and units; compare 500 hPa fields before precipitation; then confront 24 h accumulation slices. A 30 mm gap over the Cévennes at +240 h is not an error, it is normal spread: the common signal matters more than one run's figure." },
      { heading_fr: "Ensembles et probabilités", heading_en: "Ensembles and probabilities",
        body_fr: "L'EPS européen (51 membres) et le GEFS américain quantifient l'incertitude. Produits clés : probabilité de dépasser 10/30/50 mm, météogrammes d'ensemble pour une ville (Paris, Lyon, Marseille), diagrammes spaghetti du géopotentiel et indices de régime. Pour un épisode cévenol, annoncer « 70 % de probabilité de plus de 100 mm sur les Cévennes » est plus honnête et plus utile qu'un total déterministe unique. Schéma : faisceau resserré = confiance élevée ; faisceau éclaté = scénarios multiples à présenter.",
        body_en: "The European EPS (51 members) and American GEFS quantify uncertainty. Key products: probability of exceeding 10/30/50 mm, ensemble meteograms for a city (Paris, Lyon, Marseille), spaghetti diagrams of geopotential and regime indices. For a Cévennes episode, stating '70% probability of more than 100 mm over the Cévennes' is more honest and useful than a single deterministic total. Diagram: a tight bundle means high confidence; a spread bundle means multiple scenarios to present." },
      { heading_fr: "Biais connus en Europe", heading_en: "Known biases over Europe",
        body_fr: "Les modèles globaux lissent les Alpes et les Pyrénées : ils sous-estiment les maxima orographiques et déplacent parfois les lignes de convergence méditerranéennes. La limite pluie-neige alpine exige le modèle régional et la température du thermomètre mouillé. En été, la convection diurne sur le Massif central est déclenchée trop tôt par certains schémas. Connaître ces biais, région par région, distingue l'analyste du simple lecteur de cartes.",
        body_en: "Global models smooth the Alps and Pyrenees: they underestimate orographic maxima and sometimes displace Mediterranean convergence lines. The Alpine rain-snow line requires the regional model and wet-bulb temperature. In summer, diurnal convection over the Massif Central is triggered too early by some schemes. Knowing these biases, region by region, distinguishes the analyst from a mere map reader." },
    ],
  },
  {
    slug: "etudes-de-cas", icon: "📚", tier: 3, level_fr: "Avancé", level_en: "Advanced",
    title_fr: "Études de cas pratiques : France et Europe",
    title_en: "Practical Case Studies: France and Europe",
    desc_fr: "Tempête Ciarán, épisode cévenol, canicule 2019, vague de froid 2012 : analyser, prévoir, communiquer.",
    desc_en: "Storm Ciarán, a Cévennes episode, the 2019 heatwave, the 2012 cold wave: analyse, forecast, communicate.",
    sections: [
      { heading_fr: "Cas 1 — Tempête Ciarán (novembre 2023)", heading_en: "Case 1 — Storm Ciarán (November 2023)",
        body_fr: "Ciarán s'est creusée explosivement sur l'Atlantique avant de frapper la Bretagne avec des rafales record, jusqu'à environ 207 km/h à la pointe du Raz. Analyse guidée : sortie de jet diffluente, anomalie de tourbillon potentiel, advection chaude et humide, puis sting jet possible au sud du centre. Exercice : à partir des cartes à J-3, J-1 et H-6, rédigez le message de vigilance et justifiez le niveau de confiance à chaque échéance.",
        body_en: "Ciarán deepened explosively over the Atlantic before striking Brittany with record gusts, up to about 207 km/h at Pointe du Raz. Guided analysis: diffluent jet exit, potential-vorticity anomaly, warm moist advection, then a possible sting jet south of the centre. Exercise: from charts at D-3, D-1 and H-6, write the warning message and justify the confidence level at each lead time." },
      { heading_fr: "Cas 2 — Épisode cévenol et canicule 2019", heading_en: "Case 2 — Cévennes episode and the 2019 heatwave",
        body_fr: "Deux extrêmes opposés, même méthode. Épisode cévenol : flux de sud saturé, convergence stationnaire, orages régénérés sur le relief, lames d'eau de plusieurs centaines de millimètres. Canicule de juillet 2019 : dorsale bloquante, air continental surchauffé, sols secs, 46 °C à Vérargues (Hérault). Pour chaque cas : identifiez les ingrédients, les produits modèles pertinents (AROME, ensembles, probabilités) et les seuils de vigilance déclenchés.",
        body_en: "Two opposite extremes, same method. Cévennes episode: saturated southerly flow, stationary convergence, storms regenerating over relief, rainfall of several hundred millimetres. July 2019 heatwave: blocking ridge, superheated continental air, dry soils, 46 °C at Vérargues (Hérault). For each case: identify the ingredients, the relevant model products (AROME, ensembles, probabilities) and the warning thresholds triggered." },
      { heading_fr: "Cas 3 — Vague de froid de février 2012", heading_en: "Case 3 — February 2012 cold wave",
        body_fr: "Un anticyclone sibérien étendu jusqu'à la France a imposé un flux d'est glacial pendant près de deux semaines : minima de -10 à -18 °C dans l'Est, journées sans dégel, neige par retour d'est sur le Sud-Est. Exercice : suivez l'advection froide à 850 hPa, expliquez le rôle de l'enneigement au sol (albédo) et rédigez un bulletin grand froid avec conseils de prudence.",
        body_en: "A Siberian anticyclone extending to France imposed a glacial easterly flow for nearly two weeks: minima of -10 to -18 °C in the east, ice days, snow from easterly returns in the south-east. Exercise: track cold advection at 850 hPa, explain the role of snow cover (albedo) and write a severe-cold bulletin with safety advice." },
    ],
  },
  {
    slug: "bulletin", icon: "🎙️", tier: 2, level_fr: "Intermédiaire", level_en: "Intermediate",
    title_fr: "Créer un bulletin météorologique professionnel",
    title_en: "Creating a Professional Weather Bulletin",
    desc_fr: "Structure, rédaction, échéances, confiance et vigilance : atelier interactif de rédaction de bulletin France/Europe.",
    desc_en: "Structure, writing, lead times, confidence and warnings: an interactive bulletin-writing workshop for France/Europe.",
    sections: [
      { heading_fr: "La structure d'un bulletin", heading_en: "The structure of a bulletin",
        body_fr: "Un bulletin professionnel suit un ordre constant : situation générale (centres d'action, flux), évolution par tranche horaire, températures minimales et maximales, vent et rafales, phénomènes marquants, niveau de confiance et vigilance éventuelle. Exemple français : « Une dépression sur les îles Britanniques pilote un flux de sud-ouest perturbé sur la Bretagne ; pluies modérées le matin, éclaircies l'après-midi, 12 à 16 °C, rafales de 70 km/h sur les caps. » Chaque affirmation doit pouvoir être justifiée par une carte ou un produit modèle.",
        body_en: "A professional bulletin follows a constant order: general situation (pressure centres, flow), evolution by time slot, minimum and maximum temperatures, wind and gusts, notable phenomena, confidence level and any warning. French example: 'A depression over the British Isles drives a disturbed south-westerly flow over Brittany; moderate rain in the morning, bright spells in the afternoon, 12 to 16 °C, gusts of 70 km/h on headlands.' Every statement must be justifiable by a chart or model product." },
      { heading_fr: "Confiance et incertitude", heading_en: "Confidence and uncertainty",
        body_fr: "Annoncer son degré de confiance fait partie du métier : « confiance élevée » quand les ensembles convergent, « confiance moyenne » quand les scénarios divergent au-delà de J+5. Ne jamais annoncer un retour des pluies sur la foi d'un seul run à +360 h, ne jamais confondre accumulation sur 15 jours et pluie d'un seul épisode, et toujours raisonner en altitude pour les Alpes et les Pyrénées. L'atelier interactif ci-dessous vous fait rédiger un bulletin complet, région par région.",
        body_en: "Stating your confidence level is part of the job: 'high confidence' when ensembles converge, 'medium confidence' when scenarios diverge beyond D+5. Never announce returning rain from a single +360 h run, never confuse a 15-day accumulation with one episode's rain, and always think in altitude for the Alps and Pyrenees. The interactive workshop below lets you write a complete bulletin, region by region." },
    ],
  },
  {
    slug: "quiz-interactifs", icon: "📝", tier: 1, level_fr: "Débutant", level_en: "Beginner",
    title_fr: "Quiz interactifs de météorologie européenne",
    title_en: "Interactive European Meteorology Quizzes",
    desc_fr: "Questions corrigées immédiatement : vents régionaux, fronts, modèles, vigilance et climats de la France.",
    desc_en: "Instantly corrected questions: regional winds, fronts, models, warnings and the climates of France.",
    sections: [
      { heading_fr: "Comment utiliser les quiz", heading_en: "How to use the quizzes",
        body_fr: "Chaque question propose quatre réponses et une correction immédiate expliquée. Les thèmes couvrent les vents régionaux (mistral, tramontane, foehn), les fronts, les modèles ECMWF/GFS/ICON, la vigilance et les climats français — océanique à Brest, continental à Strasbourg, méditerranéen à Marseille, montagnard à Chamonix. Visez au moins 80 % avant de passer à l'évaluation finale.",
        body_en: "Each question offers four answers with an immediate explained correction. Topics cover regional winds (mistral, tramontane, foehn), fronts, ECMWF/GFS/ICON models, warnings and French climates — oceanic in Brest, continental in Strasbourg, Mediterranean in Marseille, mountain in Chamonix. Aim for at least 80% before taking the final evaluation." },
    ],
  },
  {
    slug: "evaluation-finale", icon: "🎓", tier: 2, level_fr: "Avancé", level_en: "Advanced",
    title_fr: "Évaluation finale des connaissances",
    title_en: "Final Knowledge Evaluation",
    desc_fr: "Examen noté de 10 questions couvrant synoptique, extrêmes, modèles et rédaction de bulletin, avec résultat et mention.",
    desc_en: "A graded 10-question exam covering synoptics, extremes, models and bulletin writing, with score and grade.",
    sections: [
      { heading_fr: "Règles de l'évaluation", heading_en: "Evaluation rules",
        body_fr: "Dix questions, quatre choix chacune, une seule bonne réponse. Le score et la mention s'affichent à la fin : 9-10 excellent, 7-8 très bien, 5-6 en progression, moins de 5 : reprenez les modules synoptique et modèles. Les questions portent sur des situations réelles françaises et européennes : tempêtes atlantiques, épisodes cévenols, mistral, foehn alpin, ensembles et vigilance.",
        body_en: "Ten questions, four choices each, one correct answer. Score and grade appear at the end: 9-10 excellent, 7-8 very good, 5-6 progressing, below 5: revisit the synoptic and model modules. Questions cover real French and European situations: Atlantic storms, Cévennes episodes, mistral, Alpine foehn, ensembles and warnings." },
    ],
  },
];

export type QuizQ = { q_fr: string; q_en: string; choices_fr: string[]; choices_en: string[]; answer: number; why_fr: string; why_en: string };

export const quizQuestions: QuizQ[] = [
  { q_fr: "Quel vent froid et sec s'engouffre dans la vallée du Rhône ?", q_en: "Which cold, dry wind funnels down the Rhône valley?",
    choices_fr: ["La tramontane", "Le mistral", "Le foehn", "Le sirocco"], choices_en: ["The tramontane", "The mistral", "The foehn", "The sirocco"], answer: 1,
    why_fr: "Le mistral naît quand une dépression se creuse sur le golfe de Gênes et aspire l'air froid du nord par la vallée du Rhône.", why_en: "The mistral arises when a depression deepens over the Gulf of Genoa and draws cold northern air down the Rhône valley." },
  { q_fr: "Un épisode cévenol se produit surtout…", q_en: "A Cévennes episode occurs mainly…",
    choices_fr: ["En plein hiver, par flux de nord", "En automne, par flux de sud humide sur le relief", "En été, par anticyclone", "Au printemps, par brise de mer"], choices_en: ["In mid-winter, in northerly flow", "In autumn, in moist southerly flow over relief", "In summer, under an anticyclone", "In spring, by sea breeze"], answer: 1,
    why_fr: "La Méditerranée chaude d'automne alimente un flux de sud saturé que les Cévennes soulèvent : pluies stationnaires intenses.", why_en: "The warm autumn Mediterranean feeds a saturated southerly flow lifted by the Cévennes: intense stationary rain." },
  { q_fr: "Sur une carte, des isobares resserrées indiquent…", q_en: "On a chart, tightly packed isobars indicate…",
    choices_fr: ["Un vent faible", "Un vent fort", "Du brouillard", "Une canicule"], choices_en: ["Light wind", "Strong wind", "Fog", "A heatwave"], answer: 1,
    why_fr: "Isobares resserrées = fort gradient de pression = vent soutenu.", why_en: "Tight isobars = strong pressure gradient = strong wind." },
  { q_fr: "Quel modèle est celui du centre européen ECMWF ?", q_en: "Which model belongs to the European centre ECMWF?",
    choices_fr: ["GFS", "ICON", "IFS", "AROME"], choices_en: ["GFS", "ICON", "IFS", "AROME"], answer: 2,
    why_fr: "L'IFS est le modèle global de l'ECMWF ; GFS est américain, ICON allemand, AROME français à maille fine.", why_en: "IFS is ECMWF's global model; GFS is American, ICON German, AROME French fine-mesh." },
  { q_fr: "Le foehn alpin produit…", q_en: "The Alpine foehn produces…",
    choices_fr: ["Un refroidissement humide", "Un réchauffement sec par compression", "De la neige en plaine", "Du brouillard givrant"], choices_en: ["Moist cooling", "Dry warming by compression", "Snow in the lowlands", "Freezing fog"], answer: 1,
    why_fr: "L'air descendant le versant sous le vent se comprime, se réchauffe et s'assèche : +10 °C possibles en quelques heures.", why_en: "Air descending the lee slope is compressed, warms and dries: +10 °C possible within hours." },
  { q_fr: "La vigilance orange signifie…", q_en: "An orange warning means…",
    choices_fr: ["Aucun danger", "Phénomène dangereux, soyez très vigilant", "Danger extrême, restez chez vous", "Simple information"], choices_en: ["No danger", "Dangerous phenomenon, be very vigilant", "Extreme danger, stay home", "Simple information"], answer: 1,
    why_fr: "Orange = phénomène dangereux attendu ; rouge = danger extrême. Jaune = soyez attentif.", why_en: "Orange = dangerous phenomenon expected; red = extreme danger. Yellow = be aware." },
  { q_fr: "Brest a un climat…", q_en: "Brest has a … climate",
    choices_fr: ["Méditerranéen", "Continental", "Océanique", "Montagnard"], choices_en: ["Mediterranean", "Continental", "Oceanic", "Mountain"], answer: 2,
    why_fr: "Hivers doux, étés frais, pluies fréquentes : le climat océanique de la façade atlantique.", why_en: "Mild winters, cool summers, frequent rain: the oceanic climate of the Atlantic coast." },
  { q_fr: "À 500 hPa, une dorsale correspond à…", q_en: "At 500 hPa, a ridge corresponds to…",
    choices_fr: ["De l'instabilité", "De la subsidence et du beau temps", "Un front froid", "Une goutte froide"], choices_en: ["Instability", "Subsidence and fair weather", "A cold front", "A cut-off low"], answer: 1,
    why_fr: "Dorsale d'altitude = air qui descend, se réchauffe et s'assèche : temps stable.", why_en: "An upper ridge means sinking, warming, drying air: stable weather." },
];

export const evalQuestions: QuizQ[] = [
  ...quizQuestions.slice(0, 6),
  { q_fr: "Une dépression se creuse de 30 hPa en 24 h : c'est…", q_en: "A depression deepens by 30 hPa in 24 h: this is…",
    choices_fr: ["Normal", "Une cyclogenèse explosive", "Une occlusion", "Un blocage"], choices_en: ["Normal", "Explosive cyclogenesis", "An occlusion", "A block"], answer: 1,
    why_fr: "Plus de 24 hPa en 24 h aux latitudes moyennes = creusement explosif, typique des grandes tempêtes atlantiques.", why_en: "More than 24 hPa in 24 h at mid-latitudes = explosive deepening, typical of major Atlantic storms." },
  { q_fr: "Pour un épisode cévenol, le produit le plus honnête est…", q_en: "For a Cévennes episode, the most honest product is…",
    choices_fr: ["Un total déterministe unique", "Une probabilité de seuil d'ensemble", "La carte à +360 h", "Le run le plus pluvieux"], choices_en: ["A single deterministic total", "An ensemble threshold probability", "The +360 h chart", "The wettest run"], answer: 1,
    why_fr: "La probabilité de dépasser un seuil (ex. 100 mm) traduit l'incertitude réelle de localisation et d'intensité.", why_en: "The probability of exceeding a threshold (e.g. 100 mm) expresses the real uncertainty in location and intensity." },
  { q_fr: "Le golfe de Gênes est célèbre pour…", q_en: "The Gulf of Genoa is famous for…",
    choices_fr: ["Ses anticyclones permanents", "Sa cyclogenèse intense", "Son absence de vent", "Ses marées géantes"], choices_en: ["Permanent anticyclones", "Intense cyclogenesis", "Absence of wind", "Giant tides"], answer: 1,
    why_fr: "L'air froid franchissant les Alpes y rencontre la Méditerranée chaude : dépressions, mistral et retours d'est.", why_en: "Cold air crossing the Alps meets the warm Mediterranean there: depressions, mistral and easterly returns." },
  { q_fr: "Dans un bulletin, annoncer sa confiance sert à…", q_en: "In a bulletin, stating confidence serves to…",
    choices_fr: ["Remplir le texte", "Communiquer honnêtement l'incertitude", "Éviter les chiffres", "Impressionner"], choices_en: ["Fill the text", "Honestly communicate uncertainty", "Avoid figures", "Impress"], answer: 1,
    why_fr: "La transparence sur l'incertitude fonde la crédibilité du prévisionniste, surtout au-delà de J+5.", why_en: "Transparency about uncertainty underpins forecaster credibility, especially beyond D+5." },
];
