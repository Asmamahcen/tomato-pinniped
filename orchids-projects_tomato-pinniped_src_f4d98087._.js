(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/orchids-projects/tomato-pinniped/src/lib/diseases.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// ─────────────────────────────────────────────────────────────────────────────
// AvenAI — Données des maladies fongiques de l'avoine
// Sources scientifiques : Agrios (2005), CIMMYT, INRAE, Mendeley/Zenodo datasets
// ─────────────────────────────────────────────────────────────────────────────
__turbopack_context__.s([
    "DISEASE_CLASSES",
    ()=>DISEASE_CLASSES,
    "REAL_DATASETS",
    ()=>REAL_DATASETS,
    "TRAINING_PIPELINE",
    ()=>TRAINING_PIPELINE
]);
const DISEASE_CLASSES = [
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
        visualCues: [
            "Feuilles vert vif homogène",
            "Pas de pustules, taches ou feutrage",
            "Tiges dressées sans lésions"
        ],
        favorableConditions: [],
        treatment: [
            "Surveillance régulière",
            "Bon équilibre azoté",
            "Rotation culturale"
        ],
        severity: "faible",
        prevalence: 0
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
            "Jaunissement et dessèchement prématuré"
        ],
        visualCues: [
            "Petits points/pustules orange vif dispersés sur la feuille",
            "Couleur brique-orange caractéristique",
            "Pustules principalement sur le dessus des feuilles"
        ],
        favorableConditions: [
            "T° 15–25°C (opt. 20°C)",
            "HR > 90%",
            "Rosée nocturne prolongée",
            "Vents dispersant les spores"
        ],
        treatment: [
            "Triazoles : tébuconazole, propiconazole",
            "Variétés résistantes (gènes Pc)",
            "Éliminer les Rhamnus (hôte alternatif)"
        ],
        severity: "très élevée",
        prevalence: 85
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
            "Grains avortés ou absents"
        ],
        visualCues: [
            "Pustules plus grandes que la rouille couronnée, brun-rouge foncé",
            "Situées principalement sur les tiges (pas les feuilles)",
            "Épiderme fendu et soulevé autour des lésions"
        ],
        favorableConditions: [
            "T° 24–32°C",
            "HR élevée avec alternances",
            "Vents chauds et forts",
            "Présence de Berberis"
        ],
        treatment: [
            "Strobilurines : azoxystrobine",
            "Combinaison triazole + strobilurine",
            "Variétés résistantes (gènes Sr)"
        ],
        severity: "élevée",
        prevalence: 45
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
            "Nanisme des plantes fortement atteintes"
        ],
        visualCues: [
            "Revêtement blanc poudreux, comme de la farine sur les feuilles",
            "Aspect cotonneux-poudré caractéristique",
            "Feuilles déformées sous l'infection"
        ],
        favorableConditions: [
            "T° 15–22°C",
            "HR 50–70% (temps semi-sec)",
            "Forts écarts thermiques jour/nuit",
            "Cultures denses"
        ],
        treatment: [
            "Soufre, trifloxystrobine",
            "Éviter l'excès d'azote",
            "Espacement des rangs",
            "Variétés tolérantes"
        ],
        severity: "modérée",
        prevalence: 60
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
            "Odeur de moisissure caractéristique"
        ],
        visualCues: [
            "Épillets blancs/décolorés prématurément sur épi encore vert",
            "Mycélium rosâtre visible entre les épillets",
            "Contraste blanc/rose sur épi partiellement infecté"
        ],
        favorableConditions: [
            "Floraison en conditions humides (>60% HR)",
            "Pluies à l'anthèse",
            "T° 25–30°C",
            "Résidus maïs/blé"
        ],
        treatment: [
            "Triazoles à la floraison (BBCH 60–65)",
            "Rotation sans maïs/blé",
            "Tests mycotoxines avant commercialisation"
        ],
        severity: "très élevée",
        prevalence: 55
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
            "Progression de la base vers le sommet"
        ],
        visualCues: [
            "Taches brunes irrégulières allongées avec bords plus sombres",
            "Points noirs minuscules visibles au centre des taches (pycnides)",
            "Lésions plus nombreuses sur feuilles inférieures"
        ],
        favorableConditions: [
            "T° fraîches 10–20°C",
            "Pluies fréquentes, mouillure prolongée",
            "Semis denses en automne"
        ],
        treatment: [
            "Époxiconazole, flutriafol (triazoles)",
            "Densité de semis raisonnée",
            "Rotations culturales"
        ],
        severity: "modérée",
        prevalence: 50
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
            "Déformation et allongement des épillets infectés"
        ],
        visualCues: [
            "Corps allongés noirs/violacés dépassant des épillets",
            "Nettement plus grands que les grains normaux",
            "Couleur noir-violet distinctif"
        ],
        favorableConditions: [
            "Floraison prolongée par temps froid/humide",
            "Présence de graminées adventices infectées"
        ],
        treatment: [
            "Semences certifiées et triées",
            "Contrôle des adventices",
            "Élimination mécanique des sclérotes"
        ],
        severity: "élevée",
        prevalence: 30
    }
];
const REAL_DATASETS = [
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
            "9 espèces Healthy → Sain (healthy)"
        ],
        annotation: "Classification experte (38 classes PlantVillage remappées sur 7 classes avoine par similarité visuelle des pathogènes fongiques)",
        format: "Parquet HuggingFace / JPG",
        license: "CC BY-NC 4.0",
        reliable: true,
        note: "Source principale d'AvenAI. 3 731 images sélectionnées : pustules orange Puccinia (maïs→avoine), feutrage blanc Blumeria (cerise), taches brunes Septoria (tomate), sclérotes noirs (raisin→ergot), nécrose (tomate→fusariose).",
        badge: "UTILISÉ ★",
        badgeColor: "bg-emerald-900/80 text-emerald-300 border-emerald-500",
        used: true,
        mapping: "Corn Common Rust(idx 9) → crown_rust | Cedar Apple Rust(2) → stem_rust | Cherry PM(6) → powdery_mildew | Tomato Septoria(33)+Corn Cercospora(8)+NLB(10) → septoria | Grape Black Rot(12)+Apple Black Rot(1) → ergot | Tomato Early(30)+Late Blight(31)+Grape Esca(14) → fusarium | 9 species healthy(3,7,11,15,20,22,25,27,38) → healthy"
    },
    // ── Datasets spécifiques avoine (extension & fine-tuning recommandés) ───────
    {
        id: "oat-rust-zenodo",
        name: "Oat Crown Rust Phenotyping Dataset",
        source: "Zenodo · CIMMYT / EIAR",
        year: 2023,
        url: "https://doi.org/10.5281/zenodo.7991462",
        images: 600,
        classes: [
            "Crown Rust (Puccinia coronata f. sp. avenae)",
            "Healthy Oat (Avena sativa)"
        ],
        annotation: "Annotation experte + score sévérité 0–9 (échelle CIMMYT)",
        format: "JPG haute résolution + CSV métadonnées",
        license: "CC BY 4.0",
        reliable: true,
        note: "Seul dataset photographié directement sur des plants d'avoine. Annoté par des phytopathologistes CIMMYT. Indispensable pour fine-tuner crown_rust.",
        badge: "AVOINE RÉELLE",
        badgeColor: "bg-green-900/80 text-green-300 border-green-500"
    },
    {
        id: "sad-mendeley",
        name: "SAD — Severity Assessment Dataset, White Oat",
        source: "Mendeley Data · Université de São Paulo",
        year: 2021,
        url: "https://data.mendeley.com/datasets/vnhtxmc75y/1",
        images: 55,
        classes: [
            "Crown Rust (P. coronata)",
            "Healthy"
        ],
        annotation: "Annotation experte, sévérité 1–5, validée par phytopathologiste",
        format: "JPG 300 dpi",
        license: "CC BY 4.0",
        reliable: true,
        note: "Petit mais 100% fiable, annoté par experts brésiliens. Idéal pour fine-tuning de la détection crown_rust en conditions de terrain.",
        badge: "FIABLE",
        badgeColor: "bg-blue-900/80 text-blue-300 border-blue-500"
    },
    // ── Datasets céréales transférables ────────────────────────────────────────
    {
        id: "mildew-mendeley",
        name: "Mildew Symptoms Cereal Dataset",
        source: "Mendeley Data",
        year: 2024,
        url: "https://data.mendeley.com/datasets/5c8h6sh495/1",
        images: 2150,
        classes: [
            "Powdery Mildew (Blumeria graminis)",
            "Downy Mildew",
            "Healthy"
        ],
        annotation: "Annotations YOLO (bounding boxes) + classification par image",
        format: "JPG + labels YOLO v8",
        license: "CC BY 4.0",
        reliable: true,
        note: "Couvre l'oïdium des céréales avec des images haute qualité. Format YOLO v8 prêt à l'emploi pour détection objet.",
        badge: "2024",
        badgeColor: "bg-purple-900/80 text-purple-300 border-purple-500"
    },
    {
        id: "plantdoc",
        name: "PlantDoc Dataset",
        source: "GitHub · IIT Delhi (CODS-COMAD 2020)",
        year: 2020,
        url: "https://github.com/pratikkayal/PlantDoc-Dataset",
        images: 2569,
        classes: [
            "17 classes de maladies foliaires",
            "13 espèces végétales"
        ],
        annotation: "Bounding box + classification, peer-reviewed ACM CODS-COMAD 2020",
        format: "JPG",
        license: "MIT",
        reliable: true,
        note: "Dataset académique validé scientifiquement. Bon complément généraliste pour renforcer la robustesse du backbone de détection foliaire.",
        badge: "PEER-REVIEWED",
        badgeColor: "bg-amber-900/80 text-amber-300 border-amber-500"
    },
    {
        id: "lucasvision",
        name: "LUCASVision Crop Dataset",
        source: "JRC · Commission Européenne",
        year: 2023,
        url: "https://jeodpp.jrc.ec.europa.eu/ftp/jrc-opendata/DRLL/LUCASvision/",
        images: 15876,
        classes: [
            "Avoine (Avena sativa)",
            "Blé",
            "Orge",
            "+ 9 cultures européennes"
        ],
        annotation: "Vérification terrain manuelle par agents JRC, géoréférencées GPS",
        format: "JPG + coordonnées GPS",
        license: "Open Data EU — CC BY 4.0",
        reliable: true,
        note: "Source officielle de la Commission Européenne. Idéal pour pré-entraîner un modèle sur des plantes d'avoine saines en conditions réelles européennes.",
        badge: "OFFICIEL UE",
        badgeColor: "bg-indigo-900/80 text-indigo-300 border-indigo-500"
    }
];
const TRAINING_PIPELINE = [
    {
        step: "1",
        title: "Collecte des données",
        desc: "Télécharger Zenodo #7991462 + SAD Mendeley + WFD",
        icon: "📥"
    },
    {
        step: "2",
        title: "Prétraitement",
        desc: "Resize 224×224, normalisation, suppression duplicats",
        icon: "🔧"
    },
    {
        step: "3",
        title: "Augmentation",
        desc: "Rotation, flip, zoom, variation de luminosité (×10)",
        icon: "🔄"
    },
    {
        step: "4",
        title: "Architecture",
        desc: "EfficientNet-B3 ou ResNet-50 pré-entraîné ImageNet",
        icon: "🧠"
    },
    {
        step: "5",
        title: "Fine-tuning",
        desc: "Geler le backbone, entraîner la tête de classification",
        icon: "🎯"
    },
    {
        step: "6",
        title: "Validation",
        desc: "F1-score > 0.85 sur chaque classe. Matrice de confusion",
        icon: "✅"
    },
    {
        step: "7",
        title: "Export",
        desc: "Sauvegarder en ONNX ou TorchScript pour déploiement",
        icon: "🚀"
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/orchids-projects/tomato-pinniped/src/lib/supabase.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "supabase",
    ()=>supabase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/@supabase/supabase-js/dist/index.mjs [app-client] (ecmascript) <locals>");
;
const supabaseUrl = ("TURBOPACK compile-time value", "https://bcuwlxvhofjejlaenvgf.supabase.co");
const supabaseAnonKey = ("TURBOPACK compile-time value", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJjdXdseHZob2ZqZWpsYWVudmdmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI3MTA4MTIsImV4cCI6MjA4ODI4NjgxMn0.nXTy_HquWHQr7CyL63PI7MObgHRhDOWO2qzac0UMhyw");
const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(supabaseUrl, supabaseAnonKey);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MetricsTab
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$LineChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/recharts/es6/chart/LineChart.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/recharts/es6/cartesian/Line.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/recharts/es6/cartesian/XAxis.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/recharts/es6/cartesian/YAxis.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/recharts/es6/cartesian/CartesianGrid.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/recharts/es6/component/Tooltip.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Legend$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/recharts/es6/component/Legend.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/recharts/es6/component/ResponsiveContainer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/recharts/es6/chart/BarChart.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/recharts/es6/cartesian/Bar.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/recharts/es6/component/Cell.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/brain.js [app-client] (ecmascript) <export default as Brain>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/database.js [app-client] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flask$2d$conical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FlaskConical$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/flask-conical.js [app-client] (ecmascript) <export default as FlaskConical>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/book-open.js [app-client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/external-link.js [app-client] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/trending-up.js [app-client] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/layers.js [app-client] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/cpu.js [app-client] (ecmascript) <export default as Cpu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
// ── Couleurs par classe ────────────────────────────────────────────────────────
const CLASS_COLORS = {
    crown_rust: "#d97706",
    stem_rust: "#dc2626",
    powdery_mildew: "#9ca3af",
    fusarium: "#7c3aed",
    septoria: "#0891b2",
    ergot: "#1d4ed8",
    healthy: "#16a34a"
};
// ── Composant KPI ──────────────────────────────────────────────────────────────
function KPICard(param) {
    let { icon: Icon, label, value, sub, color } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src\\components\\MetricsTab.tsx:54:4",
        "data-orchids-name": "div",
        className: "bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col gap-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src\\components\\MetricsTab.tsx:55:6",
                "data-orchids-name": "div",
                className: "w-10 h-10 rounded-xl flex items-center justify-center ".concat(color),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                    "data-orchids-id": "src\\components\\MetricsTab.tsx:56:8",
                    "data-orchids-name": "Icon",
                    className: "w-5 h-5 text-white"
                }, void 0, false, {
                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                    lineNumber: 56,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src\\components\\MetricsTab.tsx:58:6",
                "data-orchids-name": "div",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:59:8",
                        "data-orchids-name": "p",
                        className: "text-2xl font-bold text-white",
                        children: value
                    }, void 0, false, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:60:8",
                        "data-orchids-name": "p",
                        className: "text-xs font-semibold text-white/60 uppercase tracking-wide mt-0.5",
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this),
                    sub && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:61:16",
                        "data-orchids-name": "p",
                        className: "text-xs text-white/40 mt-0.5",
                        children: sub
                    }, void 0, false, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 61,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
_c = KPICard;
// ── Tooltip custom ─────────────────────────────────────────────────────────────
function ChartTooltip(param) {
    let { active, payload, label } = param;
    if (!active || !(payload === null || payload === void 0 ? void 0 : payload.length)) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src\\components\\MetricsTab.tsx:73:4",
        "data-orchids-name": "div",
        className: "bg-[#0a1a0b]/95 border border-white/10 rounded-xl px-3 py-2 text-xs shadow-xl",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                "data-orchids-id": "src\\components\\MetricsTab.tsx:74:6",
                "data-orchids-name": "p",
                className: "text-white/50 mb-1",
                children: [
                    "Époque ",
                    label
                ]
            }, void 0, true, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            payload.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    "data-orchids-id": "src\\components\\MetricsTab.tsx:76:8@payload",
                    "data-orchids-name": "p",
                    style: {
                        color: p.color
                    },
                    children: [
                        p.name,
                        ": ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            "data-orchids-id": "src\\components\\MetricsTab.tsx:77:20@payload",
                            "data-orchids-name": "span",
                            className: "font-bold",
                            children: [
                                (p.value * 100).toFixed(1),
                                "%"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                            lineNumber: 77,
                            columnNumber: 21
                        }, this)
                    ]
                }, p.name, true, {
                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                    lineNumber: 76,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
        lineNumber: 73,
        columnNumber: 5
    }, this);
}
_c1 = ChartTooltip;
function LossTooltip(param) {
    let { active, payload, label } = param;
    if (!active || !(payload === null || payload === void 0 ? void 0 : payload.length)) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src\\components\\MetricsTab.tsx:89:4",
        "data-orchids-name": "div",
        className: "bg-[#0a1a0b]/95 border border-white/10 rounded-xl px-3 py-2 text-xs shadow-xl",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                "data-orchids-id": "src\\components\\MetricsTab.tsx:90:6",
                "data-orchids-name": "p",
                className: "text-white/50 mb-1",
                children: [
                    "Époque ",
                    label
                ]
            }, void 0, true, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            payload.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    "data-orchids-id": "src\\components\\MetricsTab.tsx:92:8@payload",
                    "data-orchids-name": "p",
                    style: {
                        color: p.color
                    },
                    children: [
                        p.name,
                        ": ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            "data-orchids-id": "src\\components\\MetricsTab.tsx:93:20@payload",
                            "data-orchids-name": "span",
                            className: "font-bold",
                            children: p.value.toFixed(4)
                        }, void 0, false, {
                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                            lineNumber: 93,
                            columnNumber: 21
                        }, this)
                    ]
                }, p.name, true, {
                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                    lineNumber: 92,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
        lineNumber: 89,
        columnNumber: 5
    }, this);
}
_c2 = LossTooltip;
// ── Résumé de recherche ────────────────────────────────────────────────────────
function AbstractSection() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src\\components\\MetricsTab.tsx:103:4",
        "data-orchids-name": "div",
        className: "bg-gradient-to-br from-[#0a1a0b] to-[#0d1f10] border border-green-900/50 rounded-2xl p-6",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "data-orchids-id": "src\\components\\MetricsTab.tsx:104:6",
            "data-orchids-name": "div",
            className: "flex items-start gap-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-orchids-id": "src\\components\\MetricsTab.tsx:105:8",
                    "data-orchids-name": "div",
                    className: "w-10 h-10 bg-green-800/60 rounded-xl flex items-center justify-center flex-shrink-0",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:106:10",
                        "data-orchids-name": "BookOpen",
                        className: "w-5 h-5 text-green-300"
                    }, void 0, false, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 106,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                    lineNumber: 105,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-orchids-id": "src\\components\\MetricsTab.tsx:108:8",
                    "data-orchids-name": "div",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            "data-orchids-id": "src\\components\\MetricsTab.tsx:109:10",
                            "data-orchids-name": "p",
                            className: "text-xs font-bold text-green-400 uppercase tracking-widest mb-1",
                            children: "Résumé — Mémoire de Master"
                        }, void 0, false, {
                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                            lineNumber: 109,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            "data-orchids-id": "src\\components\\MetricsTab.tsx:110:10",
                            "data-orchids-name": "h2",
                            className: "text-xl font-bold text-white mb-3 leading-tight",
                            children: "AvenAI : Système de détection automatique des maladies fongiques de l'avoine par apprentissage profond"
                        }, void 0, false, {
                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                            lineNumber: 110,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            "data-orchids-id": "src\\components\\MetricsTab.tsx:113:10",
                            "data-orchids-name": "p",
                            className: "text-sm text-white/70 leading-relaxed mb-3",
                            children: [
                                "Ce travail présente le développement d'un système de diagnostic phytosanitaire basé sur l'intelligence artificielle pour la détection des maladies fongiques de l'avoine (",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                    "data-orchids-id": "src\\components\\MetricsTab.tsx:116:13",
                                    "data-orchids-name": "em",
                                    children: "Avena sativa"
                                }, void 0, false, {
                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                    lineNumber: 116,
                                    columnNumber: 14
                                }, this),
                                "). Le modèle EfficientNet-B3, pré-entraîné sur ImageNet puis fine-tuné par transfer learning sur 3 731 images issues du dataset PlantVillage, permet de classifier 7 pathologies : Rouille Couronnée, Rouille des Tiges, Oïdium, Fusariose des Épis, Septoriose Foliaire, Ergot et état sain."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                            lineNumber: 113,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            "data-orchids-id": "src\\components\\MetricsTab.tsx:121:10",
                            "data-orchids-name": "p",
                            className: "text-sm text-white/70 leading-relaxed mb-3",
                            children: "Une stratégie d'ensemble innovante combine EfficientNet-B3 (60%) avec le modèle multimodal CLIP ViT-Large/14 (OpenAI, 40%) pour les prédictions à faible confiance (<70%), améliorant la robustesse du diagnostic sur des images de terrain non vues durant l'entraînement."
                        }, void 0, false, {
                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                            lineNumber: 121,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-orchids-id": "src\\components\\MetricsTab.tsx:126:10",
                            "data-orchids-name": "div",
                            className: "flex flex-wrap gap-3 mt-4",
                            children: [
                                {
                                    k: "Mots-clés",
                                    v: "Deep Learning, Transfer Learning, EfficientNet-B3, CLIP, Vision par Ordinateur, Phytopathologie, Avoine"
                                }
                            ].map((param)=>{
                                let { k, v } = param;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    "data-orchids-id": "src\\components\\MetricsTab.tsx:130:14",
                                    "data-orchids-name": "div",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:131:16",
                                            "data-orchids-name": "span",
                                            className: "text-xs font-bold text-green-400",
                                            children: [
                                                k,
                                                " : "
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 131,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:132:16",
                                            "data-orchids-name": "span",
                                            className: "text-xs text-white/60 italic",
                                            children: v
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 132,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, k, true, {
                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                    lineNumber: 130,
                                    columnNumber: 15
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                            lineNumber: 126,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                    lineNumber: 108,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
            lineNumber: 104,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
        lineNumber: 103,
        columnNumber: 5
    }, this);
}
_c3 = AbstractSection;
// ── Images générées par le script d'entraînement ───────────────────────────────
function TrainingImages() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src\\components\\MetricsTab.tsx:145:4",
        "data-orchids-name": "div",
        className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src\\components\\MetricsTab.tsx:146:6",
                "data-orchids-name": "div",
                className: "bg-white/5 border border-white/10 rounded-2xl p-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:147:8",
                        "data-orchids-name": "h3",
                        className: "font-bold text-white mb-3 flex items-center gap-2 text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:148:10",
                                "data-orchids-name": "TrendingUp",
                                className: "w-4 h-4 text-green-400"
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 148,
                                columnNumber: 11
                            }, this),
                            "Courbes d'entraînement — générées par PyTorch"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 147,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:152:8",
                        "data-orchids-name": "img",
                        src: "/api/model-images/training_curves.png",
                        alt: "Courbes d'entraînement EfficientNet-B3",
                        className: "w-full rounded-xl border border-white/10 bg-black/20",
                        loading: "lazy"
                    }, void 0, false, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 152,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:158:8",
                        "data-orchids-name": "p",
                        className: "text-xs text-white/30 mt-2 text-center",
                        children: "Accuracy & Loss — 30 époques · EfficientNet-B3 · AdamW + CosineAnnealingLR"
                    }, void 0, false, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 158,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                lineNumber: 146,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src\\components\\MetricsTab.tsx:162:6",
                "data-orchids-name": "div",
                className: "bg-white/5 border border-white/10 rounded-2xl p-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:163:8",
                        "data-orchids-name": "h3",
                        className: "font-bold text-white mb-3 flex items-center gap-2 text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:164:10",
                                "data-orchids-name": "Layers",
                                className: "w-4 h-4 text-purple-400"
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 164,
                                columnNumber: 11
                            }, this),
                            "Matrice de confusion — validation (7 classes)"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 163,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:168:8",
                        "data-orchids-name": "img",
                        src: "/api/model-images/confusion_matrix.png",
                        alt: "Matrice de confusion AvenAI",
                        className: "w-full rounded-xl border border-white/10 bg-black/20",
                        loading: "lazy"
                    }, void 0, false, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 168,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:174:8",
                        "data-orchids-name": "p",
                        className: "text-xs text-white/30 mt-2 text-center",
                        children: "Matrice de confusion sur le jeu de validation — Meilleure val. acc. : 86.67%"
                    }, void 0, false, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 174,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                lineNumber: 162,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
        lineNumber: 145,
        columnNumber: 5
    }, this);
}
_c4 = TrainingImages;
function MetricsTab() {
    _s();
    const [data, setData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MetricsTab.useEffect": ()=>{
            fetch("/api/metrics").then({
                "MetricsTab.useEffect": (r)=>r.json()
            }["MetricsTab.useEffect"]).then({
                "MetricsTab.useEffect": (d)=>{
                    setData(d);
                    setLoading(false);
                }
            }["MetricsTab.useEffect"]).catch({
                "MetricsTab.useEffect": ()=>setLoading(false)
            }["MetricsTab.useEffect"]);
        }
    }["MetricsTab.useEffect"], []);
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "data-orchids-id": "src\\components\\MetricsTab.tsx:196:6",
            "data-orchids-name": "div",
            className: "flex items-center justify-center py-24",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                "data-orchids-id": "src\\components\\MetricsTab.tsx:197:8",
                "data-orchids-name": "Loader2",
                className: "w-8 h-8 text-green-400 animate-spin"
            }, void 0, false, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                lineNumber: 197,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
            lineNumber: 196,
            columnNumber: 7
        }, this);
    }
    if (!data) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            "data-orchids-id": "src\\components\\MetricsTab.tsx:204:6",
            "data-orchids-name": "p",
            className: "text-white/50 text-center py-12",
            children: "Impossible de charger les métriques."
        }, void 0, false, {
            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
            lineNumber: 204,
            columnNumber: 7
        }, this);
    }
    const { training, datasetStats, modelInfo } = data;
    // Préparer les données pour recharts
    const epochCount = training ? training.epochs_trained : 30;
    const accData = Array.from({
        length: epochCount
    }, (_, i)=>{
        var _training_history_train_acc_i, _training_history_val_acc_i;
        return {
            epoch: i + 1,
            "Précision entraînement": (_training_history_train_acc_i = training === null || training === void 0 ? void 0 : training.history.train_acc[i]) !== null && _training_history_train_acc_i !== void 0 ? _training_history_train_acc_i : 0,
            "Précision validation": (_training_history_val_acc_i = training === null || training === void 0 ? void 0 : training.history.val_acc[i]) !== null && _training_history_val_acc_i !== void 0 ? _training_history_val_acc_i : 0
        };
    });
    const lossData = Array.from({
        length: epochCount
    }, (_, i)=>{
        var _training_history_train_loss_i, _training_history_val_loss_i;
        return {
            epoch: i + 1,
            "Loss entraînement": (_training_history_train_loss_i = training === null || training === void 0 ? void 0 : training.history.train_loss[i]) !== null && _training_history_train_loss_i !== void 0 ? _training_history_train_loss_i : 0,
            "Loss validation": (_training_history_val_loss_i = training === null || training === void 0 ? void 0 : training.history.val_loss[i]) !== null && _training_history_val_loss_i !== void 0 ? _training_history_val_loss_i : 0
        };
    });
    const totalTrain = datasetStats.reduce((s, d)=>s + d.train, 0);
    const totalVal = datasetStats.reduce((s, d)=>s + d.val, 0);
    const total = totalTrain + totalVal;
    const bestAcc = (modelInfo.bestValAcc * 100).toFixed(2);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src\\components\\MetricsTab.tsx:230:4",
        "data-orchids-name": "div",
        className: "space-y-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AbstractSection, {
                "data-orchids-id": "src\\components\\MetricsTab.tsx:233:6",
                "data-orchids-name": "AbstractSection"
            }, void 0, false, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                lineNumber: 233,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src\\components\\MetricsTab.tsx:236:6",
                "data-orchids-name": "div",
                className: "grid grid-cols-2 md:grid-cols-4 gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(KPICard, {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:237:8",
                        "data-orchids-name": "KPICard",
                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"],
                        label: "Précision validation",
                        value: "".concat(bestAcc, "%"),
                        sub: "Meilleure époque",
                        color: "bg-green-700"
                    }, void 0, false, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 237,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(KPICard, {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:239:8",
                        "data-orchids-name": "KPICard",
                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"],
                        label: "Modèle",
                        value: "EfficientNet-B3",
                        sub: "".concat(modelInfo.parameters, " paramètres"),
                        color: "bg-purple-700"
                    }, void 0, false, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 239,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(KPICard, {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:241:8",
                        "data-orchids-name": "KPICard",
                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"],
                        label: "Images",
                        value: total.toLocaleString(),
                        sub: "Train ".concat(totalTrain, " · Val ").concat(totalVal),
                        color: "bg-blue-700"
                    }, void 0, false, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 241,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(KPICard, {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:243:8",
                        "data-orchids-name": "KPICard",
                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flask$2d$conical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FlaskConical$3e$__["FlaskConical"],
                        label: "Époques",
                        value: "".concat(modelInfo.epochs),
                        sub: "Optimiseur ".concat(modelInfo.optimizer),
                        color: "bg-amber-700"
                    }, void 0, false, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 243,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                lineNumber: 236,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src\\components\\MetricsTab.tsx:248:6",
                "data-orchids-name": "div",
                className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:251:8",
                        "data-orchids-name": "div",
                        className: "bg-white/5 border border-white/10 rounded-2xl p-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:252:10",
                                "data-orchids-name": "h3",
                                className: "font-bold text-white mb-4 flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:253:12",
                                        "data-orchids-name": "TrendingUp",
                                        className: "w-4 h-4 text-green-400"
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                        lineNumber: 253,
                                        columnNumber: 13
                                    }, this),
                                    "Courbes de précision"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 252,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:256:10",
                                "data-orchids-name": "ResponsiveContainer",
                                width: "100%",
                                height: 230,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$LineChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineChart"], {
                                    "data-orchids-id": "src\\components\\MetricsTab.tsx:257:12@accData",
                                    "data-orchids-name": "LineChart",
                                    data: accData,
                                    margin: {
                                        top: 4,
                                        right: 8,
                                        bottom: 4,
                                        left: -20
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:258:14",
                                            "data-orchids-name": "CartesianGrid",
                                            strokeDasharray: "3 3",
                                            stroke: "#ffffff10"
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 258,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["XAxis"], {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:259:14",
                                            "data-orchids-name": "XAxis",
                                            dataKey: "epoch",
                                            tick: {
                                                fontSize: 10,
                                                fill: "#ffffff50"
                                            },
                                            label: {
                                                value: "Époque",
                                                position: "insideBottom",
                                                offset: -2,
                                                fontSize: 10,
                                                fill: "#ffffff40"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 259,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["YAxis"], {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:261:14",
                                            "data-orchids-name": "YAxis",
                                            tickFormatter: (v)=>"".concat((v * 100).toFixed(0), "%"),
                                            tick: {
                                                fontSize: 10,
                                                fill: "#ffffff50"
                                            },
                                            domain: [
                                                0.3,
                                                1
                                            ]
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 261,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tooltip"], {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:263:14",
                                            "data-orchids-name": "Tooltip",
                                            content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChartTooltip, {
                                                "data-orchids-id": "src\\components\\MetricsTab.tsx:263:32",
                                                "data-orchids-name": "ChartTooltip"
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                lineNumber: 263,
                                                columnNumber: 116
                                            }, void 0)
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 263,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Legend$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Legend"], {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:264:14",
                                            "data-orchids-name": "Legend",
                                            wrapperStyle: {
                                                fontSize: 11,
                                                color: "#ffffff80"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 264,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"], {
                                            type: "monotone",
                                            dataKey: "Précision entraînement",
                                            stroke: "#4ade80",
                                            strokeWidth: 2,
                                            dot: false
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 265,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"], {
                                            type: "monotone",
                                            dataKey: "Précision validation",
                                            stroke: "#60a5fa",
                                            strokeWidth: 2,
                                            dot: false,
                                            strokeDasharray: "5 3"
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 267,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                    lineNumber: 257,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 256,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:272:10",
                                "data-orchids-name": "p",
                                className: "text-xs text-white/30 mt-2 text-center",
                                children: [
                                    "Meilleure val. acc. : ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:273:34",
                                        "data-orchids-name": "span",
                                        className: "text-green-400 font-bold",
                                        children: [
                                            bestAcc,
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                        lineNumber: 273,
                                        columnNumber: 35
                                    }, this),
                                    " (époque ",
                                    training ? training.history.val_acc.indexOf(Math.max(...training.history.val_acc)) + 1 : "22",
                                    ")"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 272,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 251,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:282:8",
                        "data-orchids-name": "div",
                        className: "bg-white/5 border border-white/10 rounded-2xl p-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:283:10",
                                "data-orchids-name": "h3",
                                className: "font-bold text-white mb-4 flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:284:12",
                                        "data-orchids-name": "TrendingUp",
                                        className: "w-4 h-4 text-orange-400"
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                        lineNumber: 284,
                                        columnNumber: 13
                                    }, this),
                                    "Courbes de perte"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 283,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:287:10",
                                "data-orchids-name": "ResponsiveContainer",
                                width: "100%",
                                height: 230,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$LineChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineChart"], {
                                    "data-orchids-id": "src\\components\\MetricsTab.tsx:288:12@lossData",
                                    "data-orchids-name": "LineChart",
                                    data: lossData,
                                    margin: {
                                        top: 4,
                                        right: 8,
                                        bottom: 4,
                                        left: -20
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:289:14",
                                            "data-orchids-name": "CartesianGrid",
                                            strokeDasharray: "3 3",
                                            stroke: "#ffffff10"
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 289,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["XAxis"], {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:290:14",
                                            "data-orchids-name": "XAxis",
                                            dataKey: "epoch",
                                            tick: {
                                                fontSize: 10,
                                                fill: "#ffffff50"
                                            },
                                            label: {
                                                value: "Époque",
                                                position: "insideBottom",
                                                offset: -2,
                                                fontSize: 10,
                                                fill: "#ffffff40"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 290,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["YAxis"], {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:292:14",
                                            "data-orchids-name": "YAxis",
                                            tick: {
                                                fontSize: 10,
                                                fill: "#ffffff50"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 292,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tooltip"], {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:293:14",
                                            "data-orchids-name": "Tooltip",
                                            content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LossTooltip, {
                                                "data-orchids-id": "src\\components\\MetricsTab.tsx:293:32",
                                                "data-orchids-name": "LossTooltip"
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                lineNumber: 293,
                                                columnNumber: 116
                                            }, void 0)
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 293,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Legend$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Legend"], {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:294:14",
                                            "data-orchids-name": "Legend",
                                            wrapperStyle: {
                                                fontSize: 11,
                                                color: "#ffffff80"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 294,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"], {
                                            type: "monotone",
                                            dataKey: "Loss entraînement",
                                            stroke: "#fb923c",
                                            strokeWidth: 2,
                                            dot: false
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 295,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"], {
                                            type: "monotone",
                                            dataKey: "Loss validation",
                                            stroke: "#c084fc",
                                            strokeWidth: 2,
                                            dot: false,
                                            strokeDasharray: "5 3"
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 297,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                    lineNumber: 288,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 287,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:302:10",
                                "data-orchids-name": "p",
                                className: "text-xs text-white/30 mt-2 text-center",
                                children: [
                                    "Entropie croisée catégorielle · Réduction convergente sur ",
                                    modelInfo.epochs,
                                    " époques"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 302,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 282,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                lineNumber: 248,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TrainingImages, {
                "data-orchids-id": "src\\components\\MetricsTab.tsx:309:6",
                "data-orchids-name": "TrainingImages"
            }, void 0, false, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                lineNumber: 309,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src\\components\\MetricsTab.tsx:312:6",
                "data-orchids-name": "div",
                className: "bg-white/5 border border-white/10 rounded-2xl p-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:313:8",
                        "data-orchids-name": "h3",
                        className: "font-bold text-white mb-4 flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"], {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:314:10",
                                "data-orchids-name": "Database",
                                className: "w-4 h-4 text-blue-400"
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 314,
                                columnNumber: 11
                            }, this),
                            "Distribution du dataset — ",
                            total.toLocaleString(),
                            " images · 7 classes"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 313,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:317:8",
                        "data-orchids-name": "div",
                        className: "grid grid-cols-1 lg:grid-cols-2 gap-6 items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:318:10",
                                "data-orchids-name": "ResponsiveContainer",
                                width: "100%",
                                height: 220,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BarChart"], {
                                    "data-orchids-id": "src\\components\\MetricsTab.tsx:319:12",
                                    "data-orchids-name": "BarChart",
                                    data: datasetStats,
                                    margin: {
                                        top: 4,
                                        right: 8,
                                        bottom: 30,
                                        left: -20
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:320:14",
                                            "data-orchids-name": "CartesianGrid",
                                            strokeDasharray: "3 3",
                                            stroke: "#ffffff10"
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 320,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["XAxis"], {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:321:14",
                                            "data-orchids-name": "XAxis",
                                            dataKey: "label",
                                            tick: {
                                                fontSize: 9,
                                                fill: "#ffffff60"
                                            },
                                            angle: -35,
                                            textAnchor: "end",
                                            interval: 0
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 321,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["YAxis"], {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:322:14",
                                            "data-orchids-name": "YAxis",
                                            tick: {
                                                fontSize: 10,
                                                fill: "#ffffff50"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 322,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tooltip"], {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:323:14",
                                            "data-orchids-name": "Tooltip",
                                            contentStyle: {
                                                background: "#0a1a0b",
                                                border: "1px solid #ffffff20",
                                                borderRadius: 12,
                                                fontSize: 11
                                            },
                                            itemStyle: {
                                                color: "#fff"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 323,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Legend$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Legend"], {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:327:14",
                                            "data-orchids-name": "Legend",
                                            wrapperStyle: {
                                                fontSize: 11,
                                                color: "#ffffff80"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 327,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Bar"], {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:328:14",
                                            "data-orchids-name": "Bar",
                                            dataKey: "train",
                                            name: "Entraînement",
                                            stackId: "a",
                                            radius: [
                                                0,
                                                0,
                                                0,
                                                0
                                            ],
                                            children: datasetStats.map((d)=>{
                                                var _CLASS_COLORS_d_class_id;
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Cell"], {
                                                    "data-orchids-id": "src\\components\\MetricsTab.tsx:330:18@datasetStats",
                                                    "data-orchids-name": "Cell",
                                                    fill: (_CLASS_COLORS_d_class_id = CLASS_COLORS[d.class_id]) !== null && _CLASS_COLORS_d_class_id !== void 0 ? _CLASS_COLORS_d_class_id : "#888",
                                                    fillOpacity: 0.85
                                                }, d.class_id, false, {
                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                    lineNumber: 330,
                                                    columnNumber: 19
                                                }, this);
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 328,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Bar"], {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:333:14",
                                            "data-orchids-name": "Bar",
                                            dataKey: "val",
                                            name: "Validation",
                                            stackId: "a",
                                            fill: "#ffffff20",
                                            radius: [
                                                4,
                                                4,
                                                0,
                                                0
                                            ]
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 333,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                    lineNumber: 319,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 318,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:337:10",
                                "data-orchids-name": "div",
                                className: "space-y-2",
                                children: [
                                    datasetStats.map((d)=>{
                                        const pct = Math.round((d.train + d.val) / total * 100);
                                        var _CLASS_COLORS_d_class_id, _CLASS_COLORS_d_class_id1;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:341:16@datasetStats",
                                            "data-orchids-name": "div",
                                            className: "flex items-center gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    "data-orchids-id": "src\\components\\MetricsTab.tsx:342:18@datasetStats",
                                                    "data-orchids-name": "span",
                                                    className: "w-3 h-3 rounded-sm flex-shrink-0",
                                                    style: {
                                                        background: (_CLASS_COLORS_d_class_id = CLASS_COLORS[d.class_id]) !== null && _CLASS_COLORS_d_class_id !== void 0 ? _CLASS_COLORS_d_class_id : "#888"
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                    lineNumber: 342,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    "data-orchids-id": "src\\components\\MetricsTab.tsx:346:18@datasetStats",
                                                    "data-orchids-name": "span",
                                                    className: "text-xs text-white/70 flex-1",
                                                    children: d.label
                                                }, void 0, false, {
                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                    lineNumber: 346,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    "data-orchids-id": "src\\components\\MetricsTab.tsx:347:18@datasetStats",
                                                    "data-orchids-name": "span",
                                                    className: "text-xs text-white/40 tabular-nums",
                                                    children: d.train + d.val
                                                }, void 0, false, {
                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                    lineNumber: 347,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    "data-orchids-id": "src\\components\\MetricsTab.tsx:348:18@datasetStats",
                                                    "data-orchids-name": "div",
                                                    className: "w-20 bg-white/10 rounded-full h-1.5",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:349:20@datasetStats",
                                                        "data-orchids-name": "div",
                                                        className: "h-1.5 rounded-full",
                                                        style: {
                                                            width: "".concat(pct, "%"),
                                                            background: (_CLASS_COLORS_d_class_id1 = CLASS_COLORS[d.class_id]) !== null && _CLASS_COLORS_d_class_id1 !== void 0 ? _CLASS_COLORS_d_class_id1 : "#888"
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                        lineNumber: 349,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                    lineNumber: 348,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    "data-orchids-id": "src\\components\\MetricsTab.tsx:354:18@datasetStats",
                                                    "data-orchids-name": "span",
                                                    className: "text-xs text-white/40 tabular-nums w-8",
                                                    children: [
                                                        pct,
                                                        "%"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                    lineNumber: 354,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, d.class_id, true, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 341,
                                            columnNumber: 17
                                        }, this);
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:358:12",
                                        "data-orchids-name": "p",
                                        className: "text-xs text-white/30 pt-2 border-t border-white/10",
                                        children: "Split entraînement/validation · Source : PlantVillage (HuggingFace)"
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                        lineNumber: 358,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 337,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 317,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                lineNumber: 312,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src\\components\\MetricsTab.tsx:366:6",
                "data-orchids-name": "div",
                className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:368:8",
                        "data-orchids-name": "div",
                        className: "bg-white/5 border border-white/10 rounded-2xl p-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:369:10",
                                "data-orchids-name": "h3",
                                className: "font-bold text-white mb-4 flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:370:12",
                                        "data-orchids-name": "Layers",
                                        className: "w-4 h-4 text-purple-400"
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                        lineNumber: 370,
                                        columnNumber: 13
                                    }, this),
                                    "Architecture — EfficientNet-B3"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 369,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:373:10",
                                "data-orchids-name": "div",
                                className: "space-y-3",
                                children: [
                                    {
                                        step: "1",
                                        title: "Entrée",
                                        desc: "Image RGB 224×224px — normalisation ImageNet (μ=[0.485,0.456,0.406], σ=[0.229,0.224,0.225])"
                                    },
                                    {
                                        step: "2",
                                        title: "Backbone MBConv",
                                        desc: "EfficientNet-B3 pré-entraîné ImageNet — extraction de features visuelles profondes (12M params)"
                                    },
                                    {
                                        step: "3",
                                        title: "Global Average Pooling",
                                        desc: "Réduction spatiale → vecteur de 1536 features"
                                    },
                                    {
                                        step: "4",
                                        title: "Tête de classification",
                                        desc: "Dropout(0.3) → Linear(1536→7) → Softmax — 7 classes pathologiques"
                                    },
                                    {
                                        step: "5",
                                        title: "Sortie",
                                        desc: "Vecteur de probabilités [crown_rust, ergot, fusarium, healthy, mildew, septoria, stem_rust]"
                                    }
                                ].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:381:14",
                                        "data-orchids-name": "div",
                                        className: "flex items-start gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\components\\MetricsTab.tsx:382:16",
                                                "data-orchids-name": "div",
                                                className: "w-7 h-7 bg-purple-900/60 border border-purple-700/40 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold text-purple-300",
                                                children: s.step
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                lineNumber: 382,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\components\\MetricsTab.tsx:385:16",
                                                "data-orchids-name": "div",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:386:18",
                                                        "data-orchids-name": "p",
                                                        className: "text-sm font-semibold text-white",
                                                        children: s.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                        lineNumber: 386,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:387:18",
                                                        "data-orchids-name": "p",
                                                        className: "text-xs text-white/50 mt-0.5 leading-relaxed",
                                                        children: s.desc
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                        lineNumber: 387,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                lineNumber: 385,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, s.step, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                        lineNumber: 381,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 373,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 368,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:394:8",
                        "data-orchids-name": "div",
                        className: "bg-white/5 border border-white/10 rounded-2xl p-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:395:10",
                                "data-orchids-name": "h3",
                                className: "font-bold text-white mb-4 flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__["Cpu"], {
                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:396:12",
                                        "data-orchids-name": "Cpu",
                                        className: "w-4 h-4 text-cyan-400"
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                        lineNumber: 396,
                                        columnNumber: 13
                                    }, this),
                                    "Paramètres d'entraînement"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 395,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:399:10",
                                "data-orchids-name": "div",
                                className: "space-y-2.5",
                                children: [
                                    [
                                        "Optimiseur",
                                        modelInfo.optimizer,
                                        "#60a5fa"
                                    ],
                                    [
                                        "Scheduler LR",
                                        modelInfo.scheduler,
                                        "#60a5fa"
                                    ],
                                    [
                                        "Transfer learning",
                                        modelInfo.transferLearning,
                                        "#4ade80"
                                    ],
                                    [
                                        "Framework",
                                        modelInfo.framework,
                                        "#4ade80"
                                    ],
                                    [
                                        "Taille d'entrée",
                                        "".concat(modelInfo.inputSize, "×").concat(modelInfo.inputSize, "px"),
                                        "#c084fc"
                                    ],
                                    [
                                        "Fonction de perte",
                                        "CrossEntropyLoss",
                                        "#c084fc"
                                    ],
                                    [
                                        "Époques",
                                        String(modelInfo.epochs),
                                        "#fb923c"
                                    ],
                                    [
                                        "Meilleure val. acc.",
                                        "".concat(bestAcc, "%"),
                                        "#fb923c"
                                    ]
                                ].map((param)=>{
                                    let [k, v, c] = param;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:410:14",
                                        "data-orchids-name": "div",
                                        className: "flex items-center justify-between gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "data-orchids-id": "src\\components\\MetricsTab.tsx:411:16",
                                                "data-orchids-name": "span",
                                                className: "text-xs text-white/50",
                                                children: k
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                lineNumber: 411,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "data-orchids-id": "src\\components\\MetricsTab.tsx:412:16",
                                                "data-orchids-name": "span",
                                                className: "text-xs font-semibold",
                                                style: {
                                                    color: c
                                                },
                                                children: v
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                lineNumber: 412,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, k, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                        lineNumber: 410,
                                        columnNumber: 15
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 399,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:416:10",
                                "data-orchids-name": "div",
                                className: "mt-4 pt-4 border-t border-white/10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:417:12",
                                        "data-orchids-name": "p",
                                        className: "text-xs text-white/40 mb-2",
                                        children: "Augmentation de données"
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                        lineNumber: 417,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:418:12",
                                        "data-orchids-name": "div",
                                        className: "flex flex-wrap gap-1.5",
                                        children: modelInfo.augmentation.map((a)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "data-orchids-id": "src\\components\\MetricsTab.tsx:420:16",
                                                "data-orchids-name": "span",
                                                className: "text-xs bg-white/5 border border-white/10 text-white/60 px-2 py-0.5 rounded-full",
                                                children: a
                                            }, a, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                lineNumber: 420,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                        lineNumber: 418,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 416,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 394,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                lineNumber: 366,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src\\components\\MetricsTab.tsx:430:6",
                "data-orchids-name": "div",
                className: "bg-gradient-to-r from-purple-950/40 to-blue-950/40 border border-purple-700/30 rounded-2xl p-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:431:8",
                        "data-orchids-name": "h3",
                        className: "font-bold text-white mb-3 flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:432:10",
                                "data-orchids-name": "Brain",
                                className: "w-4 h-4 text-purple-400"
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 432,
                                columnNumber: 11
                            }, this),
                            "Système d'ensemble — EfficientNet-B3 + CLIP ViT-Large"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 431,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:435:8",
                        "data-orchids-name": "p",
                        className: "text-sm text-white/70 mb-4",
                        children: [
                            "Pour maximiser la robustesse, AvenAI utilise un système à deux niveaux : lorsque la confiance du modèle EfficientNet-B3 est inférieure à ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:437:50",
                                "data-orchids-name": "span",
                                className: "text-white font-medium",
                                children: "70%"
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 437,
                                columnNumber: 51
                            }, this),
                            ", un modèle complémentaire CLIP ViT-Large (OpenAI / HuggingFace) est appelé et les scores sont fusionnés par ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:439:29",
                                "data-orchids-name": "span",
                                className: "text-white font-medium",
                                children: "moyenne pondérée (60% / 40%)"
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 439,
                                columnNumber: 30
                            }, this),
                            "."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 435,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:441:8",
                        "data-orchids-name": "div",
                        className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
                        children: [
                            {
                                label: "Conf. ≥ 70%",
                                desc: "EfficientNet-B3 seul",
                                badge: "Rapide · Précis",
                                bg: "bg-green-900/40 border-green-700/30",
                                col: "text-green-300"
                            },
                            {
                                label: "Conf. < 70%",
                                desc: "Ensemble EfficientNet + CLIP",
                                badge: "Double validation",
                                bg: "bg-purple-900/40 border-purple-700/30",
                                col: "text-purple-300"
                            },
                            {
                                label: "Python indisponible",
                                desc: "CLIP ViT-Large seul",
                                badge: "Zero-shot fallback",
                                bg: "bg-blue-900/40 border-blue-700/30",
                                col: "text-blue-300"
                            }
                        ].map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:465:12",
                                "data-orchids-name": "div",
                                className: "rounded-xl border p-3 ".concat(c.bg),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:466:14",
                                        "data-orchids-name": "p",
                                        className: "font-semibold text-sm ".concat(c.col),
                                        children: c.label
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                        lineNumber: 466,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:467:14",
                                        "data-orchids-name": "p",
                                        className: "text-xs text-white/60 mt-0.5",
                                        children: c.desc
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                        lineNumber: 467,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:468:14",
                                        "data-orchids-name": "span",
                                        className: "mt-2 inline-block text-xs px-2 py-0.5 rounded-full border ".concat(c.bg, " ").concat(c.col),
                                        children: c.badge
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                        lineNumber: 468,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, c.label, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 465,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 441,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                lineNumber: 430,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src\\components\\MetricsTab.tsx:477:6",
                "data-orchids-name": "div",
                className: "bg-white/5 border border-white/10 rounded-2xl p-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:478:8",
                        "data-orchids-name": "h3",
                        className: "font-bold text-white mb-4 flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:479:10",
                                "data-orchids-name": "BookOpen",
                                className: "w-4 h-4 text-amber-400"
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 479,
                                columnNumber: 11
                            }, this),
                            "Références scientifiques & datasets"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 478,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:482:8",
                        "data-orchids-name": "div",
                        className: "space-y-3",
                        children: [
                            {
                                ref: "[1]",
                                title: "PlantVillage Disease Dataset",
                                detail: "Hughes D.P., Salathé M. (2015). An open access repository of images on plant health. arXiv:1511.08060. 87 000+ images, 38 classes.",
                                url: "https://arxiv.org/abs/1511.08060"
                            },
                            {
                                ref: "[2]",
                                title: "EfficientNet: Rethinking Model Scaling for CNNs",
                                detail: "Tan M., Le Q.V. (2019). ICML 2019. Architecture EfficientNet-B3 utilisée pour la classification.",
                                url: "https://arxiv.org/abs/1905.11946"
                            },
                            {
                                ref: "[3]",
                                title: "Oat Crown Rust Phenotyping Dataset — CIMMYT",
                                detail: "Zenodo DOI: 10.5281/zenodo.7991462 (2023). 600 images annotées par phytopathologistes CIMMYT. Licence CC BY 4.0.",
                                url: "https://doi.org/10.5281/zenodo.7991462"
                            },
                            {
                                ref: "[4]",
                                title: "Learning Transferable Visual Models from Natural Language Supervision (CLIP)",
                                detail: "Radford A. et al. (2021). OpenAI. Modèle CLIP ViT-Large/14 utilisé pour la classification zero-shot et l'ensemble.",
                                url: "https://arxiv.org/abs/2103.00020"
                            },
                            {
                                ref: "[5]",
                                title: "timm: PyTorch Image Models",
                                detail: "Wightman R. (2019). GitHub: rwightman/pytorch-image-models. Bibliothèque utilisée pour le chargement EfficientNet-B3.",
                                url: "https://github.com/huggingface/pytorch-image-models"
                            },
                            {
                                ref: "[6]",
                                title: "Agrios G.N. — Plant Pathology (5th ed.)",
                                detail: "Academic Press, 2005. Base scientifique pour les métadonnées des 7 pathologies fongiques de l'avoine.",
                                url: null
                            }
                        ].map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:521:12",
                                "data-orchids-name": "div",
                                className: "flex items-start gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:522:14",
                                        "data-orchids-name": "span",
                                        className: "text-xs font-bold text-amber-400 w-8 flex-shrink-0 mt-0.5",
                                        children: r.ref
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                        lineNumber: 522,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:523:14",
                                        "data-orchids-name": "div",
                                        className: "flex-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\components\\MetricsTab.tsx:524:16",
                                                "data-orchids-name": "div",
                                                className: "flex items-start gap-2 flex-wrap",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:525:18",
                                                        "data-orchids-name": "p",
                                                        className: "text-sm font-semibold text-white",
                                                        children: r.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                        lineNumber: 525,
                                                        columnNumber: 19
                                                    }, this),
                                                    r.url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:527:20",
                                                        "data-orchids-name": "a",
                                                        href: r.url,
                                                        target: "_blank",
                                                        rel: "noopener noreferrer",
                                                        className: "text-blue-400 hover:text-blue-300 transition-colors",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:529:22",
                                                            "data-orchids-name": "ExternalLink",
                                                            className: "w-3.5 h-3.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                            lineNumber: 529,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                        lineNumber: 527,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                lineNumber: 524,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                "data-orchids-id": "src\\components\\MetricsTab.tsx:533:16",
                                                "data-orchids-name": "p",
                                                className: "text-xs text-white/50 mt-0.5 leading-relaxed",
                                                children: r.detail
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                lineNumber: 533,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                        lineNumber: 523,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, r.ref, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 521,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 482,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                lineNumber: 477,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src\\components\\MetricsTab.tsx:541:6",
                "data-orchids-name": "div",
                className: "bg-white/5 border border-white/10 rounded-2xl p-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:542:8",
                        "data-orchids-name": "h3",
                        className: "font-bold text-white mb-4 flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__["Cpu"], {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:543:10",
                                "data-orchids-name": "Cpu",
                                className: "w-4 h-4 text-green-400"
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 543,
                                columnNumber: 11
                            }, this),
                            "Stack technique"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 542,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src\\components\\MetricsTab.tsx:546:8",
                        "data-orchids-name": "div",
                        className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
                        children: [
                            {
                                cat: "Frontend",
                                items: [
                                    "Next.js 15",
                                    "React 19",
                                    "TailwindCSS v4",
                                    "Recharts"
                                ]
                            },
                            {
                                cat: "Backend IA",
                                items: [
                                    "Python 3.10",
                                    "PyTorch",
                                    "timm",
                                    "FastAPI/uvicorn"
                                ]
                            },
                            {
                                cat: "Modèles",
                                items: [
                                    "EfficientNet-B3",
                                    "CLIP ViT-L/14",
                                    "HuggingFace API",
                                    "Ensemble"
                                ]
                            },
                            {
                                cat: "Données",
                                items: [
                                    "Supabase (PostgreSQL)",
                                    "PlantVillage",
                                    "Zenodo",
                                    "Mendeley Data"
                                ]
                            }
                        ].map((param)=>{
                            let { cat, items } = param;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\components\\MetricsTab.tsx:553:12",
                                "data-orchids-name": "div",
                                className: "space-y-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src\\components\\MetricsTab.tsx:554:14",
                                        "data-orchids-name": "p",
                                        className: "text-xs font-bold text-white/40 uppercase tracking-wide",
                                        children: cat
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                        lineNumber: 554,
                                        columnNumber: 15
                                    }, this),
                                    items.map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            "data-orchids-id": "src\\components\\MetricsTab.tsx:556:16@items",
                                            "data-orchids-name": "div",
                                            className: "flex items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                    "data-orchids-id": "src\\components\\MetricsTab.tsx:557:18@items",
                                                    "data-orchids-name": "CheckCircle2",
                                                    className: "w-3.5 h-3.5 text-green-500 flex-shrink-0"
                                                }, void 0, false, {
                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                    lineNumber: 557,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    "data-orchids-id": "src\\components\\MetricsTab.tsx:558:18@items",
                                                    "data-orchids-name": "span",
                                                    className: "text-xs text-white/70",
                                                    children: i
                                                }, void 0, false, {
                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                                    lineNumber: 558,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, i, true, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                            lineNumber: 556,
                                            columnNumber: 17
                                        }, this))
                                ]
                            }, cat, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                                lineNumber: 553,
                                columnNumber: 13
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                        lineNumber: 546,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
                lineNumber: 541,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx",
        lineNumber: 230,
        columnNumber: 5
    }, this);
}
_s(MetricsTab, "Zn4cs3026OJRBhxLd0Oqj+bUOXY=");
_c5 = MetricsTab;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "KPICard");
__turbopack_context__.k.register(_c1, "ChartTooltip");
__turbopack_context__.k.register(_c2, "LossTooltip");
__turbopack_context__.k.register(_c3, "AbstractSection");
__turbopack_context__.k.register(_c4, "TrainingImages");
__turbopack_context__.k.register(_c5, "MetricsTab");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/orchids-projects/tomato-pinniped/src/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$src$2f$lib$2f$diseases$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/src/lib/diseases.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/src/lib/supabase.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wheat$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wheat$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/wheat.js [app-client] (ecmascript) <export default as Wheat>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/upload.js [app-client] (ecmascript) <export default as Upload>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/database.js [app-client] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/book-open.js [app-client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/circle-x.js [app-client] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/external-link.js [app-client] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/chevron-up.js [app-client] (ecmascript) <export default as ChevronUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ImageIcon$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/image.js [app-client] (ecmascript) <export default as ImageIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flask$2d$conical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FlaskConical$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/flask-conical.js [app-client] (ecmascript) <export default as FlaskConical>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/shield.js [app-client] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/brain.js [app-client] (ecmascript) <export default as Brain>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$history$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/history.js [app-client] (ecmascript) <export default as History>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/refresh-cw.js [app-client] (ecmascript) <export default as RefreshCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$leaf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Leaf$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/leaf.js [app-client] (ecmascript) <export default as Leaf>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/info.js [app-client] (ecmascript) <export default as Info>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart2$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/chart-no-axes-column.js [app-client] (ecmascript) <export default as BarChart2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dna$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dna$3e$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/node_modules/lucide-react/dist/esm/icons/dna.js [app-client] (ecmascript) <export default as Dna>");
var __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$src$2f$components$2f$MetricsTab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/orchids-projects/tomato-pinniped/src/components/MetricsTab.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const TABS = [
    {
        id: "predict",
        label: "Analyser",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"]
    },
    {
        id: "sequence",
        label: "Séquences",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dna$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dna$3e$__["Dna"]
    },
    {
        id: "history",
        label: "Historique",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$history$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__["History"]
    },
    {
        id: "diseases",
        label: "Maladies",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"]
    },
    {
        id: "datasets",
        label: "Datasets",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"]
    },
    {
        id: "metrics",
        label: "Métriques",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart2$3e$__["BarChart2"]
    }
];
const SEVERITY_STYLE = {
    "aucune": {
        bg: "bg-emerald-900/40",
        text: "text-emerald-300",
        border: "border-emerald-600/50"
    },
    "faible": {
        bg: "bg-green-900/40",
        text: "text-green-300",
        border: "border-green-600/50"
    },
    "modérée": {
        bg: "bg-yellow-900/40",
        text: "text-yellow-300",
        border: "border-yellow-600/50"
    },
    "élevée": {
        bg: "bg-orange-900/40",
        text: "text-orange-300",
        border: "border-orange-600/50"
    },
    "très élevée": {
        bg: "bg-red-900/40",
        text: "text-red-300",
        border: "border-red-600/50"
    }
};
function Home() {
    var _SEVERITY_STYLE_prediction_top_severity, _SEVERITY_STYLE_prediction_top_severity1, _SEVERITY_STYLE_prediction_top_severity2;
    _s();
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("predict");
    const [preview, setPreview] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [imgFile, setImgFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [analyzing, setAnalyzing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [prediction, setPrediction] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [dragOver, setDragOver] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [expandedDisease, setExpandedDisease] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [modelStatus, setModelStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        loaded: false,
        checked: false,
        hfAvailable: false
    });
    const fileInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Séquences
    const [seqInput, setSeqInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [seqFile, setSeqFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [seqAnalyzing, setSeqAnalyzing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [seqPrediction, setSeqPrediction] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [seqError, setSeqError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const seqFileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const handleSeqFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Home.useCallback[handleSeqFile]": (file)=>{
            setSeqFile(file);
            setSeqPrediction(null);
            setSeqError(null);
            // Lire le contenu pour affichage
            const reader = new FileReader();
            reader.onload = ({
                "Home.useCallback[handleSeqFile]": (e)=>{
                    var _e_target;
                    var _ref;
                    return setSeqInput((_ref = (_e_target = e.target) === null || _e_target === void 0 ? void 0 : _e_target.result) !== null && _ref !== void 0 ? _ref : "");
                }
            })["Home.useCallback[handleSeqFile]"];
            reader.readAsText(file);
        }
    }["Home.useCallback[handleSeqFile]"], []);
    const handleSeqAnalyze = async ()=>{
        if (!seqInput.trim() && !seqFile) return;
        setSeqAnalyzing(true);
        setSeqPrediction(null);
        setSeqError(null);
        try {
            const fd = new FormData();
            if (seqFile) {
                fd.append("file", seqFile, seqFile.name);
            } else {
                fd.append("sequence", seqInput.trim());
            }
            const res = await fetch("/api/predict-sequence", {
                method: "POST",
                body: fd
            });
            const data = await res.json();
            if (!res.ok) {
                var _data_error;
                setSeqError((_data_error = data.error) !== null && _data_error !== void 0 ? _data_error : "Erreur inconnue");
                return;
            }
            setSeqPrediction(data);
        } catch (e) {
            setSeqError("Impossible de contacter l'API séquence.");
        } finally{
            setSeqAnalyzing(false);
        }
    };
    const resetSeq = ()=>{
        setSeqInput("");
        setSeqFile(null);
        setSeqPrediction(null);
        setSeqError(null);
        if (seqFileRef.current) seqFileRef.current.value = "";
    };
    // Historique
    const [history, setHistory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [histLoading, setHistLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [histError, setHistError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [deleting, setDeleting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const fetchHistory = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Home.useCallback[fetchHistory]": async ()=>{
            setHistLoading(true);
            setHistError(null);
            const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from("analyses").select("*").order("created_at", {
                ascending: false
            }).limit(50);
            if (error) setHistError(error.message);
            else setHistory(data);
            setHistLoading(false);
        }
    }["Home.useCallback[fetchHistory]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Home.useEffect": ()=>{
            if (activeTab === "history") fetchHistory();
        }
    }["Home.useEffect"], [
        activeTab,
        fetchHistory
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Home.useEffect": ()=>{
            fetch("/api/model-status").then({
                "Home.useEffect": (r)=>r.json()
            }["Home.useEffect"]).then({
                "Home.useEffect": (d)=>setModelStatus({
                        loaded: d.model_loaded === true,
                        checked: true,
                        hfAvailable: d.hf_available === true
                    })
            }["Home.useEffect"]).catch({
                "Home.useEffect": ()=>setModelStatus({
                        loaded: false,
                        checked: true,
                        hfAvailable: false
                    })
            }["Home.useEffect"]);
        }
    }["Home.useEffect"], []);
    const deleteAnalysis = async (id)=>{
        setDeleting(id);
        await __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from("analyses").delete().eq("id", id);
        setHistory((prev)=>prev.filter((a)=>a.id !== id));
        setDeleting(null);
    };
    const handleFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Home.useCallback[handleFile]": (file)=>{
            if (!file.type.startsWith("image/")) return;
            setPrediction(null);
            setError(null);
            setImgFile(file);
            setPreview(URL.createObjectURL(file));
        }
    }["Home.useCallback[handleFile]"], []);
    const handleDrop = (e)=>{
        var _e_dataTransfer_files;
        e.preventDefault();
        setDragOver(false);
        const f = (_e_dataTransfer_files = e.dataTransfer.files) === null || _e_dataTransfer_files === void 0 ? void 0 : _e_dataTransfer_files[0];
        if (f) handleFile(f);
    };
    const resetImage = ()=>{
        setPreview(null);
        setImgFile(null);
        setPrediction(null);
        setError(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };
    const handleAnalyze = async ()=>{
        if (!imgFile) return;
        setAnalyzing(true);
        setPrediction(null);
        setError(null);
        try {
            const fd = new FormData();
            fd.append("image", imgFile);
            const res = await fetch("/api/predict", {
                method: "POST",
                body: fd
            });
            const data = await res.json();
            if (!res.ok) {
                var _data_error;
                setError((_data_error = data.error) !== null && _data_error !== void 0 ? _data_error : "Erreur inconnue");
                return;
            }
            setPrediction(data);
        } catch (e) {
            setError("Impossible de contacter l'API. Vérifiez votre connexion.");
        } finally{
            setAnalyzing(false);
        }
    };
    var _seq_len, _num_sequences;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-orchids-id": "src\\app\\page.tsx:199:4",
        "data-orchids-name": "div",
        className: "min-h-screen bg-gradient-to-br from-[#0f2210] via-[#0d2e14] to-[#0a2418]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                "data-orchids-id": "src\\app\\page.tsx:202:6",
                "data-orchids-name": "header",
                className: "sticky top-0 z-20 bg-[#0a1a0b]/90 backdrop-blur-md border-b border-green-900/50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-orchids-id": "src\\app\\page.tsx:203:8",
                    "data-orchids-name": "div",
                    className: "max-w-5xl mx-auto px-4 py-3 flex items-center gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-orchids-id": "src\\app\\page.tsx:204:10",
                            "data-orchids-name": "div",
                            className: "w-9 h-9 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wheat$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wheat$3e$__["Wheat"], {
                                "data-orchids-id": "src\\app\\page.tsx:205:12",
                                "data-orchids-name": "Wheat",
                                className: "w-5 h-5 text-white"
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                lineNumber: 205,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                            lineNumber: 204,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-orchids-id": "src\\app\\page.tsx:207:10",
                            "data-orchids-name": "div",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    "data-orchids-id": "src\\app\\page.tsx:208:12",
                                    "data-orchids-name": "h1",
                                    className: "text-lg font-bold text-white leading-none",
                                    children: "AvenAI"
                                }, void 0, false, {
                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                    lineNumber: 208,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    "data-orchids-id": "src\\app\\page.tsx:209:12",
                                    "data-orchids-name": "p",
                                    className: "text-xs text-green-400 mt-0.5",
                                    children: "Détection des maladies de l'avoine par analyse d'image"
                                }, void 0, false, {
                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                    lineNumber: 209,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                            lineNumber: 207,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-orchids-id": "src\\app\\page.tsx:211:10",
                            "data-orchids-name": "div",
                            className: "ml-auto flex items-center gap-2",
                            children: [
                                modelStatus.checked && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    "data-orchids-id": "src\\app\\page.tsx:213:14",
                                    "data-orchids-name": "div",
                                    className: "hidden sm:flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border ".concat(modelStatus.loaded ? "bg-green-900/50 text-green-300 border-green-700/40" : modelStatus.hfAvailable ? "bg-blue-900/50 text-blue-300 border-blue-700/40" : "bg-red-900/40 text-red-300 border-red-700/40"),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "data-orchids-id": "src\\app\\page.tsx:220:16",
                                            "data-orchids-name": "span",
                                            className: "w-2 h-2 rounded-full ".concat(modelStatus.loaded ? "bg-green-400" : modelStatus.hfAvailable ? "bg-blue-400 animate-pulse" : "bg-red-400")
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                            lineNumber: 220,
                                            columnNumber: 17
                                        }, this),
                                        modelStatus.loaded ? "EfficientNet-B3 prêt" : modelStatus.hfAvailable ? "CLIP · HuggingFace" : "Modèle non chargé"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                    lineNumber: 213,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    "data-orchids-id": "src\\app\\page.tsx:232:12",
                                    "data-orchids-name": "div",
                                    className: "hidden sm:flex items-center gap-1.5 text-xs bg-green-900/50 text-green-300 px-3 py-1.5 rounded-full border border-green-700/40",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                            "data-orchids-id": "src\\app\\page.tsx:233:14",
                                            "data-orchids-name": "Brain",
                                            className: "w-3.5 h-3.5 text-emerald-400"
                                        }, void 0, false, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                            lineNumber: 233,
                                            columnNumber: 15
                                        }, this),
                                        modelStatus.loaded ? "EfficientNet-B3" : "CLIP zero-shot",
                                        " · 7 classes · Avoine"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                    lineNumber: 232,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                            lineNumber: 211,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                    lineNumber: 203,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                lineNumber: 202,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-orchids-id": "src\\app\\page.tsx:240:6",
                "data-orchids-name": "div",
                className: "max-w-5xl mx-auto px-4 pt-6 pb-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src\\app\\page.tsx:243:8",
                        "data-orchids-name": "div",
                        className: "flex gap-1 bg-black/20 p-1 rounded-xl border border-white/10 w-fit mb-6",
                        children: TABS.map((param)=>{
                            let { id, label, icon: Icon } = param;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                "data-orchids-id": "src\\app\\page.tsx:245:12",
                                "data-orchids-name": "button",
                                onClick: ()=>setActiveTab(id),
                                className: "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ".concat(activeTab === id ? "bg-green-600 text-white shadow-md" : "text-green-300 hover:text-white hover:bg-white/10"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                        "data-orchids-id": "src\\app\\page.tsx:254:14",
                                        "data-orchids-name": "Icon",
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 254,
                                        columnNumber: 15
                                    }, this),
                                    label
                                ]
                            }, id, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                lineNumber: 245,
                                columnNumber: 13
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                        lineNumber: 243,
                        columnNumber: 9
                    }, this),
                    activeTab === "predict" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src\\app\\page.tsx:262:10",
                        "data-orchids-name": "div",
                        className: "space-y-6",
                        children: [
                            modelStatus.checked && !modelStatus.loaded && modelStatus.hfAvailable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\app\\page.tsx:265:14",
                                "data-orchids-name": "div",
                                className: "bg-blue-950/40 border border-blue-700/40 rounded-2xl p-4 flex items-start gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                        "data-orchids-id": "src\\app\\page.tsx:266:16",
                                        "data-orchids-name": "Brain",
                                        className: "w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5"
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 266,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src\\app\\page.tsx:267:16",
                                        "data-orchids-name": "div",
                                        className: "text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                "data-orchids-id": "src\\app\\page.tsx:268:18",
                                                "data-orchids-name": "p",
                                                className: "font-semibold text-blue-300 mb-1",
                                                children: "Mode CLIP · HuggingFace activé"
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 268,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                "data-orchids-id": "src\\app\\page.tsx:269:18",
                                                "data-orchids-name": "p",
                                                className: "text-blue-200/80",
                                                children: [
                                                    "Modèle ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        "data-orchids-id": "src\\app\\page.tsx:270:27",
                                                        "data-orchids-name": "span",
                                                        className: "text-white font-medium",
                                                        children: "CLIP ViT-Large"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 270,
                                                        columnNumber: 28
                                                    }, this),
                                                    " (OpenAI) via HuggingFace. Classification zero-shot des 7 maladies de l'avoine — aucun entraînement requis."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 269,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 267,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                lineNumber: 265,
                                columnNumber: 15
                            }, this),
                            modelStatus.checked && !modelStatus.loaded && !modelStatus.hfAvailable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\app\\page.tsx:277:14",
                                "data-orchids-name": "div",
                                className: "bg-red-950/60 border border-red-700/50 rounded-2xl p-4 flex items-start gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                        "data-orchids-id": "src\\app\\page.tsx:278:16",
                                        "data-orchids-name": "AlertTriangle",
                                        className: "w-5 h-5 text-red-400 flex-shrink-0 mt-0.5"
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 278,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src\\app\\page.tsx:279:16",
                                        "data-orchids-name": "div",
                                        className: "text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                "data-orchids-id": "src\\app\\page.tsx:280:18",
                                                "data-orchids-name": "p",
                                                className: "font-semibold text-red-300 mb-1",
                                                children: "Modèle IA non disponible"
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 280,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                "data-orchids-id": "src\\app\\page.tsx:281:18",
                                                "data-orchids-name": "p",
                                                className: "text-red-200/80",
                                                children: [
                                                    "Configurez ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                        "data-orchids-id": "src\\app\\page.tsx:282:31",
                                                        "data-orchids-name": "code",
                                                        className: "text-amber-300",
                                                        children: "HUGGINGFACE_API_TOKEN"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 282,
                                                        columnNumber: 32
                                                    }, this),
                                                    " dans .env.local ou entraînez le modèle :"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 281,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                "data-orchids-id": "src\\app\\page.tsx:284:18",
                                                "data-orchids-name": "code",
                                                className: "block mt-2 text-xs bg-black/40 text-amber-300 rounded-lg px-3 py-2",
                                                children: "cd model && python train_oat_disease.py --data_dir ./dataset --epochs 30"
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 284,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 279,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                lineNumber: 277,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\app\\page.tsx:291:12",
                                "data-orchids-name": "div",
                                className: "bg-white/5 border border-white/10 rounded-2xl p-4 flex items-start gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
                                        "data-orchids-id": "src\\app\\page.tsx:292:14",
                                        "data-orchids-name": "Info",
                                        className: "w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5"
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 292,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src\\app\\page.tsx:293:14",
                                        "data-orchids-name": "p",
                                        className: "text-sm text-green-100",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "data-orchids-id": "src\\app\\page.tsx:294:16",
                                                "data-orchids-name": "span",
                                                className: "font-semibold text-white",
                                                children: "Spécialisé avoine :"
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 294,
                                                columnNumber: 17
                                            }, this),
                                            " ",
                                            "Analysez une photo de feuille, tige ou épi d'avoine. Le système détecte les",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "data-orchids-id": "src\\app\\page.tsx:296:16",
                                                "data-orchids-name": "span",
                                                className: "text-emerald-300 font-semibold",
                                                children: "7 pathologies fongiques majeures"
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 296,
                                                columnNumber: 17
                                            }, this),
                                            " ",
                                            "de l'avoine via",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "data-orchids-id": "src\\app\\page.tsx:298:16",
                                                "data-orchids-name": "span",
                                                className: "text-blue-300 font-semibold",
                                                children: modelStatus.loaded ? "EfficientNet-B3 (entraîné)" : "CLIP ViT-Large (HuggingFace)"
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 298,
                                                columnNumber: 17
                                            }, this),
                                            "."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 293,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                lineNumber: 291,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\app\\page.tsx:304:12",
                                "data-orchids-name": "div",
                                className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src\\app\\page.tsx:307:14",
                                        "data-orchids-name": "div",
                                        className: "space-y-4",
                                        children: [
                                            !preview ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:309:18@handleDrop",
                                                "data-orchids-name": "div",
                                                onDrop: handleDrop,
                                                onDragOver: (e)=>{
                                                    e.preventDefault();
                                                    setDragOver(true);
                                                },
                                                onDragLeave: ()=>setDragOver(false),
                                                onClick: ()=>{
                                                    var _fileInputRef_current;
                                                    return (_fileInputRef_current = fileInputRef.current) === null || _fileInputRef_current === void 0 ? void 0 : _fileInputRef_current.click();
                                                },
                                                className: "relative border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-all min-h-[300px] ".concat(dragOver ? "border-green-400 bg-green-900/30" : "border-green-800/60 bg-white/5 hover:border-green-600/60 hover:bg-white/8"),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:320:20",
                                                        "data-orchids-name": "div",
                                                        className: "w-16 h-16 bg-green-900/60 rounded-2xl flex items-center justify-center mb-4 border border-green-700/40",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ImageIcon$3e$__["ImageIcon"], {
                                                            "data-orchids-id": "src\\app\\page.tsx:321:22",
                                                            "data-orchids-name": "ImageIcon",
                                                            className: "w-8 h-8 text-green-400"
                                                        }, void 0, false, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 321,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 320,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        "data-orchids-id": "src\\app\\page.tsx:323:20",
                                                        "data-orchids-name": "p",
                                                        className: "text-white font-semibold text-lg mb-1",
                                                        children: "Déposer une image d'avoine"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 323,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        "data-orchids-id": "src\\app\\page.tsx:324:20",
                                                        "data-orchids-name": "p",
                                                        className: "text-green-400 text-sm mb-4",
                                                        children: "ou cliquer pour parcourir"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 324,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:325:20",
                                                        "data-orchids-name": "div",
                                                        className: "flex flex-wrap gap-2 justify-center mb-4",
                                                        children: [
                                                            "JPG",
                                                            "PNG",
                                                            "WEBP"
                                                        ].map((ext)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                "data-orchids-id": "src\\app\\page.tsx:327:24",
                                                                "data-orchids-name": "span",
                                                                className: "text-xs bg-green-900/40 text-green-300 border border-green-800/40 px-2 py-0.5 rounded",
                                                                children: ext
                                                            }, ext, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 327,
                                                                columnNumber: 25
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 325,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:332:20",
                                                        "data-orchids-name": "div",
                                                        className: "flex flex-wrap gap-1.5 justify-center",
                                                        children: [
                                                            "Feuille",
                                                            "Tige",
                                                            "Épi",
                                                            "Gaine"
                                                        ].map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                "data-orchids-id": "src\\app\\page.tsx:334:24",
                                                                "data-orchids-name": "span",
                                                                className: "text-xs bg-white/5 text-white/40 border border-white/10 px-2 py-0.5 rounded-full",
                                                                children: p
                                                            }, p, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 334,
                                                                columnNumber: 25
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 332,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        "data-orchids-id": "src\\app\\page.tsx:337:20@fileInputRef",
                                                        "data-orchids-name": "input",
                                                        ref: fileInputRef,
                                                        type: "file",
                                                        accept: "image/*",
                                                        className: "hidden",
                                                        onChange: (e)=>{
                                                            var _e_target_files;
                                                            const f = (_e_target_files = e.target.files) === null || _e_target_files === void 0 ? void 0 : _e_target_files[0];
                                                            if (f) handleFile(f);
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 337,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 309,
                                                columnNumber: 19
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:346:18",
                                                "data-orchids-name": "div",
                                                className: "relative rounded-2xl overflow-hidden border border-white/10 bg-black/20 min-h-[300px] flex items-center justify-center",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                        "data-orchids-id": "src\\app\\page.tsx:348:20",
                                                        "data-orchids-name": "img",
                                                        src: preview,
                                                        alt: "Aperçu",
                                                        className: "max-h-[380px] w-full object-contain"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 348,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        "data-orchids-id": "src\\app\\page.tsx:349:20@resetImage",
                                                        "data-orchids-name": "button",
                                                        onClick: resetImage,
                                                        className: "absolute top-3 right-3 w-8 h-8 bg-black/60 hover:bg-red-600/80 rounded-full flex items-center justify-center transition-colors",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                                                            "data-orchids-id": "src\\app\\page.tsx:353:22",
                                                            "data-orchids-name": "XCircle",
                                                            className: "w-4 h-4 text-white"
                                                        }, void 0, false, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 353,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 349,
                                                        columnNumber: 21
                                                    }, this),
                                                    analyzing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:356:22",
                                                        "data-orchids-name": "div",
                                                        className: "absolute inset-0 bg-black/70 flex flex-col items-center justify-center gap-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                "data-orchids-id": "src\\app\\page.tsx:357:24",
                                                                "data-orchids-name": "div",
                                                                className: "w-12 h-12 border-4 border-green-900 border-t-green-400 rounded-full animate-spin"
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 357,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                "data-orchids-id": "src\\app\\page.tsx:358:24",
                                                                "data-orchids-name": "p",
                                                                className: "text-white font-medium text-sm",
                                                                children: "Analyse en cours…"
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 358,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                "data-orchids-id": "src\\app\\page.tsx:359:24",
                                                                "data-orchids-name": "p",
                                                                className: "text-green-300 text-xs",
                                                                children: "Détection des pathologies de l'avoine"
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 359,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 356,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 346,
                                                columnNumber: 19
                                            }, this),
                                            preview && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                "data-orchids-id": "src\\app\\page.tsx:366:18@handleAnalyze",
                                                "data-orchids-name": "button",
                                                onClick: handleAnalyze,
                                                disabled: analyzing,
                                                className: "w-full py-3.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold rounded-xl transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2",
                                                children: analyzing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                            "data-orchids-id": "src\\app\\page.tsx:372:26",
                                                            "data-orchids-name": "Loader2",
                                                            className: "w-5 h-5 animate-spin"
                                                        }, void 0, false, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 372,
                                                            columnNumber: 27
                                                        }, this),
                                                        " Analyse en cours…"
                                                    ]
                                                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flask$2d$conical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FlaskConical$3e$__["FlaskConical"], {
                                                            "data-orchids-id": "src\\app\\page.tsx:373:26",
                                                            "data-orchids-name": "FlaskConical",
                                                            className: "w-5 h-5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 373,
                                                            columnNumber: 27
                                                        }, this),
                                                        " Lancer la détection IA"
                                                    ]
                                                }, void 0, true)
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 366,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 307,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src\\app\\page.tsx:380:14",
                                        "data-orchids-name": "div",
                                        children: [
                                            !prediction && !analyzing && !error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:382:18",
                                                "data-orchids-name": "div",
                                                className: "min-h-[300px] bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center text-center p-8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flask$2d$conical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FlaskConical$3e$__["FlaskConical"], {
                                                        "data-orchids-id": "src\\app\\page.tsx:383:20",
                                                        "data-orchids-name": "FlaskConical",
                                                        className: "w-12 h-12 text-green-700 mb-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 383,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        "data-orchids-id": "src\\app\\page.tsx:384:20",
                                                        "data-orchids-name": "p",
                                                        className: "text-green-300 font-medium",
                                                        children: "En attente d'une image"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 384,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        "data-orchids-id": "src\\app\\page.tsx:385:20",
                                                        "data-orchids-name": "p",
                                                        className: "text-green-600 text-sm mt-1",
                                                        children: "Importez une photo d'avoine pour commencer l'analyse"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 385,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 382,
                                                columnNumber: 19
                                            }, this),
                                            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:390:18",
                                                "data-orchids-name": "div",
                                                className: "bg-red-950/40 border border-red-500/40 rounded-2xl p-5 flex items-start gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                        "data-orchids-id": "src\\app\\page.tsx:391:20",
                                                        "data-orchids-name": "AlertTriangle",
                                                        className: "w-5 h-5 text-red-400 flex-shrink-0 mt-0.5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 391,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:392:20",
                                                        "data-orchids-name": "div",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                "data-orchids-id": "src\\app\\page.tsx:393:22",
                                                                "data-orchids-name": "p",
                                                                className: "text-red-300 font-semibold text-sm mb-1",
                                                                children: "Erreur d'analyse"
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 393,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                "data-orchids-id": "src\\app\\page.tsx:394:22",
                                                                "data-orchids-name": "p",
                                                                className: "text-red-200/80 text-sm",
                                                                children: error
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 394,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 392,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 390,
                                                columnNumber: 19
                                            }, this),
                                            prediction && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:400:18",
                                                "data-orchids-name": "div",
                                                className: "space-y-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:402:20",
                                                        "data-orchids-name": "div",
                                                        className: "rounded-2xl border-2 p-5 ".concat(prediction.top.isHealthy ? "bg-emerald-950/60 border-emerald-500/50" : "bg-slate-900/60 border-white/20"),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                "data-orchids-id": "src\\app\\page.tsx:407:22",
                                                                "data-orchids-name": "div",
                                                                className: "flex items-start gap-4",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        "data-orchids-id": "src\\app\\page.tsx:408:24",
                                                                        "data-orchids-name": "div",
                                                                        className: "w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 bg-black/30 border border-white/10",
                                                                        children: prediction.top.icon
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                        lineNumber: 408,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        "data-orchids-id": "src\\app\\page.tsx:411:24",
                                                                        "data-orchids-name": "div",
                                                                        className: "min-w-0 flex-1",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:412:26",
                                                                                "data-orchids-name": "div",
                                                                                className: "flex items-center gap-2 flex-wrap mb-1",
                                                                                children: [
                                                                                    prediction.top.isHealthy ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                                                        "data-orchids-id": "src\\app\\page.tsx:414:32",
                                                                                        "data-orchids-name": "CheckCircle2",
                                                                                        className: "w-4 h-4 text-emerald-400 flex-shrink-0"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                        lineNumber: 414,
                                                                                        columnNumber: 33
                                                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                                                        "data-orchids-id": "src\\app\\page.tsx:415:32",
                                                                                        "data-orchids-name": "AlertTriangle",
                                                                                        className: "w-4 h-4 text-orange-400 flex-shrink-0"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                        lineNumber: 415,
                                                                                        columnNumber: 33
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        "data-orchids-id": "src\\app\\page.tsx:417:28",
                                                                                        "data-orchids-name": "span",
                                                                                        className: "text-xs font-bold uppercase tracking-wider ".concat(prediction.top.isHealthy ? "text-emerald-400" : "text-orange-400"),
                                                                                        children: prediction.top.isHealthy ? "Avoine saine" : "Maladie détectée"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                        lineNumber: 417,
                                                                                        columnNumber: 29
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 412,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:421:26",
                                                                                "data-orchids-name": "p",
                                                                                className: "text-white font-bold text-xl leading-tight",
                                                                                children: prediction.top.label
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 421,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:422:26",
                                                                                "data-orchids-name": "p",
                                                                                className: "text-white/40 text-xs italic mt-0.5",
                                                                                children: prediction.top.labelEn
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 422,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:424:26",
                                                                                "data-orchids-name": "div",
                                                                                className: "flex items-center gap-2 mt-1 flex-wrap",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        "data-orchids-id": "src\\app\\page.tsx:425:28",
                                                                                        "data-orchids-name": "span",
                                                                                        className: "text-xs bg-white/10 text-white/60 px-2 py-0.5 rounded-full border border-white/10",
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$leaf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Leaf$3e$__["Leaf"], {
                                                                                                "data-orchids-id": "src\\app\\page.tsx:426:30",
                                                                                                "data-orchids-name": "Leaf",
                                                                                                className: "w-3 h-3 inline mr-1"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                                lineNumber: 426,
                                                                                                columnNumber: 31
                                                                                            }, this),
                                                                                            "Avoine"
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                        lineNumber: 425,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    !prediction.top.isHealthy && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        "data-orchids-id": "src\\app\\page.tsx:429:30",
                                                                                        "data-orchids-name": "span",
                                                                                        className: "text-xs px-2 py-0.5 rounded-full border font-medium ".concat((_SEVERITY_STYLE_prediction_top_severity = SEVERITY_STYLE[prediction.top.severity]) === null || _SEVERITY_STYLE_prediction_top_severity === void 0 ? void 0 : _SEVERITY_STYLE_prediction_top_severity.bg, " ").concat((_SEVERITY_STYLE_prediction_top_severity1 = SEVERITY_STYLE[prediction.top.severity]) === null || _SEVERITY_STYLE_prediction_top_severity1 === void 0 ? void 0 : _SEVERITY_STYLE_prediction_top_severity1.text, " ").concat((_SEVERITY_STYLE_prediction_top_severity2 = SEVERITY_STYLE[prediction.top.severity]) === null || _SEVERITY_STYLE_prediction_top_severity2 === void 0 ? void 0 : _SEVERITY_STYLE_prediction_top_severity2.border),
                                                                                        children: [
                                                                                            "Sévérité ",
                                                                                            prediction.top.severity
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                        lineNumber: 429,
                                                                                        columnNumber: 31
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 424,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:440:26",
                                                                                "data-orchids-name": "div",
                                                                                className: "flex items-center gap-2 mt-3",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        "data-orchids-id": "src\\app\\page.tsx:441:28",
                                                                                        "data-orchids-name": "div",
                                                                                        className: "flex-1 bg-black/30 rounded-full h-2",
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                            "data-orchids-id": "src\\app\\page.tsx:442:30",
                                                                                            "data-orchids-name": "div",
                                                                                            className: "h-2 rounded-full transition-all duration-700",
                                                                                            style: {
                                                                                                width: "".concat(Math.round(prediction.top.score * 100), "%"),
                                                                                                backgroundColor: prediction.top.color
                                                                                            }
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                            lineNumber: 442,
                                                                                            columnNumber: 31
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                        lineNumber: 441,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        "data-orchids-id": "src\\app\\page.tsx:450:28",
                                                                                        "data-orchids-name": "span",
                                                                                        className: "text-white font-bold text-sm w-12 text-right tabular-nums",
                                                                                        children: [
                                                                                            Math.round(prediction.top.score * 100),
                                                                                            "%"
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                        lineNumber: 450,
                                                                                        columnNumber: 29
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 440,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:454:26",
                                                                                "data-orchids-name": "p",
                                                                                className: "text-white/30 text-xs mt-0.5",
                                                                                children: "Indice de confiance"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 454,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                        lineNumber: 411,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 407,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                "data-orchids-id": "src\\app\\page.tsx:459:22",
                                                                "data-orchids-name": "div",
                                                                className: "mt-4 pt-4 border-t border-white/10 space-y-3",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        "data-orchids-id": "src\\app\\page.tsx:460:24",
                                                                        "data-orchids-name": "p",
                                                                        className: "text-white/80 text-sm",
                                                                        children: prediction.top.description
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                        lineNumber: 460,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    prediction.top.symptoms.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        "data-orchids-id": "src\\app\\page.tsx:463:26",
                                                                        "data-orchids-name": "div",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:464:28",
                                                                                "data-orchids-name": "p",
                                                                                className: "text-xs font-bold text-white/40 uppercase tracking-wide mb-1.5",
                                                                                children: "Symptômes"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 464,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:465:28",
                                                                                "data-orchids-name": "ul",
                                                                                className: "space-y-1",
                                                                                children: prediction.top.symptoms.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                        "data-orchids-id": "src\\app\\page.tsx:467:32",
                                                                                        "data-orchids-name": "li",
                                                                                        className: "text-sm text-white/70 flex items-start gap-1.5",
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                                                "data-orchids-id": "src\\app\\page.tsx:468:34",
                                                                                                "data-orchids-name": "ArrowRight",
                                                                                                className: "w-3.5 h-3.5 text-orange-400 flex-shrink-0 mt-0.5"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                                lineNumber: 468,
                                                                                                columnNumber: 35
                                                                                            }, this),
                                                                                            s
                                                                                        ]
                                                                                    }, i, true, {
                                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                        lineNumber: 467,
                                                                                        columnNumber: 33
                                                                                    }, this))
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 465,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                        lineNumber: 463,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        "data-orchids-id": "src\\app\\page.tsx:475:24",
                                                                        "data-orchids-name": "div",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:476:26",
                                                                                "data-orchids-name": "p",
                                                                                className: "text-xs font-bold text-white/40 uppercase tracking-wide mb-1.5",
                                                                                children: "Traitement recommandé"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 476,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:477:26",
                                                                                "data-orchids-name": "ul",
                                                                                className: "space-y-1",
                                                                                children: prediction.top.treatment.map((t, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                        "data-orchids-id": "src\\app\\page.tsx:479:30",
                                                                                        "data-orchids-name": "li",
                                                                                        className: "text-sm text-white/70 flex items-start gap-1.5",
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                                                "data-orchids-id": "src\\app\\page.tsx:480:32",
                                                                                                "data-orchids-name": "ArrowRight",
                                                                                                className: "w-3.5 h-3.5 text-green-400 flex-shrink-0 mt-0.5"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                                lineNumber: 480,
                                                                                                columnNumber: 33
                                                                                            }, this),
                                                                                            t
                                                                                        ]
                                                                                    }, i, true, {
                                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                        lineNumber: 479,
                                                                                        columnNumber: 31
                                                                                    }, this))
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 477,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                        lineNumber: 475,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 459,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 402,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:489:20",
                                                        "data-orchids-name": "div",
                                                        className: "bg-white/5 border border-white/10 rounded-2xl p-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                "data-orchids-id": "src\\app\\page.tsx:490:22",
                                                                "data-orchids-name": "p",
                                                                className: "text-xs font-bold text-white/50 uppercase tracking-wide mb-3",
                                                                children: "Toutes les classes — Probabilités"
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 490,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                "data-orchids-id": "src\\app\\page.tsx:493:22",
                                                                "data-orchids-name": "div",
                                                                className: "space-y-2.5",
                                                                children: prediction.results.map((param, i)=>{
                                                                    let { id, label, score, color, icon } = param;
                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        "data-orchids-id": "src\\app\\page.tsx:495:26",
                                                                        "data-orchids-name": "div",
                                                                        className: "flex items-center gap-3",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:496:28",
                                                                                "data-orchids-name": "span",
                                                                                className: "text-base w-6 text-center flex-shrink-0",
                                                                                children: icon
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 496,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:497:28",
                                                                                "data-orchids-name": "span",
                                                                                className: "text-xs flex-1 truncate ".concat(i === 0 ? "text-white font-semibold" : "text-white/50"),
                                                                                children: label
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 497,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:500:28",
                                                                                "data-orchids-name": "div",
                                                                                className: "w-28 bg-black/30 rounded-full h-1.5 flex-shrink-0",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    "data-orchids-id": "src\\app\\page.tsx:501:30",
                                                                                    "data-orchids-name": "div",
                                                                                    className: "h-1.5 rounded-full transition-all",
                                                                                    style: {
                                                                                        width: "".concat(Math.round(score * 100), "%"),
                                                                                        backgroundColor: color
                                                                                    }
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                    lineNumber: 501,
                                                                                    columnNumber: 31
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 500,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:506:28",
                                                                                "data-orchids-name": "span",
                                                                                className: "text-xs w-10 text-right tabular-nums flex-shrink-0 ".concat(i === 0 ? "text-white font-bold" : "text-white/40"),
                                                                                children: [
                                                                                    Math.round(score * 100),
                                                                                    "%"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 506,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, id, true, {
                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                        lineNumber: 495,
                                                                        columnNumber: 27
                                                                    }, this);
                                                                })
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 493,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 489,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:515:20",
                                                        "data-orchids-name": "div",
                                                        className: "flex items-center gap-2",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            "data-orchids-id": "src\\app\\page.tsx:516:22",
                                                            "data-orchids-name": "span",
                                                            className: "text-xs px-2.5 py-1 rounded-full border font-medium ".concat(prediction.source === "ensemble" ? "bg-purple-900/40 text-purple-300 border-purple-700/40" : prediction.source === "huggingface-clip" ? "bg-blue-900/40 text-blue-300 border-blue-700/40" : "bg-green-900/40 text-green-300 border-green-700/40"),
                                                            children: prediction.source === "ensemble" ? "⚡ Ensemble EfficientNet + CLIP" : prediction.source === "huggingface-clip" ? "🤗 CLIP · HuggingFace" : "🧠 EfficientNet-B3"
                                                        }, void 0, false, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 516,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 515,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:531:20",
                                                        "data-orchids-name": "div",
                                                        className: "bg-amber-950/40 border border-amber-700/40 rounded-xl p-3 flex items-start gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {
                                                                "data-orchids-id": "src\\app\\page.tsx:532:22",
                                                                "data-orchids-name": "Shield",
                                                                className: "w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 532,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                "data-orchids-id": "src\\app\\page.tsx:533:22",
                                                                "data-orchids-name": "p",
                                                                className: "text-xs text-amber-200/80",
                                                                children: "Outil d'aide à la décision. Confirmer tout traitement avec un agronome ou phytopathologiste qualifié."
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 533,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 531,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 400,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 380,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                lineNumber: 304,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                        lineNumber: 262,
                        columnNumber: 11
                    }, this),
                    activeTab === "sequence" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src\\app\\page.tsx:546:10",
                        "data-orchids-name": "div",
                        className: "space-y-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\app\\page.tsx:549:12",
                                "data-orchids-name": "div",
                                className: "bg-indigo-950/40 border border-indigo-700/40 rounded-2xl p-4 flex items-start gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dna$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dna$3e$__["Dna"], {
                                        "data-orchids-id": "src\\app\\page.tsx:550:14",
                                        "data-orchids-name": "Dna",
                                        className: "w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5"
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 550,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src\\app\\page.tsx:551:14",
                                        "data-orchids-name": "div",
                                        className: "text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                "data-orchids-id": "src\\app\\page.tsx:552:16",
                                                "data-orchids-name": "p",
                                                className: "font-semibold text-indigo-300 mb-1",
                                                children: "Prédiction par séquences nucléotidiques — CNN 1D"
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 552,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                "data-orchids-id": "src\\app\\page.tsx:555:16",
                                                "data-orchids-name": "p",
                                                className: "text-indigo-200/80",
                                                children: [
                                                    "Dataset source :",
                                                    " ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        "data-orchids-id": "src\\app\\page.tsx:557:18",
                                                        "data-orchids-name": "a",
                                                        href: "https://oat.triticeaetoolbox.org/",
                                                        target: "_blank",
                                                        rel: "noopener noreferrer",
                                                        className: "text-indigo-300 underline hover:text-white",
                                                        children: "T3 Oat (Triticeae Toolbox)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 557,
                                                        columnNumber: 19
                                                    }, this),
                                                    " ",
                                                    "— SNP genotyping & phénotypes de résistance aux maladies de l'avoine. Séquences ITS de référence (NCBI) pour les 7 agents pathogènes. Architecture CNN 1D inspirée de DeepSEA."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 555,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 551,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                lineNumber: 549,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\app\\page.tsx:571:12",
                                "data-orchids-name": "div",
                                className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src\\app\\page.tsx:574:14",
                                        "data-orchids-name": "div",
                                        className: "space-y-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:577:16",
                                                "data-orchids-name": "div",
                                                onClick: ()=>{
                                                    var _seqFileRef_current;
                                                    return (_seqFileRef_current = seqFileRef.current) === null || _seqFileRef_current === void 0 ? void 0 : _seqFileRef_current.click();
                                                },
                                                className: "border-2 border-dashed border-indigo-800/60 bg-white/5 hover:border-indigo-600/60 hover:bg-white/8 rounded-2xl p-6 flex flex-col items-center cursor-pointer transition-all",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:581:18",
                                                        "data-orchids-name": "div",
                                                        className: "w-12 h-12 bg-indigo-900/50 rounded-xl flex items-center justify-center mb-3 border border-indigo-700/40",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dna$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dna$3e$__["Dna"], {
                                                            "data-orchids-id": "src\\app\\page.tsx:582:20",
                                                            "data-orchids-name": "Dna",
                                                            className: "w-6 h-6 text-indigo-400"
                                                        }, void 0, false, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 582,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 581,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        "data-orchids-id": "src\\app\\page.tsx:584:18",
                                                        "data-orchids-name": "p",
                                                        className: "text-white font-semibold mb-1",
                                                        children: "Importer un fichier FASTA"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 584,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        "data-orchids-id": "src\\app\\page.tsx:585:18",
                                                        "data-orchids-name": "p",
                                                        className: "text-indigo-400 text-sm mb-2",
                                                        children: "ou saisir la séquence ci-dessous"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 585,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:586:18",
                                                        "data-orchids-name": "div",
                                                        className: "flex gap-2",
                                                        children: [
                                                            ".fasta",
                                                            ".fa",
                                                            ".fas"
                                                        ].map((ext)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                "data-orchids-id": "src\\app\\page.tsx:588:22",
                                                                "data-orchids-name": "span",
                                                                className: "text-xs bg-indigo-900/40 text-indigo-300 border border-indigo-800/40 px-2 py-0.5 rounded",
                                                                children: ext
                                                            }, ext, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 588,
                                                                columnNumber: 23
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 586,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        "data-orchids-id": "src\\app\\page.tsx:591:18@seqFileRef",
                                                        "data-orchids-name": "input",
                                                        ref: seqFileRef,
                                                        type: "file",
                                                        accept: ".fasta,.fa,.fas,.txt",
                                                        className: "hidden",
                                                        onChange: (e)=>{
                                                            var _e_target_files;
                                                            const f = (_e_target_files = e.target.files) === null || _e_target_files === void 0 ? void 0 : _e_target_files[0];
                                                            if (f) handleSeqFile(f);
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 591,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 577,
                                                columnNumber: 17
                                            }, this),
                                            seqFile && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:601:18",
                                                "data-orchids-name": "div",
                                                className: "flex items-center gap-2 bg-indigo-900/30 border border-indigo-700/40 rounded-xl px-4 py-2 text-sm",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dna$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dna$3e$__["Dna"], {
                                                        "data-orchids-id": "src\\app\\page.tsx:602:20",
                                                        "data-orchids-name": "Dna",
                                                        className: "w-4 h-4 text-indigo-400 flex-shrink-0"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 602,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        "data-orchids-id": "src\\app\\page.tsx:603:20",
                                                        "data-orchids-name": "span",
                                                        className: "text-indigo-200 flex-1 truncate",
                                                        children: seqFile.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 603,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        "data-orchids-id": "src\\app\\page.tsx:604:20@resetSeq",
                                                        "data-orchids-name": "button",
                                                        onClick: resetSeq,
                                                        className: "text-indigo-400 hover:text-red-400 transition-colors",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                                                            "data-orchids-id": "src\\app\\page.tsx:605:22",
                                                            "data-orchids-name": "XCircle",
                                                            className: "w-4 h-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 605,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 604,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 601,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:611:16",
                                                "data-orchids-name": "div",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        "data-orchids-id": "src\\app\\page.tsx:612:18",
                                                        "data-orchids-name": "label",
                                                        className: "text-xs text-white/40 uppercase tracking-wide font-bold mb-1.5 block",
                                                        children: "Séquence nucléotidique (A/C/G/T) ou FASTA"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 612,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                        "data-orchids-id": "src\\app\\page.tsx:615:18",
                                                        "data-orchids-name": "textarea",
                                                        value: seqInput,
                                                        onChange: (e)=>{
                                                            setSeqInput(e.target.value);
                                                            setSeqFile(null);
                                                        },
                                                        placeholder: ">OatCrownRust_ITS_MK347321\nATCGATCGATCGATCGATCGATCGATCGATCGATCGATCGATCGATCGATCGATCG...",
                                                        rows: 7,
                                                        className: "w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-xs text-green-200 font-mono focus:outline-none focus:border-indigo-500/60 resize-y placeholder:text-white/20"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 615,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        "data-orchids-id": "src\\app\\page.tsx:622:18",
                                                        "data-orchids-name": "p",
                                                        className: "text-white/30 text-xs mt-1",
                                                        children: [
                                                            seqInput.replace(/[^ACGTacgtuUNRYSWKMBDHV]/g, "").length,
                                                            " bases détectées"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 622,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 611,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                "data-orchids-id": "src\\app\\page.tsx:628:16",
                                                "data-orchids-name": "button",
                                                onClick: ()=>{
                                                    setSeqFile(null);
                                                    setSeqInput(">Puccinia_coronata_ITS_MK347321 | Crown Rust | Avena sativa\n" + "ATGCATGCATGCAAACGATCGATCGTTAGCGATCGTAGCTAGCTAGCTATGCGATCG\n" + "ATCGTAGCTAGCTAGCTAGCTAGCTAGCGATCGATCGATCGATCGATCGATCGATCG\n" + "ATCGATCGATCGATCGATCGATCGTAGCTAGCTAGCTAGCGATCGATCGATCGAAAA\n" + "TGCATGCATGCATGCATGCATGCATGCATGCATGCATGCAAACGATCGATCGTTAGC");
                                                },
                                                className: "text-xs text-indigo-400 hover:text-indigo-300 underline",
                                                children: "Charger un exemple (Puccinia coronata ITS)"
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 628,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                "data-orchids-id": "src\\app\\page.tsx:645:16@handleSeqAnalyze",
                                                "data-orchids-name": "button",
                                                onClick: handleSeqAnalyze,
                                                disabled: seqAnalyzing || !seqInput.trim() && !seqFile,
                                                className: "w-full py-3.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold rounded-xl transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2",
                                                children: seqAnalyzing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                            "data-orchids-id": "src\\app\\page.tsx:651:24",
                                                            "data-orchids-name": "Loader2",
                                                            className: "w-5 h-5 animate-spin"
                                                        }, void 0, false, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 651,
                                                            columnNumber: 25
                                                        }, this),
                                                        " Analyse en cours…"
                                                    ]
                                                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dna$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dna$3e$__["Dna"], {
                                                            "data-orchids-id": "src\\app\\page.tsx:652:24",
                                                            "data-orchids-name": "Dna",
                                                            className: "w-5 h-5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 652,
                                                            columnNumber: 25
                                                        }, this),
                                                        " Analyser la séquence"
                                                    ]
                                                }, void 0, true)
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 645,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 574,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src\\app\\page.tsx:658:14",
                                        "data-orchids-name": "div",
                                        children: [
                                            !seqPrediction && !seqAnalyzing && !seqError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:660:18",
                                                "data-orchids-name": "div",
                                                className: "min-h-[300px] bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center text-center p-8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dna$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dna$3e$__["Dna"], {
                                                        "data-orchids-id": "src\\app\\page.tsx:661:20",
                                                        "data-orchids-name": "Dna",
                                                        className: "w-12 h-12 text-indigo-800 mb-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 661,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        "data-orchids-id": "src\\app\\page.tsx:662:20",
                                                        "data-orchids-name": "p",
                                                        className: "text-indigo-300 font-medium",
                                                        children: "En attente d'une séquence"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 662,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        "data-orchids-id": "src\\app\\page.tsx:663:20",
                                                        "data-orchids-name": "p",
                                                        className: "text-indigo-700 text-sm mt-1",
                                                        children: "Collez une séquence FASTA ou importez un fichier .fasta"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 663,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 660,
                                                columnNumber: 19
                                            }, this),
                                            seqError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:668:18",
                                                "data-orchids-name": "div",
                                                className: "bg-red-950/40 border border-red-500/40 rounded-2xl p-5 flex items-start gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                        "data-orchids-id": "src\\app\\page.tsx:669:20",
                                                        "data-orchids-name": "AlertTriangle",
                                                        className: "w-5 h-5 text-red-400 flex-shrink-0 mt-0.5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 669,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:670:20",
                                                        "data-orchids-name": "div",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                "data-orchids-id": "src\\app\\page.tsx:671:22",
                                                                "data-orchids-name": "p",
                                                                className: "text-red-300 font-semibold text-sm mb-1",
                                                                children: "Erreur d'analyse"
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 671,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                "data-orchids-id": "src\\app\\page.tsx:672:22",
                                                                "data-orchids-name": "p",
                                                                className: "text-red-200/80 text-sm",
                                                                children: seqError
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 672,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 670,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 668,
                                                columnNumber: 19
                                            }, this),
                                            seqPrediction && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:678:18",
                                                "data-orchids-name": "div",
                                                className: "space-y-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:680:20",
                                                        "data-orchids-name": "div",
                                                        className: "rounded-2xl border-2 p-5 ".concat(seqPrediction.top.isHealthy ? "bg-emerald-950/60 border-emerald-500/50" : "bg-slate-900/60 border-indigo-500/40"),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                "data-orchids-id": "src\\app\\page.tsx:685:22",
                                                                "data-orchids-name": "div",
                                                                className: "flex items-start gap-4",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        "data-orchids-id": "src\\app\\page.tsx:686:24",
                                                                        "data-orchids-name": "div",
                                                                        className: "w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 bg-black/30 border border-white/10",
                                                                        children: seqPrediction.top.icon
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                        lineNumber: 686,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        "data-orchids-id": "src\\app\\page.tsx:689:24",
                                                                        "data-orchids-name": "div",
                                                                        className: "min-w-0 flex-1",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:690:26",
                                                                                "data-orchids-name": "div",
                                                                                className: "flex items-center gap-2 flex-wrap mb-1",
                                                                                children: [
                                                                                    seqPrediction.top.isHealthy ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                                                        "data-orchids-id": "src\\app\\page.tsx:692:32",
                                                                                        "data-orchids-name": "CheckCircle2",
                                                                                        className: "w-4 h-4 text-emerald-400 flex-shrink-0"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                        lineNumber: 692,
                                                                                        columnNumber: 33
                                                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                                                        "data-orchids-id": "src\\app\\page.tsx:693:32",
                                                                                        "data-orchids-name": "AlertTriangle",
                                                                                        className: "w-4 h-4 text-orange-400 flex-shrink-0"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                        lineNumber: 693,
                                                                                        columnNumber: 33
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        "data-orchids-id": "src\\app\\page.tsx:695:28",
                                                                                        "data-orchids-name": "span",
                                                                                        className: "text-xs font-bold uppercase tracking-wider ".concat(seqPrediction.top.isHealthy ? "text-emerald-400" : "text-orange-400"),
                                                                                        children: seqPrediction.top.isHealthy ? "Séquence saine" : "Pathogène détecté"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                        lineNumber: 695,
                                                                                        columnNumber: 29
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 690,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:699:26",
                                                                                "data-orchids-name": "p",
                                                                                className: "text-white font-bold text-xl leading-tight",
                                                                                children: seqPrediction.top.label
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 699,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:700:26",
                                                                                "data-orchids-name": "p",
                                                                                className: "text-white/40 text-xs italic mt-0.5",
                                                                                children: seqPrediction.top.labelEn
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 700,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:703:26",
                                                                                "data-orchids-name": "div",
                                                                                className: "flex items-center gap-2 mt-3",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        "data-orchids-id": "src\\app\\page.tsx:704:28",
                                                                                        "data-orchids-name": "div",
                                                                                        className: "flex-1 bg-black/30 rounded-full h-2",
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                            "data-orchids-id": "src\\app\\page.tsx:705:30",
                                                                                            "data-orchids-name": "div",
                                                                                            className: "h-2 rounded-full transition-all duration-700",
                                                                                            style: {
                                                                                                width: "".concat(Math.round(seqPrediction.top.score * 100), "%"),
                                                                                                backgroundColor: seqPrediction.top.color
                                                                                            }
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                            lineNumber: 705,
                                                                                            columnNumber: 31
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                        lineNumber: 704,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        "data-orchids-id": "src\\app\\page.tsx:713:28",
                                                                                        "data-orchids-name": "span",
                                                                                        className: "text-white font-bold text-sm w-12 text-right tabular-nums",
                                                                                        children: [
                                                                                            Math.round(seqPrediction.top.score * 100),
                                                                                            "%"
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                        lineNumber: 713,
                                                                                        columnNumber: 29
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 703,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:717:26",
                                                                                "data-orchids-name": "p",
                                                                                className: "text-white/30 text-xs mt-0.5",
                                                                                children: "Indice de confiance"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 717,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                        lineNumber: 689,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 685,
                                                                columnNumber: 23
                                                            }, this),
                                                            "seq_len" in seqPrediction && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                "data-orchids-id": "src\\app\\page.tsx:723:24",
                                                                "data-orchids-name": "div",
                                                                className: "mt-4 pt-4 border-t border-white/10 grid grid-cols-2 gap-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        "data-orchids-id": "src\\app\\page.tsx:724:26",
                                                                        "data-orchids-name": "div",
                                                                        className: "bg-black/20 rounded-xl p-3 text-center",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:725:28",
                                                                                "data-orchids-name": "p",
                                                                                className: "text-white font-bold text-lg",
                                                                                children: (_seq_len = seqPrediction.seq_len) !== null && _seq_len !== void 0 ? _seq_len : 0
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 725,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:726:28",
                                                                                "data-orchids-name": "p",
                                                                                className: "text-white/40 text-xs",
                                                                                children: "bases analysées"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 726,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                        lineNumber: 724,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        "data-orchids-id": "src\\app\\page.tsx:728:26",
                                                                        "data-orchids-name": "div",
                                                                        className: "bg-black/20 rounded-xl p-3 text-center",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:729:28",
                                                                                "data-orchids-name": "p",
                                                                                className: "text-white font-bold text-lg",
                                                                                children: (_num_sequences = seqPrediction.num_sequences) !== null && _num_sequences !== void 0 ? _num_sequences : 1
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 729,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:730:28",
                                                                                "data-orchids-name": "p",
                                                                                className: "text-white/40 text-xs",
                                                                                children: "séquence(s) FASTA"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 730,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                        lineNumber: 728,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 723,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 680,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:737:20",
                                                        "data-orchids-name": "div",
                                                        className: "bg-white/5 border border-white/10 rounded-2xl p-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                "data-orchids-id": "src\\app\\page.tsx:738:22",
                                                                "data-orchids-name": "p",
                                                                className: "text-xs font-bold text-white/50 uppercase tracking-wide mb-3",
                                                                children: "Toutes les classes — Probabilités"
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 738,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                "data-orchids-id": "src\\app\\page.tsx:739:22",
                                                                "data-orchids-name": "div",
                                                                className: "space-y-2.5",
                                                                children: seqPrediction.results.map((param, i)=>{
                                                                    let { id, label, score, color, icon } = param;
                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        "data-orchids-id": "src\\app\\page.tsx:741:26",
                                                                        "data-orchids-name": "div",
                                                                        className: "flex items-center gap-3",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:742:28",
                                                                                "data-orchids-name": "span",
                                                                                className: "text-base w-6 text-center flex-shrink-0",
                                                                                children: icon
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 742,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:743:28",
                                                                                "data-orchids-name": "span",
                                                                                className: "text-xs flex-1 truncate ".concat(i === 0 ? "text-white font-semibold" : "text-white/50"),
                                                                                children: label
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 743,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:744:28",
                                                                                "data-orchids-name": "div",
                                                                                className: "w-28 bg-black/30 rounded-full h-1.5 flex-shrink-0",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    "data-orchids-id": "src\\app\\page.tsx:745:30",
                                                                                    "data-orchids-name": "div",
                                                                                    className: "h-1.5 rounded-full",
                                                                                    style: {
                                                                                        width: "".concat(Math.round(score * 100), "%"),
                                                                                        backgroundColor: color
                                                                                    }
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                    lineNumber: 745,
                                                                                    columnNumber: 31
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 744,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                "data-orchids-id": "src\\app\\page.tsx:747:28",
                                                                                "data-orchids-name": "span",
                                                                                className: "text-xs w-10 text-right tabular-nums flex-shrink-0 ".concat(i === 0 ? "text-white font-bold" : "text-white/40"),
                                                                                children: [
                                                                                    Math.round(score * 100),
                                                                                    "%"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                lineNumber: 747,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, id, true, {
                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                        lineNumber: 741,
                                                                        columnNumber: 27
                                                                    }, this);
                                                                })
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 739,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 737,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:756:20",
                                                        "data-orchids-name": "div",
                                                        className: "flex flex-wrap items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                "data-orchids-id": "src\\app\\page.tsx:757:22",
                                                                "data-orchids-name": "span",
                                                                className: "text-xs px-2.5 py-1 rounded-full border font-medium bg-indigo-900/40 text-indigo-300 border-indigo-700/40",
                                                                children: "🧬 CNN 1D — T3 Oat (Triticeae Toolbox)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 757,
                                                                columnNumber: 23
                                                            }, this),
                                                            seqPrediction.demo_mode && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                "data-orchids-id": "src\\app\\page.tsx:761:24",
                                                                "data-orchids-name": "span",
                                                                className: "text-xs px-2.5 py-1 rounded-full border font-medium bg-amber-900/30 text-amber-400 border-amber-700/40",
                                                                children: "Mode démo — entraîner le modèle pour résultats réels"
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 761,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 756,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:767:20",
                                                        "data-orchids-name": "div",
                                                        className: "bg-amber-950/40 border border-amber-700/40 rounded-xl p-3 flex items-start gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {
                                                                "data-orchids-id": "src\\app\\page.tsx:768:22",
                                                                "data-orchids-name": "Shield",
                                                                className: "w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 768,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                "data-orchids-id": "src\\app\\page.tsx:769:22",
                                                                "data-orchids-name": "p",
                                                                className: "text-xs text-amber-200/80",
                                                                children: [
                                                                    "Outil d'aide à la décision. Confirmer tout diagnostic avec un phytopathologiste qualifié. Dataset T3 Oat — entraîner avec :",
                                                                    " ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                                        "data-orchids-id": "src\\app\\page.tsx:772:24",
                                                                        "data-orchids-name": "code",
                                                                        className: "text-amber-300",
                                                                        children: "cd model && python train_sequence_model.py --download_ncbi"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                        lineNumber: 772,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 769,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 767,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 678,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 658,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                lineNumber: 571,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                        lineNumber: 546,
                        columnNumber: 11
                    }, this),
                    activeTab === "history" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src\\app\\page.tsx:784:10",
                        "data-orchids-name": "div",
                        className: "space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\app\\page.tsx:785:12",
                                "data-orchids-name": "div",
                                className: "flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src\\app\\page.tsx:786:14",
                                        "data-orchids-name": "div",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                "data-orchids-id": "src\\app\\page.tsx:787:16",
                                                "data-orchids-name": "h2",
                                                className: "text-lg font-bold text-white",
                                                children: "Historique des analyses"
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 787,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                "data-orchids-id": "src\\app\\page.tsx:788:16",
                                                "data-orchids-name": "p",
                                                className: "text-white/50 text-sm",
                                                children: [
                                                    history.length,
                                                    " analyse",
                                                    history.length !== 1 ? "s" : "",
                                                    " sauvegardée",
                                                    history.length !== 1 ? "s" : ""
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 788,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 786,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "data-orchids-id": "src\\app\\page.tsx:790:14@fetchHistory",
                                        "data-orchids-name": "button",
                                        onClick: fetchHistory,
                                        disabled: histLoading,
                                        className: "flex items-center gap-2 px-3 py-2 bg-white/10 hover:bg-white/15 border border-white/10 rounded-xl text-sm text-white/70 transition-colors",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                "data-orchids-id": "src\\app\\page.tsx:795:16",
                                                "data-orchids-name": "RefreshCw",
                                                className: "w-4 h-4 ".concat(histLoading ? "animate-spin" : "")
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 795,
                                                columnNumber: 17
                                            }, this),
                                            "Actualiser"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 790,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                lineNumber: 785,
                                columnNumber: 13
                            }, this),
                            histError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\app\\page.tsx:801:14",
                                "data-orchids-name": "div",
                                className: "bg-red-950/40 border border-red-500/40 rounded-xl p-4 text-red-300 text-sm",
                                children: [
                                    "Erreur : ",
                                    histError
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                lineNumber: 801,
                                columnNumber: 15
                            }, this),
                            histLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\app\\page.tsx:807:14",
                                "data-orchids-name": "div",
                                className: "flex items-center justify-center py-16",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                    "data-orchids-id": "src\\app\\page.tsx:808:16",
                                    "data-orchids-name": "Loader2",
                                    className: "w-8 h-8 text-green-400 animate-spin"
                                }, void 0, false, {
                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                    lineNumber: 808,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                lineNumber: 807,
                                columnNumber: 15
                            }, this),
                            !histLoading && !histError && history.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\app\\page.tsx:813:14",
                                "data-orchids-name": "div",
                                className: "bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center text-center py-16 px-8",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$history$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__["History"], {
                                        "data-orchids-id": "src\\app\\page.tsx:814:16",
                                        "data-orchids-name": "History",
                                        className: "w-12 h-12 text-green-800 mb-4"
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 814,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src\\app\\page.tsx:815:16",
                                        "data-orchids-name": "p",
                                        className: "text-green-400 font-medium",
                                        children: "Aucune analyse pour le moment"
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 815,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src\\app\\page.tsx:816:16",
                                        "data-orchids-name": "p",
                                        className: "text-green-700 text-sm mt-1",
                                        children: "Vos analyses d'avoine apparaîtront ici automatiquement"
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 816,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "data-orchids-id": "src\\app\\page.tsx:817:16",
                                        "data-orchids-name": "button",
                                        onClick: ()=>setActiveTab("predict"),
                                        className: "mt-4 px-4 py-2 bg-green-700/50 hover:bg-green-600/50 text-green-300 rounded-xl text-sm transition-colors",
                                        children: "Analyser une image"
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 817,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                lineNumber: 813,
                                columnNumber: 15
                            }, this),
                            !histLoading && history.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\app\\page.tsx:827:14",
                                "data-orchids-name": "div",
                                className: "space-y-3",
                                children: history.map((item)=>{
                                    const isHealthy = item.is_healthy;
                                    const date = new Date(item.created_at);
                                    const dateStr = date.toLocaleDateString("fr-FR", {
                                        day: "2-digit",
                                        month: "short",
                                        year: "numeric"
                                    });
                                    const timeStr = date.toLocaleTimeString("fr-FR", {
                                        hour: "2-digit",
                                        minute: "2-digit"
                                    });
                                    const pct = Math.round(item.probability * 100);
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src\\app\\page.tsx:836:20@history",
                                        "data-orchids-name": "div",
                                        className: "bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:837:22@history",
                                                "data-orchids-name": "div",
                                                className: "w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ".concat(isHealthy ? "bg-emerald-900/50 border border-emerald-700/50" : "bg-red-950/50 border border-red-800/50"),
                                                children: isHealthy ? "🌿" : "⚠️"
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 837,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:843:22@history",
                                                "data-orchids-name": "div",
                                                className: "flex-1 min-w-0",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:844:24@history",
                                                        "data-orchids-name": "div",
                                                        className: "flex items-center gap-2 flex-wrap mb-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                "data-orchids-id": "src\\app\\page.tsx:845:26@history",
                                                                "data-orchids-name": "span",
                                                                className: "font-semibold text-white text-sm truncate",
                                                                children: item.disease_label
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 845,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                "data-orchids-id": "src\\app\\page.tsx:846:26@history",
                                                                "data-orchids-name": "span",
                                                                className: "text-xs px-2 py-0.5 rounded-full border font-medium ".concat(isHealthy ? "bg-emerald-900/50 border-emerald-600/50 text-emerald-300" : "bg-red-950/50 border-red-700/50 text-red-300"),
                                                                children: isHealthy ? "Sain" : "Malade"
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 846,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 844,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:854:24@history",
                                                        "data-orchids-name": "div",
                                                        className: "flex items-center gap-3 flex-wrap",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                "data-orchids-id": "src\\app\\page.tsx:855:26@history",
                                                                "data-orchids-name": "div",
                                                                className: "flex items-center gap-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        "data-orchids-id": "src\\app\\page.tsx:856:28@history",
                                                                        "data-orchids-name": "div",
                                                                        className: "w-20 bg-black/30 rounded-full h-1.5",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            "data-orchids-id": "src\\app\\page.tsx:857:30",
                                                                            "data-orchids-name": "div",
                                                                            className: "h-1.5 rounded-full",
                                                                            style: {
                                                                                width: "".concat(pct, "%"),
                                                                                backgroundColor: isHealthy ? "#16a34a" : "#dc2626"
                                                                            }
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                            lineNumber: 857,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                        lineNumber: 856,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        "data-orchids-id": "src\\app\\page.tsx:862:28@history",
                                                                        "data-orchids-name": "span",
                                                                        className: "text-xs text-white/60 tabular-nums",
                                                                        children: [
                                                                            pct,
                                                                            "%"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                        lineNumber: 862,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 855,
                                                                columnNumber: 27
                                                            }, this),
                                                            item.image_name && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                "data-orchids-id": "src\\app\\page.tsx:865:28",
                                                                "data-orchids-name": "span",
                                                                className: "text-xs text-white/30 truncate max-w-[120px]",
                                                                children: item.image_name
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 865,
                                                                columnNumber: 29
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 854,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 843,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:870:22@history",
                                                "data-orchids-name": "div",
                                                className: "flex flex-col items-end gap-2 flex-shrink-0",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:871:24@history",
                                                        "data-orchids-name": "div",
                                                        className: "text-right",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                "data-orchids-id": "src\\app\\page.tsx:872:26@history",
                                                                "data-orchids-name": "p",
                                                                className: "text-xs text-white/60",
                                                                children: dateStr
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 872,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                "data-orchids-id": "src\\app\\page.tsx:873:26@history",
                                                                "data-orchids-name": "p",
                                                                className: "text-xs text-white/30",
                                                                children: timeStr
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 873,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 871,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        "data-orchids-id": "src\\app\\page.tsx:875:24@history",
                                                        "data-orchids-name": "button",
                                                        onClick: ()=>deleteAnalysis(item.id),
                                                        disabled: deleting === item.id,
                                                        className: "w-7 h-7 flex items-center justify-center rounded-lg hover:bg-red-950/60 text-red-500/40 hover:text-red-400 transition-colors",
                                                        children: deleting === item.id ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                            "data-orchids-id": "src\\app\\page.tsx:881:30",
                                                            "data-orchids-name": "Loader2",
                                                            className: "w-3.5 h-3.5 animate-spin"
                                                        }, void 0, false, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 881,
                                                            columnNumber: 31
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                            "data-orchids-id": "src\\app\\page.tsx:882:30",
                                                            "data-orchids-name": "Trash2",
                                                            className: "w-3.5 h-3.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 882,
                                                            columnNumber: 31
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 875,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 870,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, item.id, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 836,
                                        columnNumber: 21
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                lineNumber: 827,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                        lineNumber: 784,
                        columnNumber: 11
                    }, this),
                    activeTab === "diseases" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src\\app\\page.tsx:896:10",
                        "data-orchids-name": "div",
                        className: "space-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\app\\page.tsx:897:12",
                                "data-orchids-name": "div",
                                className: "grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2 mb-4",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$src$2f$lib$2f$diseases$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DISEASE_CLASSES"].map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "data-orchids-id": "src\\app\\page.tsx:899:16@DISEASE_CLASSES",
                                        "data-orchids-name": "button",
                                        onClick: ()=>setExpandedDisease(expandedDisease === d.id ? null : d.id),
                                        className: "bg-white/5 hover:bg-white/10 border rounded-xl p-2.5 text-center transition-all ".concat(expandedDisease === d.id ? "border-green-500/60 bg-green-900/30" : "border-white/10"),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:906:18@DISEASE_CLASSES",
                                                "data-orchids-name": "div",
                                                className: "text-xl mb-1",
                                                children: d.icon
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 906,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                "data-orchids-id": "src\\app\\page.tsx:907:18@DISEASE_CLASSES",
                                                "data-orchids-name": "p",
                                                className: "text-white text-xs font-medium leading-tight",
                                                children: d.label
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 907,
                                                columnNumber: 19
                                            }, this),
                                            d.id !== "healthy" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                "data-orchids-id": "src\\app\\page.tsx:909:20@DISEASE_CLASSES",
                                                "data-orchids-name": "p",
                                                className: "text-green-400/70 text-xs mt-0.5",
                                                children: [
                                                    d.prevalence,
                                                    "%"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 909,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, d.id, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 899,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                lineNumber: 897,
                                columnNumber: 13
                            }, this),
                            __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$src$2f$lib$2f$diseases$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DISEASE_CLASSES"].map((disease)=>{
                                const isExp = expandedDisease === disease.id;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    "data-orchids-id": "src\\app\\page.tsx:918:16@DISEASE_CLASSES",
                                    "data-orchids-name": "div",
                                    className: "bg-white/5 border border-white/10 rounded-2xl overflow-hidden",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            "data-orchids-id": "src\\app\\page.tsx:919:18@DISEASE_CLASSES",
                                            "data-orchids-name": "button",
                                            className: "w-full px-5 py-4 flex items-center justify-between hover:bg-white/5 transition-colors",
                                            onClick: ()=>setExpandedDisease(isExp ? null : disease.id),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    "data-orchids-id": "src\\app\\page.tsx:923:20@DISEASE_CLASSES",
                                                    "data-orchids-name": "div",
                                                    className: "flex items-center gap-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            "data-orchids-id": "src\\app\\page.tsx:924:22@DISEASE_CLASSES",
                                                            "data-orchids-name": "span",
                                                            className: "text-2xl",
                                                            children: disease.icon
                                                        }, void 0, false, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 924,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            "data-orchids-id": "src\\app\\page.tsx:925:22@DISEASE_CLASSES",
                                                            "data-orchids-name": "div",
                                                            className: "text-left",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    "data-orchids-id": "src\\app\\page.tsx:926:24@DISEASE_CLASSES",
                                                                    "data-orchids-name": "div",
                                                                    className: "flex items-center gap-2 flex-wrap",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            "data-orchids-id": "src\\app\\page.tsx:927:26",
                                                                            "data-orchids-name": "span",
                                                                            className: "font-bold text-white",
                                                                            children: disease.label
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                            lineNumber: 927,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            "data-orchids-id": "src\\app\\page.tsx:928:26",
                                                                            "data-orchids-name": "span",
                                                                            className: "text-xs bg-white/10 text-white/60 px-2 py-0.5 rounded-full border border-white/10",
                                                                            children: disease.category
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                            lineNumber: 928,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        disease.id !== "healthy" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            "data-orchids-id": "src\\app\\page.tsx:932:28",
                                                                            "data-orchids-name": "span",
                                                                            className: "text-xs px-2 py-0.5 rounded-full border font-medium ".concat(disease.severity === "très élevée" ? "bg-red-900/40 text-red-300 border-red-700/40" : disease.severity === "élevée" ? "bg-orange-900/40 text-orange-300 border-orange-700/40" : "bg-yellow-900/40 text-yellow-300 border-yellow-700/40"),
                                                                            children: [
                                                                                "Sévérité ",
                                                                                disease.severity
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                            lineNumber: 932,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                    lineNumber: 926,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    "data-orchids-id": "src\\app\\page.tsx:941:24@DISEASE_CLASSES",
                                                                    "data-orchids-name": "p",
                                                                    className: "text-white/50 text-xs italic mt-0.5",
                                                                    children: disease.nameLatin
                                                                }, void 0, false, {
                                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                    lineNumber: 941,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 925,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                    lineNumber: 923,
                                                    columnNumber: 21
                                                }, this),
                                                isExp ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                    "data-orchids-id": "src\\app\\page.tsx:944:29@DISEASE_CLASSES",
                                                    "data-orchids-name": "ChevronUp",
                                                    className: "w-5 h-5 text-white/40"
                                                }, void 0, false, {
                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                    lineNumber: 944,
                                                    columnNumber: 30
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                    "data-orchids-id": "src\\app\\page.tsx:944:79@DISEASE_CLASSES",
                                                    "data-orchids-name": "ChevronDown",
                                                    className: "w-5 h-5 text-white/40"
                                                }, void 0, false, {
                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                    lineNumber: 944,
                                                    columnNumber: 168
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                            lineNumber: 919,
                                            columnNumber: 19
                                        }, this),
                                        isExp && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            "data-orchids-id": "src\\app\\page.tsx:948:20@DISEASE_CLASSES",
                                            "data-orchids-name": "div",
                                            className: "px-5 pb-5 border-t border-white/10 pt-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    "data-orchids-id": "src\\app\\page.tsx:949:22@DISEASE_CLASSES",
                                                    "data-orchids-name": "p",
                                                    className: "text-white/80 text-sm mb-4",
                                                    children: disease.description
                                                }, void 0, false, {
                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                    lineNumber: 949,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    "data-orchids-id": "src\\app\\page.tsx:950:22@DISEASE_CLASSES",
                                                    "data-orchids-name": "div",
                                                    className: "grid grid-cols-1 md:grid-cols-3 gap-4",
                                                    children: [
                                                        disease.symptoms.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            "data-orchids-id": "src\\app\\page.tsx:952:26",
                                                            "data-orchids-name": "div",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    "data-orchids-id": "src\\app\\page.tsx:953:28",
                                                                    "data-orchids-name": "h4",
                                                                    className: "text-xs font-bold text-white/50 uppercase tracking-wide mb-2",
                                                                    children: "Symptômes"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                    lineNumber: 953,
                                                                    columnNumber: 29
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                    "data-orchids-id": "src\\app\\page.tsx:954:28",
                                                                    "data-orchids-name": "ul",
                                                                    className: "space-y-1.5",
                                                                    children: disease.symptoms.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                            "data-orchids-id": "src\\app\\page.tsx:956:32",
                                                                            "data-orchids-name": "li",
                                                                            className: "text-xs text-white/70 flex items-start gap-1.5",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    "data-orchids-id": "src\\app\\page.tsx:957:34",
                                                                                    "data-orchids-name": "span",
                                                                                    className: "text-orange-400 mt-0.5 flex-shrink-0",
                                                                                    children: "•"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                    lineNumber: 957,
                                                                                    columnNumber: 35
                                                                                }, this),
                                                                                s
                                                                            ]
                                                                        }, i, true, {
                                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                            lineNumber: 956,
                                                                            columnNumber: 33
                                                                        }, this))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                    lineNumber: 954,
                                                                    columnNumber: 29
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 952,
                                                            columnNumber: 27
                                                        }, this),
                                                        disease.visualCues.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            "data-orchids-id": "src\\app\\page.tsx:964:26",
                                                            "data-orchids-name": "div",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    "data-orchids-id": "src\\app\\page.tsx:965:28",
                                                                    "data-orchids-name": "h4",
                                                                    className: "text-xs font-bold text-white/50 uppercase tracking-wide mb-2",
                                                                    children: "Indices visuels"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                    lineNumber: 965,
                                                                    columnNumber: 29
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                    "data-orchids-id": "src\\app\\page.tsx:966:28",
                                                                    "data-orchids-name": "ul",
                                                                    className: "space-y-1.5",
                                                                    children: disease.visualCues.map((v, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                            "data-orchids-id": "src\\app\\page.tsx:968:32",
                                                                            "data-orchids-name": "li",
                                                                            className: "text-xs text-white/70 flex items-start gap-1.5",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    "data-orchids-id": "src\\app\\page.tsx:969:34",
                                                                                    "data-orchids-name": "span",
                                                                                    className: "text-cyan-400 mt-0.5 flex-shrink-0",
                                                                                    children: "▸"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                    lineNumber: 969,
                                                                                    columnNumber: 35
                                                                                }, this),
                                                                                v
                                                                            ]
                                                                        }, i, true, {
                                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                            lineNumber: 968,
                                                                            columnNumber: 33
                                                                        }, this))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                    lineNumber: 966,
                                                                    columnNumber: 29
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 964,
                                                            columnNumber: 27
                                                        }, this),
                                                        disease.treatment.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            "data-orchids-id": "src\\app\\page.tsx:976:26",
                                                            "data-orchids-name": "div",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    "data-orchids-id": "src\\app\\page.tsx:977:28",
                                                                    "data-orchids-name": "h4",
                                                                    className: "text-xs font-bold text-white/50 uppercase tracking-wide mb-2",
                                                                    children: "Traitement"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                    lineNumber: 977,
                                                                    columnNumber: 29
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                    "data-orchids-id": "src\\app\\page.tsx:978:28",
                                                                    "data-orchids-name": "ul",
                                                                    className: "space-y-1.5",
                                                                    children: disease.treatment.map((t, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                            "data-orchids-id": "src\\app\\page.tsx:980:32",
                                                                            "data-orchids-name": "li",
                                                                            className: "text-xs text-white/70 flex items-start gap-1.5",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    "data-orchids-id": "src\\app\\page.tsx:981:34",
                                                                                    "data-orchids-name": "span",
                                                                                    className: "text-green-400 mt-0.5 flex-shrink-0",
                                                                                    children: "✓"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                                    lineNumber: 981,
                                                                                    columnNumber: 35
                                                                                }, this),
                                                                                t
                                                                            ]
                                                                        }, i, true, {
                                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                            lineNumber: 980,
                                                                            columnNumber: 33
                                                                        }, this))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                    lineNumber: 978,
                                                                    columnNumber: 29
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 976,
                                                            columnNumber: 27
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                    lineNumber: 950,
                                                    columnNumber: 23
                                                }, this),
                                                disease.favorableConditions.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    "data-orchids-id": "src\\app\\page.tsx:989:24",
                                                    "data-orchids-name": "div",
                                                    className: "mt-4 pt-4 border-t border-white/10",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                            "data-orchids-id": "src\\app\\page.tsx:990:26",
                                                            "data-orchids-name": "h4",
                                                            className: "text-xs font-bold text-white/50 uppercase tracking-wide mb-2",
                                                            children: "Conditions favorables"
                                                        }, void 0, false, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 990,
                                                            columnNumber: 27
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            "data-orchids-id": "src\\app\\page.tsx:991:26",
                                                            "data-orchids-name": "div",
                                                            className: "flex flex-wrap gap-2",
                                                            children: disease.favorableConditions.map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    "data-orchids-id": "src\\app\\page.tsx:993:30",
                                                                    "data-orchids-name": "span",
                                                                    className: "text-xs bg-blue-900/30 text-blue-300 border border-blue-800/40 px-2.5 py-1 rounded-full",
                                                                    children: c
                                                                }, i, false, {
                                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                    lineNumber: 993,
                                                                    columnNumber: 31
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 991,
                                                            columnNumber: 27
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                    lineNumber: 989,
                                                    columnNumber: 25
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                            lineNumber: 948,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, disease.id, true, {
                                    fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                    lineNumber: 918,
                                    columnNumber: 17
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                        lineNumber: 896,
                        columnNumber: 11
                    }, this),
                    activeTab === "datasets" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-orchids-id": "src\\app\\page.tsx:1008:10",
                        "data-orchids-name": "div",
                        className: "space-y-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\app\\page.tsx:1011:12",
                                "data-orchids-name": "div",
                                className: "bg-white/5 border border-white/10 rounded-2xl p-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        "data-orchids-id": "src\\app\\page.tsx:1012:14",
                                        "data-orchids-name": "h2",
                                        className: "text-lg font-bold text-white mb-2 flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"], {
                                                "data-orchids-id": "src\\app\\page.tsx:1013:16",
                                                "data-orchids-name": "Database",
                                                className: "w-5 h-5 text-green-400"
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 1013,
                                                columnNumber: 17
                                            }, this),
                                            "Datasets — Source d'entraînement & extensions recommandées"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 1012,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-orchids-id": "src\\app\\page.tsx:1016:14",
                                        "data-orchids-name": "p",
                                        className: "text-white/70 text-sm",
                                        children: [
                                            "Le dataset marqué ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "data-orchids-id": "src\\app\\page.tsx:1017:34",
                                                "data-orchids-name": "span",
                                                className: "text-emerald-300 font-semibold",
                                                children: "UTILISÉ ★"
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 1017,
                                                columnNumber: 35
                                            }, this),
                                            " est la source effective du modèle AvenAI (86.67% val acc). Les autres sont recommandés pour améliorer ou fine-tuner le modèle."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 1016,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                lineNumber: 1011,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\app\\page.tsx:1023:12",
                                "data-orchids-name": "div",
                                className: "space-y-3",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$src$2f$lib$2f$diseases$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["REAL_DATASETS"].map((ds)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src\\app\\page.tsx:1025:16@REAL_DATASETS",
                                        "data-orchids-name": "div",
                                        className: "rounded-2xl p-5 border ".concat(ds.used ? "bg-emerald-950/30 border-emerald-700/40" : "bg-white/5 border-white/10"),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:1033:18@REAL_DATASETS",
                                                "data-orchids-name": "div",
                                                className: "flex items-start justify-between gap-3 mb-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:1034:20@REAL_DATASETS",
                                                        "data-orchids-name": "div",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                "data-orchids-id": "src\\app\\page.tsx:1035:22@REAL_DATASETS",
                                                                "data-orchids-name": "div",
                                                                className: "flex items-center gap-2 flex-wrap mb-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        "data-orchids-id": "src\\app\\page.tsx:1036:24@REAL_DATASETS",
                                                                        "data-orchids-name": "h3",
                                                                        className: "font-bold text-white",
                                                                        children: ds.name
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                        lineNumber: 1036,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        "data-orchids-id": "src\\app\\page.tsx:1037:24@REAL_DATASETS",
                                                                        "data-orchids-name": "span",
                                                                        className: "text-xs px-2 py-0.5 rounded-full border font-bold ".concat(ds.badgeColor),
                                                                        children: ds.badge
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                        lineNumber: 1037,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        "data-orchids-id": "src\\app\\page.tsx:1040:24@REAL_DATASETS",
                                                                        "data-orchids-name": "span",
                                                                        className: "text-xs text-white/40",
                                                                        children: ds.license
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                        lineNumber: 1040,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 1035,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                "data-orchids-id": "src\\app\\page.tsx:1042:22@REAL_DATASETS",
                                                                "data-orchids-name": "p",
                                                                className: "text-white/50 text-xs",
                                                                children: [
                                                                    ds.source,
                                                                    " — ",
                                                                    ds.year
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 1042,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 1034,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:1044:20@REAL_DATASETS",
                                                        "data-orchids-name": "div",
                                                        className: "text-right flex-shrink-0",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                "data-orchids-id": "src\\app\\page.tsx:1045:22@REAL_DATASETS",
                                                                "data-orchids-name": "div",
                                                                className: "text-2xl font-bold text-white",
                                                                children: ds.images.toLocaleString()
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 1045,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                "data-orchids-id": "src\\app\\page.tsx:1046:22@REAL_DATASETS",
                                                                "data-orchids-name": "div",
                                                                className: "text-xs text-white/40",
                                                                children: "images"
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 1046,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 1044,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 1033,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                "data-orchids-id": "src\\app\\page.tsx:1050:18@REAL_DATASETS",
                                                "data-orchids-name": "p",
                                                className: "text-white/70 text-sm mb-3",
                                                children: ds.note
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 1050,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:1053:18@REAL_DATASETS",
                                                "data-orchids-name": "div",
                                                className: "flex flex-wrap gap-1.5 mb-3",
                                                children: ds.classes.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        "data-orchids-id": "src\\app\\page.tsx:1055:22@REAL_DATASETS",
                                                        "data-orchids-name": "span",
                                                        className: "text-xs px-2 py-0.5 rounded-full border ".concat(ds.used ? "bg-emerald-900/40 text-emerald-300 border-emerald-700/40" : "bg-green-900/30 text-green-300 border-green-800/40"),
                                                        children: c
                                                    }, c, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 1055,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 1053,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                "data-orchids-id": "src\\app\\page.tsx:1069:18@REAL_DATASETS",
                                                "data-orchids-name": "p",
                                                className: "text-xs text-white/40 mb-3",
                                                children: [
                                                    "Format : ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        "data-orchids-id": "src\\app\\page.tsx:1070:29@REAL_DATASETS",
                                                        "data-orchids-name": "span",
                                                        className: "text-white/60",
                                                        children: ds.format
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 1070,
                                                        columnNumber: 30
                                                    }, this),
                                                    " · ",
                                                    "Annotation : ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        "data-orchids-id": "src\\app\\page.tsx:1071:40@REAL_DATASETS",
                                                        "data-orchids-name": "span",
                                                        className: "text-white/60",
                                                        children: ds.annotation
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 1071,
                                                        columnNumber: 41
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 1069,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:1075:18@REAL_DATASETS",
                                                "data-orchids-name": "div",
                                                className: "flex flex-wrap gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        "data-orchids-id": "src\\app\\page.tsx:1076:20@REAL_DATASETS",
                                                        "data-orchids-name": "a",
                                                        href: ds.url,
                                                        target: "_blank",
                                                        rel: "noopener noreferrer",
                                                        className: "inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 border border-blue-800/40 hover:border-blue-600/60 bg-blue-950/30 hover:bg-blue-900/30 px-3 py-1.5 rounded-lg transition-colors font-medium",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                                                "data-orchids-id": "src\\app\\page.tsx:1082:22@REAL_DATASETS",
                                                                "data-orchids-name": "ExternalLink",
                                                                className: "w-3.5 h-3.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 1082,
                                                                columnNumber: 23
                                                            }, this),
                                                            ds.url.includes("huggingface") ? "HuggingFace" : ds.url.includes("zenodo") || ds.url.includes("doi.org") ? "Zenodo (DOI)" : ds.url.includes("mendeley") ? "Mendeley Data" : ds.url.includes("github") ? "GitHub" : ds.url.includes("jrc.ec") ? "JRC Europa" : "Télécharger"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 1076,
                                                        columnNumber: 21
                                                    }, this),
                                                    ds.urlKaggle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        "data-orchids-id": "src\\app\\page.tsx:1090:22@REAL_DATASETS",
                                                        "data-orchids-name": "a",
                                                        href: ds.urlKaggle,
                                                        target: "_blank",
                                                        rel: "noopener noreferrer",
                                                        className: "inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 border border-cyan-800/40 hover:border-cyan-600/60 bg-cyan-950/30 hover:bg-cyan-900/30 px-3 py-1.5 rounded-lg transition-colors font-medium",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                                                "data-orchids-id": "src\\app\\page.tsx:1096:24@REAL_DATASETS",
                                                                "data-orchids-name": "ExternalLink",
                                                                className: "w-3.5 h-3.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 1096,
                                                                columnNumber: 25
                                                            }, this),
                                                            "Miroir Kaggle"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 1090,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 1075,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, ds.id, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 1025,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                lineNumber: 1023,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-orchids-id": "src\\app\\page.tsx:1106:12",
                                "data-orchids-name": "div",
                                className: "bg-white/5 border border-white/10 rounded-2xl p-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        "data-orchids-id": "src\\app\\page.tsx:1107:14",
                                        "data-orchids-name": "h2",
                                        className: "text-lg font-bold text-white mb-4 flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flask$2d$conical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FlaskConical$3e$__["FlaskConical"], {
                                                "data-orchids-id": "src\\app\\page.tsx:1108:16",
                                                "data-orchids-name": "FlaskConical",
                                                className: "w-5 h-5 text-purple-400"
                                            }, void 0, false, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 1108,
                                                columnNumber: 17
                                            }, this),
                                            "Pipeline d'entraînement utilisé"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 1107,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-orchids-id": "src\\app\\page.tsx:1111:14",
                                        "data-orchids-name": "div",
                                        className: "space-y-3",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$src$2f$lib$2f$diseases$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TRAINING_PIPELINE"].map((step)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                "data-orchids-id": "src\\app\\page.tsx:1113:18@TRAINING_PIPELINE",
                                                "data-orchids-name": "div",
                                                className: "flex items-start gap-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:1114:20@TRAINING_PIPELINE",
                                                        "data-orchids-name": "div",
                                                        className: "w-8 h-8 bg-purple-900/50 border border-purple-700/40 rounded-xl flex items-center justify-center flex-shrink-0",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            "data-orchids-id": "src\\app\\page.tsx:1115:22@TRAINING_PIPELINE",
                                                            "data-orchids-name": "span",
                                                            className: "text-sm",
                                                            children: step.icon
                                                        }, void 0, false, {
                                                            fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                            lineNumber: 1115,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 1114,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        "data-orchids-id": "src\\app\\page.tsx:1117:20@TRAINING_PIPELINE",
                                                        "data-orchids-name": "div",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                "data-orchids-id": "src\\app\\page.tsx:1118:22@TRAINING_PIPELINE",
                                                                "data-orchids-name": "p",
                                                                className: "text-white font-semibold text-sm",
                                                                children: [
                                                                    step.step,
                                                                    ". ",
                                                                    step.title
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 1118,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                "data-orchids-id": "src\\app\\page.tsx:1119:22@TRAINING_PIPELINE",
                                                                "data-orchids-name": "p",
                                                                className: "text-white/60 text-xs mt-0.5",
                                                                children: step.desc
                                                            }, void 0, false, {
                                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                                lineNumber: 1119,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                        lineNumber: 1117,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, step.step, true, {
                                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                                lineNumber: 1113,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                        lineNumber: 1111,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                                lineNumber: 1106,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                        lineNumber: 1008,
                        columnNumber: 11
                    }, this),
                    activeTab === "metrics" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$orchids$2d$projects$2f$tomato$2d$pinniped$2f$src$2f$components$2f$MetricsTab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        "data-orchids-id": "src\\app\\page.tsx:1129:36",
                        "data-orchids-name": "MetricsTab"
                    }, void 0, false, {
                        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                        lineNumber: 1129,
                        columnNumber: 37
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
                lineNumber: 240,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/orchids-projects/tomato-pinniped/src/app/page.tsx",
        lineNumber: 199,
        columnNumber: 5
    }, this);
}
_s(Home, "BnwqLhwcZZX6MJOuyMyhNd2vh64=");
_c = Home;
var _c;
__turbopack_context__.k.register(_c, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=orchids-projects_tomato-pinniped_src_f4d98087._.js.map