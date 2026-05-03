"use client";

import { useEffect, useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, BarChart, Bar, Cell,
} from "recharts";
import {
  Brain, Database, FlaskConical, BookOpen, ExternalLink,
  TrendingUp, Layers, Cpu, CheckCircle2, Loader2,
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────────────
type DatasetStat = { class_id: string; label: string; train: number; val: number };
type ModelInfo   = {
  architecture: string; parameters: string; inputSize: number;
  optimizer: string; scheduler: string; augmentation: string[];
  transferLearning: string; framework: string;
  bestValAcc: number; epochs: number;
};
type MetricsData = {
  training: {
    history: {
      train_loss: number[]; train_acc: number[];
      val_loss: number[];   val_acc: number[];
    };
    best_val_acc: number;
    class_names: string[];
    model_name: string;
    epochs_trained: number;
  } | null;
  datasetStats: DatasetStat[];
  modelInfo: ModelInfo;
};

// ── Couleurs par classe ────────────────────────────────────────────────────────
const CLASS_COLORS: Record<string, string> = {
  crown_rust:     "#d97706",
  stem_rust:      "#dc2626",
  powdery_mildew: "#9ca3af",
  fusarium:       "#7c3aed",
  septoria:       "#0891b2",
  ergot:          "#1d4ed8",
  healthy:        "#16a34a",
};

// ── Composant KPI ──────────────────────────────────────────────────────────────
function KPICard({
  icon: Icon, label, value, sub, color,
}: {
  icon: React.ElementType; label: string; value: string; sub?: string; color: string;
}) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col gap-2">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <p className="text-2xl font-bold text-white">{value}</p>
        <p className="text-xs font-semibold text-white/60 uppercase tracking-wide mt-0.5">{label}</p>
        {sub && <p className="text-xs text-white/40 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

// ── Tooltip custom ─────────────────────────────────────────────────────────────
function ChartTooltip({ active, payload, label }: {
  active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: number;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#0a1a0b]/95 border border-white/10 rounded-xl px-3 py-2 text-xs shadow-xl">
      <p className="text-white/50 mb-1">Époque {label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: <span className="font-bold">{(p.value * 100).toFixed(1)}%</span>
        </p>
      ))}
    </div>
  );
}

function LossTooltip({ active, payload, label }: {
  active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: number;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#0a1a0b]/95 border border-white/10 rounded-xl px-3 py-2 text-xs shadow-xl">
      <p className="text-white/50 mb-1">Époque {label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: <span className="font-bold">{p.value.toFixed(4)}</span>
        </p>
      ))}
    </div>
  );
}

// ── Résumé de recherche ────────────────────────────────────────────────────────
function AbstractSection() {
  return (
    <div className="bg-gradient-to-br from-[#0a1a0b] to-[#0d1f10] border border-green-900/50 rounded-2xl p-6">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-green-800/60 rounded-xl flex items-center justify-center flex-shrink-0">
          <BookOpen className="w-5 h-5 text-green-300" />
        </div>
        <div>
          <p className="text-xs font-bold text-green-400 uppercase tracking-widest mb-1">Résumé — Mémoire de Master</p>
          <h2 className="text-xl font-bold text-white mb-3 leading-tight">
            AvenAI : Système de détection automatique des maladies fongiques de l&apos;avoine par apprentissage profond
          </h2>
          <p className="text-sm text-white/70 leading-relaxed mb-3">
            Ce travail présente le développement d&apos;un système de diagnostic phytosanitaire basé sur
            l&apos;intelligence artificielle pour la détection des maladies fongiques de l&apos;avoine
            (<em>Avena sativa</em>). Le modèle EfficientNet-B3, pré-entraîné sur ImageNet puis fine-tuné par
            transfer learning sur 3 731 images issues du dataset PlantVillage, permet de classifier
            7 pathologies : Rouille Couronnée, Rouille des Tiges, Oïdium, Fusariose des Épis,
            Septoriose Foliaire, Ergot et état sain.
          </p>
          <p className="text-sm text-white/70 leading-relaxed mb-3">
            Une stratégie d&apos;ensemble innovante combine EfficientNet-B3 (60%) avec le modèle multimodal
            CLIP ViT-Large/14 (OpenAI, 40%) pour les prédictions à faible confiance (&lt;70%),
            améliorant la robustesse du diagnostic sur des images de terrain non vues durant l&apos;entraînement.
          </p>
          <div className="flex flex-wrap gap-3 mt-4">
            {[
              { k: "Mots-clés", v: "Deep Learning, Transfer Learning, EfficientNet-B3, CLIP, Vision par Ordinateur, Phytopathologie, Avoine" },
            ].map(({ k, v }) => (
              <div key={k}>
                <span className="text-xs font-bold text-green-400">{k} : </span>
                <span className="text-xs text-white/60 italic">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Images générées par le script d'entraînement ───────────────────────────────
function TrainingImages() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
        <h3 className="font-bold text-white mb-3 flex items-center gap-2 text-sm">
          <TrendingUp className="w-4 h-4 text-green-400" />
          Courbes d&apos;entraînement — générées par PyTorch
        </h3>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/api/model-images/training_curves.png"
          alt="Courbes d'entraînement EfficientNet-B3"
          className="w-full rounded-xl border border-white/10 bg-black/20"
          loading="lazy"
        />
        <p className="text-xs text-white/30 mt-2 text-center">
          Accuracy &amp; Loss — 30 époques · EfficientNet-B3 · AdamW + CosineAnnealingLR
        </p>
      </div>
      <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
        <h3 className="font-bold text-white mb-3 flex items-center gap-2 text-sm">
          <Layers className="w-4 h-4 text-purple-400" />
          Matrice de confusion — validation (7 classes)
        </h3>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/api/model-images/confusion_matrix.png"
          alt="Matrice de confusion AvenAI"
          className="w-full rounded-xl border border-white/10 bg-black/20"
          loading="lazy"
        />
        <p className="text-xs text-white/30 mt-2 text-center">
          Matrice de confusion sur le jeu de validation — Meilleure val. acc. : 86.67%
        </p>
      </div>
    </div>
  );
}

// ── Composant principal ────────────────────────────────────────────────────────
export default function MetricsTab() {
  const [data, setData]       = useState<MetricsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/metrics")
      .then((r) => r.json())
      .then((d) => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="w-8 h-8 text-green-400 animate-spin" />
      </div>
    );
  }

  if (!data) {
    return (
      <p className="text-white/50 text-center py-12">Impossible de charger les métriques.</p>
    );
  }

  const { training, datasetStats, modelInfo } = data;

  // Préparer les données pour recharts
  const epochCount = training ? training.epochs_trained : 30;
  const accData = Array.from({ length: epochCount }, (_, i) => ({
    epoch: i + 1,
    "Précision entraînement": training?.history.train_acc[i] ?? 0,
    "Précision validation":   training?.history.val_acc[i]   ?? 0,
  }));
  const lossData = Array.from({ length: epochCount }, (_, i) => ({
    epoch: i + 1,
    "Loss entraînement": training?.history.train_loss[i] ?? 0,
    "Loss validation":   training?.history.val_loss[i]   ?? 0,
  }));

  const totalTrain = datasetStats.reduce((s, d) => s + d.train, 0);
  const totalVal   = datasetStats.reduce((s, d) => s + d.val,   0);
  const total      = totalTrain + totalVal;

  const bestAcc    = (modelInfo.bestValAcc * 100).toFixed(2);

  return (
    <div className="space-y-8">

      {/* ── Résumé de recherche ──────────────────────────────────────────────── */}
      <AbstractSection />

      {/* ── KPI ─────────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard icon={TrendingUp}   label="Précision validation" value={`${bestAcc}%`}
          sub="Meilleure époque" color="bg-green-700" />
        <KPICard icon={Brain}        label="Modèle"  value="EfficientNet-B3"
          sub={`${modelInfo.parameters} paramètres`} color="bg-purple-700" />
        <KPICard icon={Database}     label="Images"  value={total.toLocaleString()}
          sub={`Train ${totalTrain} · Val ${totalVal}`} color="bg-blue-700" />
        <KPICard icon={FlaskConical} label="Époques" value={`${modelInfo.epochs}`}
          sub={`Optimiseur ${modelInfo.optimizer}`} color="bg-amber-700" />
      </div>

      {/* ── Courbes d'entraînement ────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Accuracy */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <h3 className="font-bold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-400" />
            Courbes de précision
          </h3>
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={accData} margin={{ top: 4, right: 8, bottom: 4, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="epoch" tick={{ fontSize: 10, fill: "#ffffff50" }}
                label={{ value: "Époque", position: "insideBottom", offset: -2, fontSize: 10, fill: "#ffffff40" }} />
              <YAxis tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
                tick={{ fontSize: 10, fill: "#ffffff50" }} domain={[0.3, 1]} />
              <Tooltip content={<ChartTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11, color: "#ffffff80" }} />
              <Line type="monotone" dataKey="Précision entraînement"
                stroke="#4ade80" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="Précision validation"
                stroke="#60a5fa" strokeWidth={2} dot={false}
                strokeDasharray="5 3" />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-xs text-white/30 mt-2 text-center">
            Meilleure val. acc. : <span className="text-green-400 font-bold">{bestAcc}%</span> (époque {
              training
                ? training.history.val_acc.indexOf(Math.max(...training.history.val_acc)) + 1
                : "22"
            })
          </p>
        </div>

        {/* Loss */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <h3 className="font-bold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-orange-400" />
            Courbes de perte
          </h3>
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={lossData} margin={{ top: 4, right: 8, bottom: 4, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="epoch" tick={{ fontSize: 10, fill: "#ffffff50" }}
                label={{ value: "Époque", position: "insideBottom", offset: -2, fontSize: 10, fill: "#ffffff40" }} />
              <YAxis tick={{ fontSize: 10, fill: "#ffffff50" }} />
              <Tooltip content={<LossTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11, color: "#ffffff80" }} />
              <Line type="monotone" dataKey="Loss entraînement"
                stroke="#fb923c" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="Loss validation"
                stroke="#c084fc" strokeWidth={2} dot={false}
                strokeDasharray="5 3" />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-xs text-white/30 mt-2 text-center">
            Entropie croisée catégorielle · Réduction convergente sur {modelInfo.epochs} époques
          </p>
        </div>
      </div>

      {/* ── Images réelles d'entraînement (PyTorch) ──────────────────────── */}
      <TrainingImages />

      {/* ── Distribution dataset ──────────────────────────────────────────── */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
        <h3 className="font-bold text-white mb-4 flex items-center gap-2">
          <Database className="w-4 h-4 text-blue-400" />
          Distribution du dataset — {total.toLocaleString()} images · 7 classes
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={datasetStats} margin={{ top: 4, right: 8, bottom: 30, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="label" tick={{ fontSize: 9, fill: "#ffffff60" }} angle={-35} textAnchor="end" interval={0} />
              <YAxis tick={{ fontSize: 10, fill: "#ffffff50" }} />
              <Tooltip
                contentStyle={{ background: "#0a1a0b", border: "1px solid #ffffff20", borderRadius: 12, fontSize: 11 }}
                itemStyle={{ color: "#fff" }}
              />
              <Legend wrapperStyle={{ fontSize: 11, color: "#ffffff80" }} />
              <Bar dataKey="train" name="Entraînement" stackId="a" radius={[0, 0, 0, 0]}>
                {datasetStats.map((d) => (
                  <Cell key={d.class_id} fill={CLASS_COLORS[d.class_id] ?? "#888"} fillOpacity={0.85} />
                ))}
              </Bar>
              <Bar dataKey="val" name="Validation" stackId="a" fill="#ffffff20" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>

          <div className="space-y-2">
            {datasetStats.map((d) => {
              const pct = Math.round(((d.train + d.val) / total) * 100);
              return (
                <div key={d.class_id} className="flex items-center gap-3">
                  <span
                    className="w-3 h-3 rounded-sm flex-shrink-0"
                    style={{ background: CLASS_COLORS[d.class_id] ?? "#888" }}
                  />
                  <span className="text-xs text-white/70 flex-1">{d.label}</span>
                  <span className="text-xs text-white/40 tabular-nums">{d.train + d.val}</span>
                  <div className="w-20 bg-white/10 rounded-full h-1.5">
                    <div className="h-1.5 rounded-full" style={{
                      width: `${pct}%`,
                      background: CLASS_COLORS[d.class_id] ?? "#888",
                    }} />
                  </div>
                  <span className="text-xs text-white/40 tabular-nums w-8">{pct}%</span>
                </div>
              );
            })}
            <p className="text-xs text-white/30 pt-2 border-t border-white/10">
              Split entraînement/validation · Source : PlantVillage (HuggingFace)
            </p>
          </div>
        </div>
      </div>

      {/* ── Architecture & Méthodologie ────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <h3 className="font-bold text-white mb-4 flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-400" />
            Architecture — EfficientNet-B3
          </h3>
          <div className="space-y-3">
            {[
              { step: "1", title: "Entrée", desc: `Image RGB 224×224px — normalisation ImageNet (μ=[0.485,0.456,0.406], σ=[0.229,0.224,0.225])` },
              { step: "2", title: "Backbone MBConv", desc: "EfficientNet-B3 pré-entraîné ImageNet — extraction de features visuelles profondes (12M params)" },
              { step: "3", title: "Global Average Pooling", desc: "Réduction spatiale → vecteur de 1536 features" },
              { step: "4", title: "Tête de classification", desc: "Dropout(0.3) → Linear(1536→7) → Softmax — 7 classes pathologiques" },
              { step: "5", title: "Sortie", desc: "Vecteur de probabilités [crown_rust, ergot, fusarium, healthy, mildew, septoria, stem_rust]" },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-3">
                <div className="w-7 h-7 bg-purple-900/60 border border-purple-700/40 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold text-purple-300">
                  {s.step}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{s.title}</p>
                  <p className="text-xs text-white/50 mt-0.5 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <h3 className="font-bold text-white mb-4 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            Paramètres d&apos;entraînement
          </h3>
          <div className="space-y-2.5">
            {[
              ["Optimiseur",        modelInfo.optimizer, "#60a5fa"],
              ["Scheduler LR",      modelInfo.scheduler, "#60a5fa"],
              ["Transfer learning", modelInfo.transferLearning, "#4ade80"],
              ["Framework",         modelInfo.framework, "#4ade80"],
              ["Taille d'entrée",   `${modelInfo.inputSize}×${modelInfo.inputSize}px`, "#c084fc"],
              ["Fonction de perte", "CrossEntropyLoss", "#c084fc"],
              ["Époques",           String(modelInfo.epochs), "#fb923c"],
              ["Meilleure val. acc.", `${bestAcc}%`, "#fb923c"],
            ].map(([k, v, c]) => (
              <div key={k} className="flex items-center justify-between gap-2">
                <span className="text-xs text-white/50">{k}</span>
                <span className="text-xs font-semibold" style={{ color: c }}>{v}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-white/10">
            <p className="text-xs text-white/40 mb-2">Augmentation de données</p>
            <div className="flex flex-wrap gap-1.5">
              {modelInfo.augmentation.map((a) => (
                <span key={a} className="text-xs bg-white/5 border border-white/10 text-white/60 px-2 py-0.5 rounded-full">
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Ensemble model description ────────────────────────────────────── */}
      <div className="bg-gradient-to-r from-purple-950/40 to-blue-950/40 border border-purple-700/30 rounded-2xl p-5">
        <h3 className="font-bold text-white mb-3 flex items-center gap-2">
          <Brain className="w-4 h-4 text-purple-400" />
          Système d&apos;ensemble — EfficientNet-B3 + CLIP ViT-Large
        </h3>
        <p className="text-sm text-white/70 mb-4">
          Pour maximiser la robustesse, AvenAI utilise un système à deux niveaux : lorsque la confiance du
          modèle EfficientNet-B3 est inférieure à <span className="text-white font-medium">70%</span>,
          un modèle complémentaire CLIP ViT-Large (OpenAI / HuggingFace) est appelé et les scores
          sont fusionnés par <span className="text-white font-medium">moyenne pondérée (60% / 40%)</span>.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              label: "Conf. ≥ 70%",
              desc:  "EfficientNet-B3 seul",
              badge: "Rapide · Précis",
              bg:    "bg-green-900/40 border-green-700/30",
              col:   "text-green-300",
            },
            {
              label: "Conf. < 70%",
              desc:  "Ensemble EfficientNet + CLIP",
              badge: "Double validation",
              bg:    "bg-purple-900/40 border-purple-700/30",
              col:   "text-purple-300",
            },
            {
              label: "Python indisponible",
              desc:  "CLIP ViT-Large seul",
              badge: "Zero-shot fallback",
              bg:    "bg-blue-900/40 border-blue-700/30",
              col:   "text-blue-300",
            },
          ].map((c) => (
            <div key={c.label} className={`rounded-xl border p-3 ${c.bg}`}>
              <p className={`font-semibold text-sm ${c.col}`}>{c.label}</p>
              <p className="text-xs text-white/60 mt-0.5">{c.desc}</p>
              <span className={`mt-2 inline-block text-xs px-2 py-0.5 rounded-full border ${c.bg} ${c.col}`}>
                {c.badge}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Références scientifiques ──────────────────────────────────────── */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
        <h3 className="font-bold text-white mb-4 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-amber-400" />
          Références scientifiques & datasets
        </h3>
        <div className="space-y-3">
          {[
            {
              ref:   "[1]",
              title: "PlantVillage Disease Dataset",
              detail: "Hughes D.P., Salathé M. (2015). An open access repository of images on plant health. arXiv:1511.08060. 87 000+ images, 38 classes.",
              url:   "https://arxiv.org/abs/1511.08060",
            },
            {
              ref:   "[2]",
              title: "EfficientNet: Rethinking Model Scaling for CNNs",
              detail: "Tan M., Le Q.V. (2019). ICML 2019. Architecture EfficientNet-B3 utilisée pour la classification.",
              url:   "https://arxiv.org/abs/1905.11946",
            },
            {
              ref:   "[3]",
              title: "Oat Crown Rust Phenotyping Dataset — CIMMYT",
              detail: "Zenodo DOI: 10.5281/zenodo.7991462 (2023). 600 images annotées par phytopathologistes CIMMYT. Licence CC BY 4.0.",
              url:   "https://doi.org/10.5281/zenodo.7991462",
            },
            {
              ref:   "[4]",
              title: "Learning Transferable Visual Models from Natural Language Supervision (CLIP)",
              detail: "Radford A. et al. (2021). OpenAI. Modèle CLIP ViT-Large/14 utilisé pour la classification zero-shot et l'ensemble.",
              url:   "https://arxiv.org/abs/2103.00020",
            },
            {
              ref:   "[5]",
              title: "timm: PyTorch Image Models",
              detail: "Wightman R. (2019). GitHub: rwightman/pytorch-image-models. Bibliothèque utilisée pour le chargement EfficientNet-B3.",
              url:   "https://github.com/huggingface/pytorch-image-models",
            },
            {
              ref:   "[6]",
              title: "Agrios G.N. — Plant Pathology (5th ed.)",
              detail: "Academic Press, 2005. Base scientifique pour les métadonnées des 7 pathologies fongiques de l'avoine.",
              url:   null,
            },
          ].map((r) => (
            <div key={r.ref} className="flex items-start gap-3">
              <span className="text-xs font-bold text-amber-400 w-8 flex-shrink-0 mt-0.5">{r.ref}</span>
              <div className="flex-1">
                <div className="flex items-start gap-2 flex-wrap">
                  <p className="text-sm font-semibold text-white">{r.title}</p>
                  {r.url && (
                    <a href={r.url} target="_blank" rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 transition-colors">
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
                <p className="text-xs text-white/50 mt-0.5 leading-relaxed">{r.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Stack technique ───────────────────────────────────────────────── */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
        <h3 className="font-bold text-white mb-4 flex items-center gap-2">
          <Cpu className="w-4 h-4 text-green-400" />
          Stack technique
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { cat: "Frontend",  items: ["Next.js 15", "React 19", "TailwindCSS v4", "Recharts"] },
            { cat: "Backend IA", items: ["Python 3.10", "PyTorch", "timm", "FastAPI/uvicorn"] },
            { cat: "Modèles",   items: ["EfficientNet-B3", "CLIP ViT-L/14", "HuggingFace API", "Ensemble"] },
            { cat: "Données",   items: ["Supabase (PostgreSQL)", "PlantVillage", "Zenodo", "Mendeley Data"] },
          ].map(({ cat, items }) => (
            <div key={cat} className="space-y-2">
              <p className="text-xs font-bold text-white/40 uppercase tracking-wide">{cat}</p>
              {items.map((i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                  <span className="text-xs text-white/70">{i}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
