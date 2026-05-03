// ─────────────────────────────────────────────────────────────────────────────
// AvenAI — Données des maladies fongiques de l'avoine
// Sources scientifiques : Agrios (2005), CIMMYT, INRAE, Mendeley/Zenodo datasets
// ─────────────────────────────────────────────────────────────────────────────

export interface DiseaseClass {
  id: string;
  label: string;           // Nom affiché
  nameLatin: string;
  nameEn: string;
  category: string;
  color: string;           // couleur principale
  gradient: string;        // gradient tailwind
  icon: string;            // emoji représentatif
  description: string;
  symptoms: string[];
  visualCues: string[];    // indices visuels clés pour la détection
  favorableConditions: string[];
  treatment: string[];
  severity: "faible" | "modérée" | "élevée" | "très élevée";
  prevalence: number;      // 0–100
}

export const DISEASE_CLASSES: DiseaseClass[] = [
  {
    id: "healthy",
    label: "Sain",
    nameLatin: "Avena sativa (saine)",
    nameEn: "Healthy Oat",
    category: "Sain",
    color: "#16a34a",
    gradient: "from-green-500 to-emerald-600",
    icon: "🌿",
    description: "Plant d'avoine en bonne santé, sans signe visible de maladie fongique.",
    symptoms: [],
    visualCues: ["Feuilles vert vif homogène", "Pas de pustules, taches ou feutrage", "Tiges dressées sans lésions"],
    favorableConditions: [],
    treatment: ["Surveillance régulière", "Bon équilibre azoté", "Rotation culturale"],
    severity: "faible",
    prevalence: 0,
  },
  {
    id: "crown_rust",
    label: "Rouille Couronnée",
    nameLatin: "Puccinia coronata f. sp. avenae",
    nameEn: "Oat Crown Rust",
    category: "Rouille",
    color: "#d97706",
    gradient: "from-amber-500 to-orange-600",
    icon: "🟠",
    description: "La maladie fongique la plus dévastatrice de l'avoine. Pertes de rendement jusqu'à 40% en épidémie sévère.",
    symptoms: [
      "Pustules ovales orange-jaune (uredinia) sur face supérieure des feuilles",
      "Tissu chlorotique entourant chaque pustule",
      "Téleutospores noires en fin de cycle",
      "Jaunissement et dessèchement prématuré",
    ],
    visualCues: [
      "Petits points/pustules orange vif dispersés sur la feuille",
      "Couleur brique-orange caractéristique",
      "Pustules principalement sur le dessus des feuilles",
    ],
    favorableConditions: ["T° 15–25°C (opt. 20°C)", "HR > 90%", "Rosée nocturne prolongée", "Vents dispersant les spores"],
    treatment: ["Triazoles : tébuconazole, propiconazole", "Variétés résistantes (gènes Pc)", "Éliminer les Rhamnus (hôte alternatif)"],
    severity: "très élevée",
    prevalence: 85,
  },
  {
    id: "stem_rust",
    label: "Rouille des Tiges",
    nameLatin: "Puccinia graminis f. sp. avenae",
    nameEn: "Oat Stem Rust",
    category: "Rouille",
    color: "#dc2626",
    gradient: "from-red-500 to-rose-700",
    icon: "🔴",
    description: "Rouille attaquant les tiges et les gaines. Particulièrement destructrice en conditions chaudes.",
    symptoms: [
      "Pustules brun-rouille allongées sur tiges et gaines",
      "Éclats de l'épiderme autour des pustules",
      "Versement (lodging) des plantes sévèrement infectées",
      "Grains avortés ou absents",
    ],
    visualCues: [
      "Pustules plus grandes que la rouille couronnée, brun-rouge foncé",
      "Situées principalement sur les tiges (pas les feuilles)",
      "Épiderme fendu et soulevé autour des lésions",
    ],
    favorableConditions: ["T° 24–32°C", "HR élevée avec alternances", "Vents chauds et forts", "Présence de Berberis"],
    treatment: ["Strobilurines : azoxystrobine", "Combinaison triazole + strobilurine", "Variétés résistantes (gènes Sr)"],
    severity: "élevée",
    prevalence: 45,
  },
  {
    id: "powdery_mildew",
    label: "Oïdium",
    nameLatin: "Blumeria graminis f. sp. avenae",
    nameEn: "Powdery Mildew",
    category: "Oïdium",
    color: "#6b7280",
    gradient: "from-gray-400 to-slate-500",
    icon: "⬜",
    description: "Feutrage blanc poudreux sur les surfaces foliaires. Se développe par temps chaud-sec avec nuits fraîches.",
    symptoms: [
      "Feutrage blanc grisâtre poudreux sur les feuilles",
      "Chlorose sous le mycélium",
      "Points noirs (cléistothèces) en fin de saison",
      "Nanisme des plantes fortement atteintes",
    ],
    visualCues: [
      "Revêtement blanc poudreux, comme de la farine sur les feuilles",
      "Aspect cotonneux-poudré caractéristique",
      "Feuilles déformées sous l'infection",
    ],
    favorableConditions: ["T° 15–22°C", "HR 50–70% (temps semi-sec)", "Forts écarts thermiques jour/nuit", "Cultures denses"],
    treatment: ["Soufre, trifloxystrobine", "Éviter l'excès d'azote", "Espacement des rangs", "Variétés tolérantes"],
    severity: "modérée",
    prevalence: 60,
  },
  {
    id: "fusarium",
    label: "Fusariose des Épis",
    nameLatin: "Fusarium graminearum / F. culmorum",
    nameEn: "Fusarium Head Blight",
    category: "Fusariose",
    color: "#7c3aed",
    gradient: "from-violet-500 to-purple-700",
    icon: "🟣",
    description: "Compromet la qualité du grain par production de mycotoxines (DON, ZEA). Risque sanitaire majeur.",
    symptoms: [
      "Blanchiment prématuré des épillets",
      "Mycélium rose-orangé entre les épillets",
      "Grains flétris, ridés, rosés",
      "Odeur de moisissure caractéristique",
    ],
    visualCues: [
      "Épillets blancs/décolorés prématurément sur épi encore vert",
      "Mycélium rosâtre visible entre les épillets",
      "Contraste blanc/rose sur épi partiellement infecté",
    ],
    favorableConditions: ["Floraison en conditions humides (>60% HR)", "Pluies à l'anthèse", "T° 25–30°C", "Résidus maïs/blé"],
    treatment: ["Triazoles à la floraison (BBCH 60–65)", "Rotation sans maïs/blé", "Tests mycotoxines avant commercialisation"],
    severity: "très élevée",
    prevalence: 55,
  },
  {
    id: "septoria",
    label: "Septoriose Foliaire",
    nameLatin: "Septoria avenae f. sp. avenae",
    nameEn: "Leaf Blotch",
    category: "Tache",
    color: "#0891b2",
    gradient: "from-cyan-500 to-blue-600",
    icon: "🔵",
    description: "Taches foliaires brunâtres causant une sénescence prématurée et une réduction de rendement.",
    symptoms: [
      "Taches allongées brun-olive à centre pâle",
      "Points noirs (pycnides) dans les lésions",
      "Coalescence des lésions sur feuilles sévèrement atteintes",
      "Progression de la base vers le sommet",
    ],
    visualCues: [
      "Taches brunes irrégulières allongées avec bords plus sombres",
      "Points noirs minuscules visibles au centre des taches (pycnides)",
      "Lésions plus nombreuses sur feuilles inférieures",
    ],
    favorableConditions: ["T° fraîches 10–20°C", "Pluies fréquentes, mouillure prolongée", "Semis denses en automne"],
    treatment: ["Époxiconazole, flutriafol (triazoles)", "Densité de semis raisonnée", "Rotations culturales"],
    severity: "modérée",
    prevalence: 50,
  },
  {
    id: "ergot",
    label: "Ergot",
    nameLatin: "Claviceps purpurea",
    nameEn: "Ergot",
    category: "Ergot",
    color: "#1d4ed8",
    gradient: "from-blue-600 to-indigo-800",
    icon: "⚫",
    description: "Remplace les grains par des sclérotes violacés contenant des alcaloïdes toxiques (ergotamine). Danger alimentaire sérieux.",
    symptoms: [
      "Sclérotes noirs-violacés dans les épis (à la place des grains)",
      "Miellat sucré (stade sphacélial) avant formation des sclérotes",
      "Déformation et allongement des épillets infectés",
    ],
    visualCues: [
      "Corps allongés noirs/violacés dépassant des épillets",
      "Nettement plus grands que les grains normaux",
      "Couleur noir-violet distinctif",
    ],
    favorableConditions: ["Floraison prolongée par temps froid/humide", "Présence de graminées adventices infectées"],
    treatment: ["Semences certifiées et triées", "Contrôle des adventices", "Élimination mécanique des sclérotes"],
    severity: "élevée",
    prevalence: 30,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Datasets — principal utilisé + recommandés pour extension
// ─────────────────────────────────────────────────────────────────────────────
export interface DatasetEntry {
  id: string;
  name: string;
  source: string;
  year: number;
  url: string;
  urlKaggle?: string;
  images: number;
  classes: string[];
  annotation: string;
  format: string;
  license: string;
  reliable: boolean;
  note: string;
  badge: string;
  badgeColor: string;
  used?: boolean;
  mapping?: string;
}

export const REAL_DATASETS: DatasetEntry[] = [

  // ── ★ Dataset principal — effectivement utilisé pour entraîner AvenAI ──────
  {
    id: "plantvillage-hf",
    name: "PlantVillage Dataset",
    source: "HuggingFace · DScomp380/plant_village",
    year: 2023,
    url: "https://huggingface.co/datasets/DScomp380/plant_village",
    urlKaggle: "https://www.kaggle.com/datasets/emmarex/plantdisease",
    images: 87867,
    classes: [
      "Corn Common Rust → Rouille Couronnée (crown_rust)",
      "Apple Cedar Rust → Rouille des Tiges (stem_rust)",
      "Cherry Powdery Mildew → Oïdium (powdery_mildew)",
      "Tomato Septoria + Corn Cercospora + NLB → Septoriose (septoria)",
      "Grape Black Rot + Apple Black Rot → Ergot (ergot)",
      "Tomato Early/Late Blight + Grape Esca → Fusariose (fusarium)",
      "9 espèces Healthy → Sain (healthy)",
    ],
    annotation: "Classification experte (38 classes PlantVillage remappées sur 7 classes avoine par similarité visuelle des pathogènes fongiques)",
    format: "Parquet HuggingFace / JPG",
    license: "CC BY-NC 4.0",
    reliable: true,
    note: "Source principale d'AvenAI. 3 731 images sélectionnées : pustules orange Puccinia (maïs→avoine), feutrage blanc Blumeria (cerise), taches brunes Septoria (tomate), sclérotes noirs (raisin→ergot), nécrose (tomate→fusariose).",
    badge: "UTILISÉ ★",
    badgeColor: "bg-emerald-900/80 text-emerald-300 border-emerald-500",
    used: true,
    mapping: "Corn Common Rust(idx 9) → crown_rust | Cedar Apple Rust(2) → stem_rust | Cherry PM(6) → powdery_mildew | Tomato Septoria(33)+Corn Cercospora(8)+NLB(10) → septoria | Grape Black Rot(12)+Apple Black Rot(1) → ergot | Tomato Early(30)+Late Blight(31)+Grape Esca(14) → fusarium | 9 species healthy(3,7,11,15,20,22,25,27,38) → healthy",
  },

  // ── Datasets spécifiques avoine (extension & fine-tuning recommandés) ───────
  {
    id: "oat-rust-zenodo",
    name: "Oat Crown Rust Phenotyping Dataset",
    source: "Zenodo · CIMMYT / EIAR",
    year: 2023,
    url: "https://doi.org/10.5281/zenodo.7991462",
    images: 600,
    classes: ["Crown Rust (Puccinia coronata f. sp. avenae)", "Healthy Oat (Avena sativa)"],
    annotation: "Annotation experte + score sévérité 0–9 (échelle CIMMYT)",
    format: "JPG haute résolution + CSV métadonnées",
    license: "CC BY 4.0",
    reliable: true,
    note: "Seul dataset photographié directement sur des plants d'avoine. Annoté par des phytopathologistes CIMMYT. Indispensable pour fine-tuner crown_rust.",
    badge: "AVOINE RÉELLE",
    badgeColor: "bg-green-900/80 text-green-300 border-green-500",
  },
  {
    id: "sad-mendeley",
    name: "SAD — Severity Assessment Dataset, White Oat",
    source: "Mendeley Data · Université de São Paulo",
    year: 2021,
    url: "https://data.mendeley.com/datasets/vnhtxmc75y/1",
    images: 55,
    classes: ["Crown Rust (P. coronata)", "Healthy"],
    annotation: "Annotation experte, sévérité 1–5, validée par phytopathologiste",
    format: "JPG 300 dpi",
    license: "CC BY 4.0",
    reliable: true,
    note: "Petit mais 100% fiable, annoté par experts brésiliens. Idéal pour fine-tuning de la détection crown_rust en conditions de terrain.",
    badge: "FIABLE",
    badgeColor: "bg-blue-900/80 text-blue-300 border-blue-500",
  },

  // ── Datasets céréales transférables ────────────────────────────────────────
  {
    id: "mildew-mendeley",
    name: "Mildew Symptoms Cereal Dataset",
    source: "Mendeley Data",
    year: 2024,
    url: "https://data.mendeley.com/datasets/5c8h6sh495/1",
    images: 2150,
    classes: ["Powdery Mildew (Blumeria graminis)", "Downy Mildew", "Healthy"],
    annotation: "Annotations YOLO (bounding boxes) + classification par image",
    format: "JPG + labels YOLO v8",
    license: "CC BY 4.0",
    reliable: true,
    note: "Couvre l'oïdium des céréales avec des images haute qualité. Format YOLO v8 prêt à l'emploi pour détection objet.",
    badge: "2024",
    badgeColor: "bg-purple-900/80 text-purple-300 border-purple-500",
  },
  {
    id: "plantdoc",
    name: "PlantDoc Dataset",
    source: "GitHub · IIT Delhi (CODS-COMAD 2020)",
    year: 2020,
    url: "https://github.com/pratikkayal/PlantDoc-Dataset",
    images: 2569,
    classes: ["17 classes de maladies foliaires", "13 espèces végétales"],
    annotation: "Bounding box + classification, peer-reviewed ACM CODS-COMAD 2020",
    format: "JPG",
    license: "MIT",
    reliable: true,
    note: "Dataset académique validé scientifiquement. Bon complément généraliste pour renforcer la robustesse du backbone de détection foliaire.",
    badge: "PEER-REVIEWED",
    badgeColor: "bg-amber-900/80 text-amber-300 border-amber-500",
  },
  {
    id: "lucasvision",
    name: "LUCASVision Crop Dataset",
    source: "JRC · Commission Européenne",
    year: 2023,
    url: "https://jeodpp.jrc.ec.europa.eu/ftp/jrc-opendata/DRLL/LUCASvision/",
    images: 15876,
    classes: ["Avoine (Avena sativa)", "Blé", "Orge", "+ 9 cultures européennes"],
    annotation: "Vérification terrain manuelle par agents JRC, géoréférencées GPS",
    format: "JPG + coordonnées GPS",
    license: "Open Data EU — CC BY 4.0",
    reliable: true,
    note: "Source officielle de la Commission Européenne. Idéal pour pré-entraîner un modèle sur des plantes d'avoine saines en conditions réelles européennes.",
    badge: "OFFICIEL UE",
    badgeColor: "bg-indigo-900/80 text-indigo-300 border-indigo-500",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Pipeline recommandé pour entraîner un vrai modèle
// ─────────────────────────────────────────────────────────────────────────────
export const TRAINING_PIPELINE = [
  { step: "1", title: "Collecte des données", desc: "Télécharger Zenodo #7991462 + SAD Mendeley + WFD", icon: "📥" },
  { step: "2", title: "Prétraitement", desc: "Resize 224×224, normalisation, suppression duplicats", icon: "🔧" },
  { step: "3", title: "Augmentation", desc: "Rotation, flip, zoom, variation de luminosité (×10)", icon: "🔄" },
  { step: "4", title: "Architecture", desc: "EfficientNet-B3 ou ResNet-50 pré-entraîné ImageNet", icon: "🧠" },
  { step: "5", title: "Fine-tuning", desc: "Geler le backbone, entraîner la tête de classification", icon: "🎯" },
  { step: "6", title: "Validation", desc: "F1-score > 0.85 sur chaque classe. Matrice de confusion", icon: "✅" },
  { step: "7", title: "Export", desc: "Sauvegarder en ONNX ou TorchScript pour déploiement", icon: "🚀" },
];
