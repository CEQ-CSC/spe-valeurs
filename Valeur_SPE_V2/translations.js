// src/lib/translations.js
// Bilingual content for the CEQ Value Assessment Tool

export const TRANSLATIONS = {
  fr: {
    // Header
    hdrSub: 'Collectif Eau Québec',
    hdrMain: "Outil d'évaluation de la valeur",
    hdrTagline: 'Science participative de l\'eau au Québec',

    // Steps navigation
    steps: ['Profil', 'Portée', 'Données', 'Engagement', 'Impacts', 'Valeur éco.', 'Résultats'],
    stepSubs: [
      'Identification du projet',
      'Envergure et territoire',
      'Qualité et quantité des données',
      'Mobilisation citoyenne',
      'Impacts et bénéfices',
      'Valeur économique & ROI',
      'Valeur globale calculée',
    ],

    // Navigation buttons
    prev: 'Précédent',
    next: 'Suivant',
    calculate: 'Calculer la valeur',
    restart: 'Recommencer',
    downloadReport: 'Générer un rapport détaillé ↗',

    // Step 1 — Profile
    infoStep1: "Ces informations permettront de contextualiser l'évaluation de la valeur de votre projet.",
    f1_name: 'Nom du projet',
    f1_namePlaceholder: 'Ex: Réseau de surveillance du bassin versant X',
    f1_org: 'Organisation responsable',
    f1_region: 'Région',
    f1_regionPlaceholder: 'Ex: Laurentides, Estrie…',
    f1_type: 'Type de projet',
    f1_typeOpts: [
      "Surveillance de la qualité de l'eau",
      'Suivi de la biodiversité aquatique',
      'Suivi hydrologique',
      'Suivi des écosystèmes riverains',
      'Autre',
    ],
    f1_years: 'Durée du projet (années)',
    f1_budget: 'Budget annuel estimé (CAD $)',
    f1_budgetHint: 'Inclure salaires, équipements, frais de coordination',

    // Step 2 — Scope
    infoStep2: "La portée géographique et temporelle influe directement sur la valeur des données collectées.",
    f2_sites: 'Nombre de sites de surveillance',
    f2_geo: 'Portée géographique',
    f2_geoOpts: [
      'Locale (1 municipalité)',
      'Régionale (plusieurs municipalités)',
      'Provinciale',
      'Nationale / Interprovinciale',
    ],
    f2_freq: "Fréquence d'échantillonnage",
    f2_freqOpts: ['Hebdomadaire ou plus', 'Mensuelle', 'Saisonnière (3-4 fois/an)', 'Annuelle'],
    f2_protocol: 'Protocole standardisé utilisé',
    f2_protocolOpts: [
      'Oui — protocole reconnu scientifiquement',
      'Oui — protocole interne',
      'Non — méthodes variables',
      'En développement',
    ],

    // Step 3 — Data
    infoStep3: 'La qualité et la quantité des données sont au cœur de la valeur scientifique du projet.',
    f3_obs: "Nombre total d'observations / mesures par an",
    f3_params: 'Paramètres mesurés',
    f3_paramsOpts: [
      'Température', 'pH', 'Coliformes fécaux', 'Conductivité',
      'Oxygène dissous', 'Turbidité', 'Nutriments (N, P)', 'Métaux lourds',
      'Macroinvertébrés', 'Poissons / biodiversité', 'Débit / hydrologie', 'Microplastiques',
    ],
    f3_qc: 'Niveau de contrôle qualité des données',
    f3_qcOpts: [
      ['Niveau 1 — Aucune validation', 0],
      ['Niveau 2 — Validation de base', 1],
      ['Niveau 3 — Validation expert', 2],
      ['Niveau 4 — Validation + archivage ouvert', 3],
    ],
    f3_share: 'Données partagées dans un dépôt ouvert (ex. DataStream)',
    f3_shareOpts: ['Oui', 'Non', 'En cours'],

    // Step 4 — Engagement
    infoStep4: "L'engagement des citoyens est une valeur ajoutée essentielle de la science participative.",
    f4_vol: 'Nombre de bénévoles / citoyens actifs par an',
    f4_hours: 'Heures de bénévolat par an (estimé)',
    f4_training: 'Formation offerte aux participants',
    f4_trainingOpts: [
      ['Aucune formation', 0],
      ['Formation de base (< 4h)', 1],
      ['Formation approfondie (4-16h)', 2],
      ['Formation certifiante (> 16h)', 3],
    ],
    f4_engagement: 'Niveau d\'engagement des participants',
    f4_engagementOpts: [
      ['Observation passive uniquement', 0],
      ['Collecte de données simple', 1],
      ['Analyse et interprétation des données', 2],
      ['Co-conception et leadership partagé', 3],
    ],
    f4_divers: 'Diversité des groupes impliqués',
    f4_diversOpts: [
      'Citoyens généraux', 'Scolaires / jeunes', 'Peuples autochtones',
      'Organismes de bassin versant', 'Universités / chercheurs', 'Gouvernements', 'Entreprises / industries',
    ],

    // Step 5 — Impacts
    infoStep5: 'Identifiez les impacts concrets de votre projet sur l\'environnement, les communautés et les politiques.',
    f5_env: 'Impacts environnementaux',
    f5_envOpts: [
      'Détection de contamination',
      'Aide à la restauration de milieux',
      "Suivi d'espèces menacées",
      'Réduction de pollutions identifiées',
      'Documentation de changements climatiques',
    ],
    f5_soc: 'Impacts sociaux',
    f5_socOpts: [
      'Renforcement des capacités citoyennes',
      "Sensibilisation à l'environnement aquatique",
      'Création de liens communautaires',
      'Éducation des jeunes',
      'Emplois / stages créés',
    ],
    f5_policy: 'Influence sur les politiques / décisions',
    f5_policyOpts: [
      ['Aucune influence connue', 0],
      ['Données utilisées localement', 1],
      ['Données citées dans des rapports officiels', 2],
      ['Données ayant influencé des politiques', 3],
      ['Données intégrées dans la réglementation', 4],
    ],
    f5_media: 'Rayonnement médiatique / communication',
    f5_mediaOpts: [
      ['Aucun', 0],
      ['Réseaux sociaux seulement', 1],
      ['Médias locaux', 2],
      ['Médias régionaux / provinciaux', 3],
      ['Médias nationaux / internationaux', 4],
    ],

    // Step 6 — Economic value
    infoStep6Title: 'Valeur économique (méthode Water Rangers / SROI)',
    infoStep6: "Cette étape traduit les bénéfices de votre projet en équivalents monétaires, selon la méthodologie de la boîte à outils Water Rangers (Analyse coût-bénéfice & SROI). Entrez vos meilleures estimations.",

    // Volunteer value
    eco_volSection: 'Valeur du bénévolat',
    eco_volHourlyRate: 'Taux horaire bénévole (CAD $/h)',
    eco_volHourlyRateHint: 'Taux de remplacement estimé. Statistique Canada suggère ~28$/h pour les services environnementaux.',
    eco_volHours: 'Heures de bénévolat (reprises de l\'étape 4)',

    // Data replacement value
    eco_dataSection: 'Valeur de remplacement des données',
    eco_costPerObs: 'Coût de collecte professionnelle par observation (CAD $)',
    eco_costPerObsHint: 'Coût estimé si un professionnel effectuait la même collecte (~50-200$/obs selon paramètre).',
    eco_obsCount: "Nombre d'observations (reprises de l'étape 3)",

    // Avoided costs
    eco_avoidSection: 'Coûts évités grâce au programme',
    eco_avoidWater: "Coûts de traitement d'eau évités (CAD $/an)",
    eco_avoidWaterHint: 'Ex: détection précoce de contamination évitant des traitements coûteux.',
    eco_avoidHealth: 'Coûts de santé publique évités (CAD $/an)',
    eco_avoidHealthHint: "Ex: prévention de maladies liées à l'eau contaminée.",
    eco_avoidMonitor: 'Coûts de surveillance gouvernementale substitués (CAD $/an)',

    // Ecosystem services
    eco_ecoSection: 'Services écosystémiques documentés',
    eco_ecoValue: 'Valeur des services écosystémiques documentés (CAD $/an)',
    eco_ecoValueHint: 'Ex: valeur de filtration naturelle, habitat, biodiversité documentée par votre programme.',

    // Education & capacity
    eco_eduSection: 'Formation et renforcement des capacités',
    eco_eduValue: 'Valeur équivalente de formation (CAD $/an)',
    eco_eduValueHint: 'Coût équivalent de formation professionnelle pour les compétences acquises par les participants.',

    // Investment
    eco_investSection: 'Investissement total',
    eco_totalInvest: 'Coût total du programme pour la période évaluée (CAD $)',
    eco_totalInvestHint: 'Budget annuel × durée du projet (ou montant pour la période évaluée).',

    // Swing weighting
    eco_swingSection: 'Pondération de valeur (swing weighting)',
    eco_swingInfo: "Inspirée de la méthode MCDA de Water Rangers : attribuez une importance relative (0-100) à chaque catégorie de bénéfice selon la perspective de vos parties prenantes. La valeur 100 représente le bénéfice jugé le plus important.",
    eco_sw_vol: 'Valeur du bénévolat',
    eco_sw_data: 'Valeur des données',
    eco_sw_avoid: 'Coûts évités',
    eco_sw_eco: 'Services écosystémiques',
    eco_sw_edu: 'Formation / capacités',

    // Results
    r_title: 'Valeur globale du projet',
    r_scoreTitle: 'Score qualitatif (sur 100)',
    r_ecoTitle: 'Valeur économique estimée',
    r_roiTitle: 'Retour sur investissement (ROI)',
    r_scoreLabels: [
      'Qualité scientifique', 'Mobilisation citoyenne',
      'Impacts & influence', 'Portée territoriale', 'Transparence des données',
    ],
    r_ecoLabels: [
      'Bénévolat', 'Données collectées', 'Coûts évités', 'Services écosystémiques', 'Formation',
    ],
    r_globalLevels: ['Valeur initiale', 'Valeur en développement', 'Valeur reconnue', 'Valeur forte', 'Valeur exemplaire'],
    r_recosTitle: 'Recommandations pour améliorer la valeur',
    r_recos: {
      data: 'Améliorer le contrôle qualité et partager vos données dans un dépôt ouvert comme DataStream pour augmenter la valeur scientifique.',
      engagement: 'Diversifier les groupes participants et offrir des formations structurées pour accroître l\'impact social.',
      policy: 'Documenter et communiquer activement l\'utilisation de vos données par les décideurs pour renforcer l\'influence politique.',
      scope: 'Élargir le réseau de sites et la fréquence d\'échantillonnage pour augmenter la valeur territoriale.',
      eco: 'Documenter systématiquement les coûts évités et les services écosystémiques pour renforcer le dossier d\'investissement.',
    },
    r_roiFormula: 'ROI = (Bénéfices totaux − Investissement) ÷ Investissement × 100',
    r_ceqLabel: 'Outil développé par le Collectif Eau Québec · collectif@g3e-ewag.ca',
    r_methodology: 'Méthodologie inspirée de la boîte à outils Water Rangers / Canadian Community-based Water Monitoring Collaborative',
    r_totalBenefits: 'Bénéfices totaux pondérés',
    r_totalInvest: 'Investissement total',
    r_netValue: 'Valeur nette',
    r_sroi: 'SROI — Pour chaque dollar investi, le projet génère',
    r_sroiSuffix: '$ de valeur sociale et environnementale',

    // Units
    cad: 'CAD $',
    hrs: 'heures',
    sites_unit: 'sites',
  },

  en: {
    hdrSub: 'Québec Water Collective',
    hdrMain: 'Value Assessment Tool',
    hdrTagline: 'Participatory water science in Québec',

    steps: ['Profile', 'Scope', 'Data', 'Engagement', 'Impacts', 'Eco. Value', 'Results'],
    stepSubs: [
      'Project identification',
      'Scale and territory',
      'Data quality and quantity',
      'Citizen mobilization',
      'Impacts and benefits',
      'Economic value & ROI',
      'Overall calculated value',
    ],

    prev: 'Previous',
    next: 'Next',
    calculate: 'Calculate value',
    restart: 'Start over',
    downloadReport: 'Generate detailed report ↗',

    infoStep1: 'This information will help contextualize the value assessment of your project.',
    f1_name: 'Project name',
    f1_namePlaceholder: 'Ex: Watershed X monitoring network',
    f1_org: 'Lead organization',
    f1_region: 'Region',
    f1_regionPlaceholder: 'Ex: Laurentians, Eastern Townships…',
    f1_type: 'Project type',
    f1_typeOpts: [
      'Water quality monitoring',
      'Aquatic biodiversity monitoring',
      'Hydrological monitoring',
      'Riparian ecosystem monitoring',
      'Other',
    ],
    f1_years: 'Project duration (years)',
    f1_budget: 'Estimated annual budget (CAD $)',
    f1_budgetHint: 'Include salaries, equipment, coordination costs',

    infoStep2: 'Geographic and temporal scope directly affects the value of data collected.',
    f2_sites: 'Number of monitoring sites',
    f2_geo: 'Geographic scope',
    f2_geoOpts: [
      'Local (1 municipality)',
      'Regional (several municipalities)',
      'Provincial',
      'National / Interprovincial',
    ],
    f2_freq: 'Sampling frequency',
    f2_freqOpts: ['Weekly or more', 'Monthly', 'Seasonal (3-4x/year)', 'Annual'],
    f2_protocol: 'Standardized protocol used',
    f2_protocolOpts: [
      'Yes — scientifically recognized protocol',
      'Yes — internal protocol',
      'No — variable methods',
      'In development',
    ],

    infoStep3: 'Data quality and quantity are at the core of the scientific value of the project.',
    f3_obs: 'Total observations / measurements per year',
    f3_params: 'Parameters measured',
    f3_paramsOpts: [
      'Temperature', 'pH', 'Fecal coliforms', 'Conductivity',
      'Dissolved oxygen', 'Turbidity', 'Nutrients (N, P)', 'Heavy metals',
      'Macroinvertebrates', 'Fish / biodiversity', 'Flow / hydrology', 'Microplastics',
    ],
    f3_qc: 'Data quality control level',
    f3_qcOpts: [
      ['Level 1 — No validation', 0],
      ['Level 2 — Basic validation', 1],
      ['Level 3 — Expert validation', 2],
      ['Level 4 — Validation + open archiving', 3],
    ],
    f3_share: 'Data shared in an open repository (e.g. DataStream)',
    f3_shareOpts: ['Yes', 'No', 'In progress'],

    infoStep4: 'Citizen engagement is an essential added value of participatory science.',
    f4_vol: 'Number of active volunteers / citizens per year',
    f4_hours: 'Volunteer hours per year (estimated)',
    f4_training: 'Training offered to participants',
    f4_trainingOpts: [
      ['No training', 0],
      ['Basic training (< 4h)', 1],
      ['In-depth training (4-16h)', 2],
      ['Certification training (> 16h)', 3],
    ],
    f4_engagement: 'Level of participant engagement',
    f4_engagementOpts: [
      ['Passive observation only', 0],
      ['Simple data collection', 1],
      ['Data analysis and interpretation', 2],
      ['Co-design and shared leadership', 3],
    ],
    f4_divers: 'Diversity of groups involved',
    f4_diversOpts: [
      'General citizens', 'Schools / youth', 'Indigenous peoples',
      'Watershed organizations', 'Universities / researchers', 'Governments', 'Businesses / industries',
    ],

    infoStep5: 'Identify the concrete impacts of your project on the environment, communities and policies.',
    f5_env: 'Environmental impacts',
    f5_envOpts: [
      'Contamination detection',
      'Support for habitat restoration',
      'Monitoring of threatened species',
      'Identification and reduction of pollution',
      'Documentation of climate change effects',
    ],
    f5_soc: 'Social impacts',
    f5_socOpts: [
      'Strengthening citizen capacity',
      'Raising awareness of aquatic environments',
      'Building community ties',
      'Youth education',
      'Jobs / internships created',
    ],
    f5_policy: 'Influence on policies / decisions',
    f5_policyOpts: [
      ['No known influence', 0],
      ['Data used locally', 1],
      ['Data cited in official reports', 2],
      ['Data that influenced policies', 3],
      ['Data integrated into regulations', 4],
    ],
    f5_media: 'Media outreach / communications',
    f5_mediaOpts: [
      ['None', 0],
      ['Social media only', 1],
      ['Local media', 2],
      ['Regional / provincial media', 3],
      ['National / international media', 4],
    ],

    infoStep6Title: 'Economic Value (Water Rangers / SROI method)',
    infoStep6: 'This step translates your project\'s benefits into monetary equivalents, following the Water Rangers toolkit methodology (Cost-benefit analysis & SROI). Enter your best estimates.',

    eco_volSection: 'Volunteer value',
    eco_volHourlyRate: 'Volunteer hourly rate (CAD $/h)',
    eco_volHourlyRateHint: 'Estimated replacement rate. Statistics Canada suggests ~$28/h for environmental services.',
    eco_volHours: 'Volunteer hours (from step 4)',

    eco_dataSection: 'Data replacement value',
    eco_costPerObs: 'Professional collection cost per observation (CAD $)',
    eco_costPerObsHint: 'Estimated cost if a professional performed the same collection (~$50-200/obs depending on parameter).',
    eco_obsCount: 'Observation count (from step 3)',

    eco_avoidSection: 'Costs avoided through the program',
    eco_avoidWater: 'Water treatment costs avoided (CAD $/year)',
    eco_avoidWaterHint: 'Ex: early contamination detection avoiding costly treatments.',
    eco_avoidHealth: 'Public health costs avoided (CAD $/year)',
    eco_avoidHealthHint: 'Ex: prevention of waterborne diseases.',
    eco_avoidMonitor: 'Government monitoring costs substituted (CAD $/year)',

    eco_ecoSection: 'Documented ecosystem services',
    eco_ecoValue: 'Value of documented ecosystem services (CAD $/year)',
    eco_ecoValueHint: 'Ex: value of natural filtration, habitat, biodiversity documented by your program.',

    eco_eduSection: 'Training and capacity building',
    eco_eduValue: 'Equivalent training value (CAD $/year)',
    eco_eduValueHint: 'Equivalent professional training cost for skills acquired by participants.',

    eco_investSection: 'Total investment',
    eco_totalInvest: 'Total program cost for the evaluated period (CAD $)',
    eco_totalInvestHint: 'Annual budget × project duration (or amount for the evaluated period).',

    eco_swingSection: 'Value weighting (swing weighting)',
    eco_swingInfo: 'Inspired by the Water Rangers MCDA method: assign a relative importance (0-100) to each benefit category from your stakeholders\' perspective. A value of 100 represents the benefit deemed most important.',
    eco_sw_vol: 'Volunteer value',
    eco_sw_data: 'Data value',
    eco_sw_avoid: 'Avoided costs',
    eco_sw_eco: 'Ecosystem services',
    eco_sw_edu: 'Training / capacity',

    r_title: 'Overall project value',
    r_scoreTitle: 'Qualitative score (out of 100)',
    r_ecoTitle: 'Estimated economic value',
    r_roiTitle: 'Return on investment (ROI)',
    r_scoreLabels: [
      'Scientific quality', 'Citizen mobilization',
      'Impacts & influence', 'Territorial reach', 'Data transparency',
    ],
    r_ecoLabels: [
      'Volunteering', 'Data collected', 'Avoided costs', 'Ecosystem services', 'Training',
    ],
    r_globalLevels: ['Initial value', 'Developing value', 'Recognized value', 'Strong value', 'Exemplary value'],
    r_recosTitle: 'Recommendations to improve value',
    r_recos: {
      data: 'Improve quality control and share your data in an open repository like DataStream to increase scientific value.',
      engagement: 'Diversify participant groups and offer structured training to increase social impact.',
      policy: 'Actively document and communicate how decision-makers use your data to strengthen policy influence.',
      scope: 'Expand the network of sites and sampling frequency to increase territorial value.',
      eco: 'Systematically document avoided costs and ecosystem services to strengthen the investment case.',
    },
    r_roiFormula: 'ROI = (Total benefits − Investment) ÷ Investment × 100',
    r_ceqLabel: 'Tool developed by the Québec Water Collective · collectif@g3e-ewag.ca',
    r_methodology: 'Methodology inspired by the Water Rangers toolkit / Canadian Community-based Water Monitoring Collaborative',
    r_totalBenefits: 'Total weighted benefits',
    r_totalInvest: 'Total investment',
    r_netValue: 'Net value',
    r_sroi: 'SROI — For every dollar invested, the project generates',
    r_sroiSuffix: '$ of social and environmental value',

    cad: 'CAD $',
    hrs: 'hours',
    sites_unit: 'sites',
  },
}
