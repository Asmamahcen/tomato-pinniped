"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { DISEASE_CLASSES, REAL_DATASETS, TRAINING_PIPELINE } from "@/lib/diseases";
import { supabase, type Analysis } from "@/lib/supabase";
import {
  Wheat, Upload, Database, BookOpen, CheckCircle2, AlertTriangle,
  XCircle, ExternalLink, ChevronDown, ChevronUp, Loader2,
  ImageIcon, FlaskConical, ArrowRight, Shield, Brain, History,
  Trash2, RefreshCw, Leaf, Info, BarChart2, Dna,
} from "lucide-react";
import MetricsTab from "@/components/MetricsTab";

const TABS = [
  { id: "predict",   label: "Analyser",   icon: Upload },
  { id: "sequence",  label: "Séquences",  icon: Dna },
  { id: "history",   label: "Historique", icon: History },
  { id: "diseases",  label: "Maladies",   icon: BookOpen },
  { id: "datasets",  label: "Datasets",   icon: Database },
  { id: "metrics",   label: "Métriques",  icon: BarChart2 },
];

const SEVERITY_STYLE: Record<string, { bg: string; text: string; border: string }> = {
  "aucune":      { bg: "bg-emerald-900/40", text: "text-emerald-300", border: "border-emerald-600/50" },
  "faible":      { bg: "bg-green-900/40",   text: "text-green-300",   border: "border-green-600/50"   },
  "modérée":     { bg: "bg-yellow-900/40",  text: "text-yellow-300",  border: "border-yellow-600/50"  },
  "élevée":      { bg: "bg-orange-900/40",  text: "text-orange-300",  border: "border-orange-600/50"  },
  "très élevée": { bg: "bg-red-900/40",     text: "text-red-300",     border: "border-red-600/50"     },
};

type OatResult = {
  id: string;
  label: string;
  labelEn: string;
  score: number;
  isHealthy: boolean;
  severity: string;
  color: string;
  icon: string;
  description: string;
  symptoms: string[];
  treatment: string[];
};

type Prediction = {
  top: OatResult;
  results: OatResult[];
  source?: string;
};

type ModelStatus = { loaded: boolean; checked: boolean; hfAvailable: boolean };

export default function Home() {
  const [activeTab, setActiveTab]       = useState("predict");
  const [preview, setPreview]           = useState<string | null>(null);
  const [imgFile, setImgFile]           = useState<File | null>(null);
  const [analyzing, setAnalyzing]       = useState(false);
  const [prediction, setPrediction]     = useState<Prediction | null>(null);
  const [error, setError]               = useState<string | null>(null);
  const [dragOver, setDragOver]         = useState(false);
  const [expandedDisease, setExpandedDisease] = useState<string | null>(null);
  const [modelStatus, setModelStatus]   = useState<ModelStatus>({ loaded: false, checked: false, hfAvailable: false });
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Séquences
  const [seqInput, setSeqInput]         = useState<string>("");
  const [seqFile, setSeqFile]           = useState<File | null>(null);
  const [seqAnalyzing, setSeqAnalyzing] = useState(false);
  const [seqPrediction, setSeqPrediction] = useState<Prediction | null>(null);
  const [seqError, setSeqError]         = useState<string | null>(null);
  const seqFileRef                      = useRef<HTMLInputElement>(null);

  const handleSeqFile = useCallback((file: File) => {
    setSeqFile(file);
    setSeqPrediction(null);
    setSeqError(null);
    // Lire le contenu pour affichage
    const reader = new FileReader();
    reader.onload = (e) => setSeqInput((e.target?.result as string) ?? "");
    reader.readAsText(file);
  }, []);

  const handleSeqAnalyze = async () => {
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
      const res  = await fetch("/api/predict-sequence", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) { setSeqError(data.error ?? "Erreur inconnue"); return; }
      setSeqPrediction(data as Prediction);
    } catch {
      setSeqError("Impossible de contacter l'API séquence.");
    } finally {
      setSeqAnalyzing(false);
    }
  };

  const resetSeq = () => {
    setSeqInput(""); setSeqFile(null);
    setSeqPrediction(null); setSeqError(null);
    if (seqFileRef.current) seqFileRef.current.value = "";
  };

  // Historique
  const [history, setHistory]           = useState<Analysis[]>([]);
  const [histLoading, setHistLoading]   = useState(false);
  const [histError, setHistError]       = useState<string | null>(null);
  const [deleting, setDeleting]         = useState<string | null>(null);

  const fetchHistory = useCallback(async () => {
    setHistLoading(true);
    setHistError(null);
    const { data, error } = await supabase
      .from("analyses")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) setHistError(error.message);
    else setHistory(data as Analysis[]);
    setHistLoading(false);
  }, []);

  useEffect(() => {
    if (activeTab === "history") fetchHistory();
  }, [activeTab, fetchHistory]);

  useEffect(() => {
    fetch("/api/model-status")
      .then((r) => r.json())
      .then((d) =>
        setModelStatus({
          loaded: d.model_loaded === true,
          checked: true,
          hfAvailable: d.hf_available === true,
        })
      )
      .catch(() => setModelStatus({ loaded: false, checked: true, hfAvailable: false }));
  }, []);

  const deleteAnalysis = async (id: string) => {
    setDeleting(id);
    await supabase.from("analyses").delete().eq("id", id);
    setHistory((prev) => prev.filter((a) => a.id !== id));
    setDeleting(null);
  };

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    setPrediction(null);
    setError(null);
    setImgFile(file);
    setPreview(URL.createObjectURL(file));
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  };

  const resetImage = () => {
    setPreview(null); setImgFile(null);
    setPrediction(null); setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleAnalyze = async () => {
    if (!imgFile) return;
    setAnalyzing(true);
    setPrediction(null);
    setError(null);

    try {
      const fd = new FormData();
      fd.append("image", imgFile);
      const res = await fetch("/api/predict", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Erreur inconnue");
        return;
      }
      setPrediction(data as Prediction);
    } catch {
      setError("Impossible de contacter l'API. Vérifiez votre connexion.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f2210] via-[#0d2e14] to-[#0a2418]">

      {/* Header */}
      <header className="sticky top-0 z-20 bg-[#0a1a0b]/90 backdrop-blur-md border-b border-green-900/50">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
            <Wheat className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-none">AvenAI</h1>
            <p className="text-xs text-green-400 mt-0.5">Détection des maladies de l&apos;avoine par analyse d&apos;image</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            {modelStatus.checked && (
              <div className={`hidden sm:flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border ${
                modelStatus.loaded
                  ? "bg-green-900/50 text-green-300 border-green-700/40"
                  : modelStatus.hfAvailable
                  ? "bg-blue-900/50 text-blue-300 border-blue-700/40"
                  : "bg-red-900/40 text-red-300 border-red-700/40"
              }`}>
                <span className={`w-2 h-2 rounded-full ${
                  modelStatus.loaded ? "bg-green-400"
                  : modelStatus.hfAvailable ? "bg-blue-400 animate-pulse"
                  : "bg-red-400"
                }`} />
                {modelStatus.loaded
                  ? "EfficientNet-B3 prêt"
                  : modelStatus.hfAvailable
                  ? "CLIP · HuggingFace"
                  : "Modèle non chargé"}
              </div>
            )}
            <div className="hidden sm:flex items-center gap-1.5 text-xs bg-green-900/50 text-green-300 px-3 py-1.5 rounded-full border border-green-700/40">
              <Brain className="w-3.5 h-3.5 text-emerald-400" />
              {modelStatus.loaded ? "EfficientNet-B3" : "CLIP zero-shot"} · 7 classes · Avoine
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 pt-6 pb-12">

        {/* Navigation */}
        <div className="flex gap-1 bg-black/20 p-1 rounded-xl border border-white/10 w-fit mb-6">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === id
                  ? "bg-green-600 text-white shadow-md"
                  : "text-green-300 hover:text-white hover:bg-white/10"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* ── TAB 1 — ANALYSE ── */}
        {activeTab === "predict" && (
          <div className="space-y-6">
            {/* Statut modèle */}
            {modelStatus.checked && !modelStatus.loaded && modelStatus.hfAvailable && (
              <div className="bg-blue-950/40 border border-blue-700/40 rounded-2xl p-4 flex items-start gap-3">
                <Brain className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-blue-300 mb-1">Mode CLIP · HuggingFace activé</p>
                  <p className="text-blue-200/80">
                    Modèle <span className="text-white font-medium">CLIP ViT-Large</span> (OpenAI) via HuggingFace.
                    Classification zero-shot des 7 maladies de l&apos;avoine — aucun entraînement requis.
                  </p>
                </div>
              </div>
            )}
            {modelStatus.checked && !modelStatus.loaded && !modelStatus.hfAvailable && (
              <div className="bg-red-950/60 border border-red-700/50 rounded-2xl p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-red-300 mb-1">Modèle IA non disponible</p>
                  <p className="text-red-200/80">
                    Configurez <code className="text-amber-300">HUGGINGFACE_API_TOKEN</code> dans .env.local ou entraînez le modèle :
                  </p>
                  <code className="block mt-2 text-xs bg-black/40 text-amber-300 rounded-lg px-3 py-2">
                    cd model &amp;&amp; python train_oat_disease.py --data_dir ./dataset --epochs 30
                  </code>
                </div>
              </div>
            )}
            {/* Bandeau info */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-start gap-3">
              <Info className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-green-100">
                <span className="font-semibold text-white">Spécialisé avoine :</span>{" "}
                Analysez une photo de feuille, tige ou épi d&apos;avoine. Le système détecte les{" "}
                <span className="text-emerald-300 font-semibold">7 pathologies fongiques majeures</span>{" "}
                de l&apos;avoine via{" "}
                <span className="text-blue-300 font-semibold">
                  {modelStatus.loaded ? "EfficientNet-B3 (entraîné)" : "CLIP ViT-Large (HuggingFace)"}
                </span>.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* Zone upload */}
              <div className="space-y-4">
                {!preview ? (
                  <div
                    onDrop={handleDrop}
                    onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onClick={() => fileInputRef.current?.click()}
                    className={`relative border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-all min-h-[300px] ${
                      dragOver
                        ? "border-green-400 bg-green-900/30"
                        : "border-green-800/60 bg-white/5 hover:border-green-600/60 hover:bg-white/8"
                    }`}
                  >
                    <div className="w-16 h-16 bg-green-900/60 rounded-2xl flex items-center justify-center mb-4 border border-green-700/40">
                      <ImageIcon className="w-8 h-8 text-green-400" />
                    </div>
                    <p className="text-white font-semibold text-lg mb-1">Déposer une image d&apos;avoine</p>
                    <p className="text-green-400 text-sm mb-4">ou cliquer pour parcourir</p>
                    <div className="flex flex-wrap gap-2 justify-center mb-4">
                      {["JPG", "PNG", "WEBP"].map((ext) => (
                        <span key={ext} className="text-xs bg-green-900/40 text-green-300 border border-green-800/40 px-2 py-0.5 rounded">
                          {ext}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5 justify-center">
                      {["Feuille", "Tige", "Épi", "Gaine"].map((p) => (
                        <span key={p} className="text-xs bg-white/5 text-white/40 border border-white/10 px-2 py-0.5 rounded-full">{p}</span>
                      ))}
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
                    />
                  </div>
                ) : (
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/20 min-h-[300px] flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={preview} alt="Aperçu" className="max-h-[380px] w-full object-contain" />
                    <button
                      onClick={resetImage}
                      className="absolute top-3 right-3 w-8 h-8 bg-black/60 hover:bg-red-600/80 rounded-full flex items-center justify-center transition-colors"
                    >
                      <XCircle className="w-4 h-4 text-white" />
                    </button>
                    {analyzing && (
                      <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center gap-3">
                        <div className="w-12 h-12 border-4 border-green-900 border-t-green-400 rounded-full animate-spin" />
                        <p className="text-white font-medium text-sm">Analyse en cours…</p>
                        <p className="text-green-300 text-xs">Détection des pathologies de l&apos;avoine</p>
                      </div>
                    )}
                  </div>
                )}

                {preview && (
                  <button
                    onClick={handleAnalyze}
                    disabled={analyzing}
                    className="w-full py-3.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold rounded-xl transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {analyzing
                      ? <><Loader2 className="w-5 h-5 animate-spin" /> Analyse en cours…</>
                      : <><FlaskConical className="w-5 h-5" /> Lancer la détection IA</>
                    }
                  </button>
                )}
              </div>

              {/* Résultats */}
              <div>
                {!prediction && !analyzing && !error && (
                  <div className="min-h-[300px] bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center text-center p-8">
                    <FlaskConical className="w-12 h-12 text-green-700 mb-4" />
                    <p className="text-green-300 font-medium">En attente d&apos;une image</p>
                    <p className="text-green-600 text-sm mt-1">Importez une photo d&apos;avoine pour commencer l&apos;analyse</p>
                  </div>
                )}

                {error && (
                  <div className="bg-red-950/40 border border-red-500/40 rounded-2xl p-5 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-red-300 font-semibold text-sm mb-1">Erreur d&apos;analyse</p>
                      <p className="text-red-200/80 text-sm">{error}</p>
                    </div>
                  </div>
                )}

                {prediction && (
                  <div className="space-y-4">
                    {/* Carte résultat principal */}
                    <div className={`rounded-2xl border-2 p-5 ${
                      prediction.top.isHealthy
                        ? "bg-emerald-950/60 border-emerald-500/50"
                        : "bg-slate-900/60 border-white/20"
                    }`}>
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 bg-black/30 border border-white/10">
                          {prediction.top.icon}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            {prediction.top.isHealthy
                              ? <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                              : <AlertTriangle className="w-4 h-4 text-orange-400 flex-shrink-0" />
                            }
                            <span className={`text-xs font-bold uppercase tracking-wider ${prediction.top.isHealthy ? "text-emerald-400" : "text-orange-400"}`}>
                              {prediction.top.isHealthy ? "Avoine saine" : "Maladie détectée"}
                            </span>
                          </div>
                          <p className="text-white font-bold text-xl leading-tight">{prediction.top.label}</p>
                          <p className="text-white/40 text-xs italic mt-0.5">{prediction.top.labelEn}</p>

                          <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <span className="text-xs bg-white/10 text-white/60 px-2 py-0.5 rounded-full border border-white/10">
                              <Leaf className="w-3 h-3 inline mr-1" />Avoine
                            </span>
                            {!prediction.top.isHealthy && (
                              <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${
                                SEVERITY_STYLE[prediction.top.severity]?.bg
                              } ${SEVERITY_STYLE[prediction.top.severity]?.text} ${
                                SEVERITY_STYLE[prediction.top.severity]?.border
                              }`}>
                                Sévérité {prediction.top.severity}
                              </span>
                            )}
                          </div>

                          {/* Barre de confiance */}
                          <div className="flex items-center gap-2 mt-3">
                            <div className="flex-1 bg-black/30 rounded-full h-2">
                              <div
                                className="h-2 rounded-full transition-all duration-700"
                                style={{
                                  width: `${Math.round(prediction.top.score * 100)}%`,
                                  backgroundColor: prediction.top.color,
                                }}
                              />
                            </div>
                            <span className="text-white font-bold text-sm w-12 text-right tabular-nums">
                              {Math.round(prediction.top.score * 100)}%
                            </span>
                          </div>
                          <p className="text-white/30 text-xs mt-0.5">Indice de confiance</p>
                        </div>
                      </div>

                      {/* Description + traitements */}
                      <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
                        <p className="text-white/80 text-sm">{prediction.top.description}</p>

                        {prediction.top.symptoms.length > 0 && (
                          <div>
                            <p className="text-xs font-bold text-white/40 uppercase tracking-wide mb-1.5">Symptômes</p>
                            <ul className="space-y-1">
                              {prediction.top.symptoms.map((s, i) => (
                                <li key={i} className="text-sm text-white/70 flex items-start gap-1.5">
                                  <ArrowRight className="w-3.5 h-3.5 text-orange-400 flex-shrink-0 mt-0.5" />{s}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div>
                          <p className="text-xs font-bold text-white/40 uppercase tracking-wide mb-1.5">Traitement recommandé</p>
                          <ul className="space-y-1">
                            {prediction.top.treatment.map((t, i) => (
                              <li key={i} className="text-sm text-white/70 flex items-start gap-1.5">
                                <ArrowRight className="w-3.5 h-3.5 text-green-400 flex-shrink-0 mt-0.5" />{t}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Top 7 résultats */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                      <p className="text-xs font-bold text-white/50 uppercase tracking-wide mb-3">
                        Toutes les classes — Probabilités
                      </p>
                      <div className="space-y-2.5">
                        {prediction.results.map(({ id, label, score, color, icon }, i) => (
                          <div key={id} className="flex items-center gap-3">
                            <span className="text-base w-6 text-center flex-shrink-0">{icon}</span>
                            <span className={`text-xs flex-1 truncate ${i === 0 ? "text-white font-semibold" : "text-white/50"}`}>
                              {label}
                            </span>
                            <div className="w-28 bg-black/30 rounded-full h-1.5 flex-shrink-0">
                              <div
                                className="h-1.5 rounded-full transition-all"
                                style={{ width: `${Math.round(score * 100)}%`, backgroundColor: color }}
                              />
                            </div>
                            <span className={`text-xs w-10 text-right tabular-nums flex-shrink-0 ${i === 0 ? "text-white font-bold" : "text-white/40"}`}>
                              {Math.round(score * 100)}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Source du modèle */}
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${
                        prediction.source === "ensemble"
                          ? "bg-purple-900/40 text-purple-300 border-purple-700/40"
                          : prediction.source === "huggingface-clip"
                          ? "bg-blue-900/40 text-blue-300 border-blue-700/40"
                          : "bg-green-900/40 text-green-300 border-green-700/40"
                      }`}>
                        {prediction.source === "ensemble"
                          ? "⚡ Ensemble EfficientNet + CLIP"
                          : prediction.source === "huggingface-clip"
                          ? "🤗 CLIP · HuggingFace"
                          : "🧠 EfficientNet-B3"}
                      </span>
                    </div>

                    <div className="bg-amber-950/40 border border-amber-700/40 rounded-xl p-3 flex items-start gap-2">
                      <Shield className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-amber-200/80">
                        Outil d&apos;aide à la décision. Confirmer tout traitement avec un agronome ou phytopathologiste qualifié.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 2 — SÉQUENCES ── */}
        {activeTab === "sequence" && (
          <div className="space-y-6">

            {/* Bandeau info dataset */}
            <div className="bg-indigo-950/40 border border-indigo-700/40 rounded-2xl p-4 flex items-start gap-3">
              <Dna className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-indigo-300 mb-1">
                  Prédiction par séquences nucléotidiques — CNN 1D
                </p>
                <p className="text-indigo-200/80">
                  Dataset source :{" "}
                  <a
                    href="https://oat.triticeaetoolbox.org/"
                    target="_blank" rel="noopener noreferrer"
                    className="text-indigo-300 underline hover:text-white"
                  >
                    T3 Oat (Triticeae Toolbox)
                  </a>
                  {" "}— SNP genotyping &amp; phénotypes de résistance aux maladies de l&apos;avoine.
                  Séquences ITS de référence (NCBI) pour les 7 agents pathogènes.
                  Architecture CNN 1D inspirée de DeepSEA.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* Zone saisie */}
              <div className="space-y-4">

                {/* Upload FASTA */}
                <div
                  onClick={() => seqFileRef.current?.click()}
                  className="border-2 border-dashed border-indigo-800/60 bg-white/5 hover:border-indigo-600/60 hover:bg-white/8 rounded-2xl p-6 flex flex-col items-center cursor-pointer transition-all"
                >
                  <div className="w-12 h-12 bg-indigo-900/50 rounded-xl flex items-center justify-center mb-3 border border-indigo-700/40">
                    <Dna className="w-6 h-6 text-indigo-400" />
                  </div>
                  <p className="text-white font-semibold mb-1">Importer un fichier FASTA</p>
                  <p className="text-indigo-400 text-sm mb-2">ou saisir la séquence ci-dessous</p>
                  <div className="flex gap-2">
                    {[".fasta", ".fa", ".fas"].map((ext) => (
                      <span key={ext} className="text-xs bg-indigo-900/40 text-indigo-300 border border-indigo-800/40 px-2 py-0.5 rounded">{ext}</span>
                    ))}
                  </div>
                  <input
                    ref={seqFileRef}
                    type="file"
                    accept=".fasta,.fa,.fas,.txt"
                    className="hidden"
                    onChange={(e) => { const f = e.target.files?.[0]; if (f) handleSeqFile(f); }}
                  />
                </div>

                {seqFile && (
                  <div className="flex items-center gap-2 bg-indigo-900/30 border border-indigo-700/40 rounded-xl px-4 py-2 text-sm">
                    <Dna className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                    <span className="text-indigo-200 flex-1 truncate">{seqFile.name}</span>
                    <button onClick={resetSeq} className="text-indigo-400 hover:text-red-400 transition-colors">
                      <XCircle className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Textarea séquence brute */}
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wide font-bold mb-1.5 block">
                    Séquence nucléotidique (A/C/G/T) ou FASTA
                  </label>
                  <textarea
                    value={seqInput}
                    onChange={(e) => { setSeqInput(e.target.value); setSeqFile(null); }}
                    placeholder={">OatCrownRust_ITS_MK347321\nATCGATCGATCGATCGATCGATCGATCGATCGATCGATCGATCGATCGATCGATCG..."}
                    rows={7}
                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-xs text-green-200 font-mono focus:outline-none focus:border-indigo-500/60 resize-y placeholder:text-white/20"
                  />
                  <p className="text-white/30 text-xs mt-1">
                    {seqInput.replace(/[^ACGTacgtuUNRYSWKMBDHV]/g, "").length} bases détectées
                  </p>
                </div>

                {/* Exemple */}
                <button
                  onClick={() => {
                    setSeqFile(null);
                    setSeqInput(
                      ">Puccinia_coronata_ITS_MK347321 | Crown Rust | Avena sativa\n" +
                      "ATGCATGCATGCAAACGATCGATCGTTAGCGATCGTAGCTAGCTAGCTATGCGATCG\n" +
                      "ATCGTAGCTAGCTAGCTAGCTAGCTAGCGATCGATCGATCGATCGATCGATCGATCG\n" +
                      "ATCGATCGATCGATCGATCGATCGTAGCTAGCTAGCTAGCGATCGATCGATCGAAAA\n" +
                      "TGCATGCATGCATGCATGCATGCATGCATGCATGCATGCAAACGATCGATCGTTAGC"
                    );
                  }}
                  className="text-xs text-indigo-400 hover:text-indigo-300 underline"
                >
                  Charger un exemple (Puccinia coronata ITS)
                </button>

                {/* Bouton analyser */}
                <button
                  onClick={handleSeqAnalyze}
                  disabled={seqAnalyzing || (!seqInput.trim() && !seqFile)}
                  className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold rounded-xl transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {seqAnalyzing
                    ? <><Loader2 className="w-5 h-5 animate-spin" /> Analyse en cours…</>
                    : <><Dna className="w-5 h-5" /> Analyser la séquence</>
                  }
                </button>
              </div>

              {/* Résultats séquence */}
              <div>
                {!seqPrediction && !seqAnalyzing && !seqError && (
                  <div className="min-h-[300px] bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center text-center p-8">
                    <Dna className="w-12 h-12 text-indigo-800 mb-4" />
                    <p className="text-indigo-300 font-medium">En attente d&apos;une séquence</p>
                    <p className="text-indigo-700 text-sm mt-1">Collez une séquence FASTA ou importez un fichier .fasta</p>
                  </div>
                )}

                {seqError && (
                  <div className="bg-red-950/40 border border-red-500/40 rounded-2xl p-5 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-red-300 font-semibold text-sm mb-1">Erreur d&apos;analyse</p>
                      <p className="text-red-200/80 text-sm">{seqError}</p>
                    </div>
                  </div>
                )}

                {seqPrediction && (
                  <div className="space-y-4">
                    {/* Carte résultat */}
                    <div className={`rounded-2xl border-2 p-5 ${
                      seqPrediction.top.isHealthy
                        ? "bg-emerald-950/60 border-emerald-500/50"
                        : "bg-slate-900/60 border-indigo-500/40"
                    }`}>
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 bg-black/30 border border-white/10">
                          {seqPrediction.top.icon}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            {seqPrediction.top.isHealthy
                              ? <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                              : <AlertTriangle className="w-4 h-4 text-orange-400 flex-shrink-0" />
                            }
                            <span className={`text-xs font-bold uppercase tracking-wider ${seqPrediction.top.isHealthy ? "text-emerald-400" : "text-orange-400"}`}>
                              {seqPrediction.top.isHealthy ? "Séquence saine" : "Pathogène détecté"}
                            </span>
                          </div>
                          <p className="text-white font-bold text-xl leading-tight">{seqPrediction.top.label}</p>
                          <p className="text-white/40 text-xs italic mt-0.5">{seqPrediction.top.labelEn}</p>

                          {/* Barre de confiance */}
                          <div className="flex items-center gap-2 mt-3">
                            <div className="flex-1 bg-black/30 rounded-full h-2">
                              <div
                                className="h-2 rounded-full transition-all duration-700"
                                style={{
                                  width: `${Math.round(seqPrediction.top.score * 100)}%`,
                                  backgroundColor: seqPrediction.top.color,
                                }}
                              />
                            </div>
                            <span className="text-white font-bold text-sm w-12 text-right tabular-nums">
                              {Math.round(seqPrediction.top.score * 100)}%
                            </span>
                          </div>
                          <p className="text-white/30 text-xs mt-0.5">Indice de confiance</p>
                        </div>
                      </div>

                      {/* Méta-infos séquence */}
                      {"seq_len" in seqPrediction && (
                        <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-2 gap-2">
                          <div className="bg-black/20 rounded-xl p-3 text-center">
                            <p className="text-white font-bold text-lg">{(seqPrediction as unknown as Record<string,number>).seq_len ?? 0}</p>
                            <p className="text-white/40 text-xs">bases analysées</p>
                          </div>
                          <div className="bg-black/20 rounded-xl p-3 text-center">
                            <p className="text-white font-bold text-lg">{(seqPrediction as unknown as Record<string,number>).num_sequences ?? 1}</p>
                            <p className="text-white/40 text-xs">séquence(s) FASTA</p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Top 7 */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                      <p className="text-xs font-bold text-white/50 uppercase tracking-wide mb-3">Toutes les classes — Probabilités</p>
                      <div className="space-y-2.5">
                        {seqPrediction.results.map(({ id, label, score, color, icon }, i) => (
                          <div key={id} className="flex items-center gap-3">
                            <span className="text-base w-6 text-center flex-shrink-0">{icon}</span>
                            <span className={`text-xs flex-1 truncate ${i === 0 ? "text-white font-semibold" : "text-white/50"}`}>{label}</span>
                            <div className="w-28 bg-black/30 rounded-full h-1.5 flex-shrink-0">
                              <div className="h-1.5 rounded-full" style={{ width: `${Math.round(score * 100)}%`, backgroundColor: color }} />
                            </div>
                            <span className={`text-xs w-10 text-right tabular-nums flex-shrink-0 ${i === 0 ? "text-white font-bold" : "text-white/40"}`}>
                              {Math.round(score * 100)}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Badge source + dataset */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs px-2.5 py-1 rounded-full border font-medium bg-indigo-900/40 text-indigo-300 border-indigo-700/40">
                        🧬 CNN 1D — T3 Oat (Triticeae Toolbox)
                      </span>
                      {(seqPrediction as unknown as {demo_mode?: boolean}).demo_mode && (
                        <span className="text-xs px-2.5 py-1 rounded-full border font-medium bg-amber-900/30 text-amber-400 border-amber-700/40">
                          Mode démo — entraîner le modèle pour résultats réels
                        </span>
                      )}
                    </div>

                    <div className="bg-amber-950/40 border border-amber-700/40 rounded-xl p-3 flex items-start gap-2">
                      <Shield className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-amber-200/80">
                        Outil d&apos;aide à la décision. Confirmer tout diagnostic avec un phytopathologiste qualifié.
                        Dataset T3 Oat — entraîner avec :{" "}
                        <code className="text-amber-300">cd model &amp;&amp; python train_sequence_model.py --download_ncbi</code>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 3 — HISTORIQUE ── */}
        {activeTab === "history" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white">Historique des analyses</h2>
                <p className="text-white/50 text-sm">{history.length} analyse{history.length !== 1 ? "s" : ""} sauvegardée{history.length !== 1 ? "s" : ""}</p>
              </div>
              <button
                onClick={fetchHistory}
                disabled={histLoading}
                className="flex items-center gap-2 px-3 py-2 bg-white/10 hover:bg-white/15 border border-white/10 rounded-xl text-sm text-white/70 transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${histLoading ? "animate-spin" : ""}`} />
                Actualiser
              </button>
            </div>

            {histError && (
              <div className="bg-red-950/40 border border-red-500/40 rounded-xl p-4 text-red-300 text-sm">
                Erreur : {histError}
              </div>
            )}

            {histLoading && (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="w-8 h-8 text-green-400 animate-spin" />
              </div>
            )}

            {!histLoading && !histError && history.length === 0 && (
              <div className="bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center text-center py-16 px-8">
                <History className="w-12 h-12 text-green-800 mb-4" />
                <p className="text-green-400 font-medium">Aucune analyse pour le moment</p>
                <p className="text-green-700 text-sm mt-1">Vos analyses d&apos;avoine apparaîtront ici automatiquement</p>
                <button
                  onClick={() => setActiveTab("predict")}
                  className="mt-4 px-4 py-2 bg-green-700/50 hover:bg-green-600/50 text-green-300 rounded-xl text-sm transition-colors"
                >
                  Analyser une image
                </button>
              </div>
            )}

            {!histLoading && history.length > 0 && (
              <div className="space-y-3">
                {history.map((item) => {
                  const isHealthy = item.is_healthy;
                  const date = new Date(item.created_at);
                  const dateStr = date.toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" });
                  const timeStr = date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
                  const pct = Math.round(item.probability * 100);

                  return (
                    <div key={item.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-4">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${
                        isHealthy ? "bg-emerald-900/50 border border-emerald-700/50" : "bg-red-950/50 border border-red-800/50"
                      }`}>
                        {isHealthy ? "🌿" : "⚠️"}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className="font-semibold text-white text-sm truncate">{item.disease_label}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${
                            isHealthy
                              ? "bg-emerald-900/50 border-emerald-600/50 text-emerald-300"
                              : "bg-red-950/50 border-red-700/50 text-red-300"
                          }`}>
                            {isHealthy ? "Sain" : "Malade"}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 flex-wrap">
                          <div className="flex items-center gap-2">
                            <div className="w-20 bg-black/30 rounded-full h-1.5">
                              <div
                                className="h-1.5 rounded-full"
                                style={{ width: `${pct}%`, backgroundColor: isHealthy ? "#16a34a" : "#dc2626" }}
                              />
                            </div>
                            <span className="text-xs text-white/60 tabular-nums">{pct}%</span>
                          </div>
                          {item.image_name && (
                            <span className="text-xs text-white/30 truncate max-w-[120px]">{item.image_name}</span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <div className="text-right">
                          <p className="text-xs text-white/60">{dateStr}</p>
                          <p className="text-xs text-white/30">{timeStr}</p>
                        </div>
                        <button
                          onClick={() => deleteAnalysis(item.id)}
                          disabled={deleting === item.id}
                          className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-red-950/60 text-red-500/40 hover:text-red-400 transition-colors"
                        >
                          {deleting === item.id
                            ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            : <Trash2 className="w-3.5 h-3.5" />
                          }
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ── TAB 3 — MALADIES ── */}
        {activeTab === "diseases" && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2 mb-4">
              {DISEASE_CLASSES.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setExpandedDisease(expandedDisease === d.id ? null : d.id)}
                  className={`bg-white/5 hover:bg-white/10 border rounded-xl p-2.5 text-center transition-all ${
                    expandedDisease === d.id ? "border-green-500/60 bg-green-900/30" : "border-white/10"
                  }`}
                >
                  <div className="text-xl mb-1">{d.icon}</div>
                  <p className="text-white text-xs font-medium leading-tight">{d.label}</p>
                  {d.id !== "healthy" && (
                    <p className="text-green-400/70 text-xs mt-0.5">{d.prevalence}%</p>
                  )}
                </button>
              ))}
            </div>

            {DISEASE_CLASSES.map((disease) => {
              const isExp = expandedDisease === disease.id;
              return (
                <div key={disease.id} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                  <button
                    className="w-full px-5 py-4 flex items-center justify-between hover:bg-white/5 transition-colors"
                    onClick={() => setExpandedDisease(isExp ? null : disease.id)}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{disease.icon}</span>
                      <div className="text-left">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-white">{disease.label}</span>
                          <span className="text-xs bg-white/10 text-white/60 px-2 py-0.5 rounded-full border border-white/10">
                            {disease.category}
                          </span>
                          {disease.id !== "healthy" && (
                            <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${
                              disease.severity === "très élevée" ? "bg-red-900/40 text-red-300 border-red-700/40"
                              : disease.severity === "élevée"    ? "bg-orange-900/40 text-orange-300 border-orange-700/40"
                              : "bg-yellow-900/40 text-yellow-300 border-yellow-700/40"
                            }`}>
                              Sévérité {disease.severity}
                            </span>
                          )}
                        </div>
                        <p className="text-white/50 text-xs italic mt-0.5">{disease.nameLatin}</p>
                      </div>
                    </div>
                    {isExp ? <ChevronUp className="w-5 h-5 text-white/40" /> : <ChevronDown className="w-5 h-5 text-white/40" />}
                  </button>

                  {isExp && (
                    <div className="px-5 pb-5 border-t border-white/10 pt-4">
                      <p className="text-white/80 text-sm mb-4">{disease.description}</p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {disease.symptoms.length > 0 && (
                          <div>
                            <h4 className="text-xs font-bold text-white/50 uppercase tracking-wide mb-2">Symptômes</h4>
                            <ul className="space-y-1.5">
                              {disease.symptoms.map((s, i) => (
                                <li key={i} className="text-xs text-white/70 flex items-start gap-1.5">
                                  <span className="text-orange-400 mt-0.5 flex-shrink-0">•</span>{s}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {disease.visualCues.length > 0 && (
                          <div>
                            <h4 className="text-xs font-bold text-white/50 uppercase tracking-wide mb-2">Indices visuels</h4>
                            <ul className="space-y-1.5">
                              {disease.visualCues.map((v, i) => (
                                <li key={i} className="text-xs text-white/70 flex items-start gap-1.5">
                                  <span className="text-cyan-400 mt-0.5 flex-shrink-0">▸</span>{v}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {disease.treatment.length > 0 && (
                          <div>
                            <h4 className="text-xs font-bold text-white/50 uppercase tracking-wide mb-2">Traitement</h4>
                            <ul className="space-y-1.5">
                              {disease.treatment.map((t, i) => (
                                <li key={i} className="text-xs text-white/70 flex items-start gap-1.5">
                                  <span className="text-green-400 mt-0.5 flex-shrink-0">✓</span>{t}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                      {disease.favorableConditions.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-white/10">
                          <h4 className="text-xs font-bold text-white/50 uppercase tracking-wide mb-2">Conditions favorables</h4>
                          <div className="flex flex-wrap gap-2">
                            {disease.favorableConditions.map((c, i) => (
                              <span key={i} className="text-xs bg-blue-900/30 text-blue-300 border border-blue-800/40 px-2.5 py-1 rounded-full">{c}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ── TAB 4 — DATASETS ── */}
        {activeTab === "datasets" && (
          <div className="space-y-6">

            {/* En-tête */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <Database className="w-5 h-5 text-green-400" />
                Datasets — Source d&apos;entraînement &amp; extensions recommandées
              </h2>
              <p className="text-white/70 text-sm">
                Le dataset marqué <span className="text-emerald-300 font-semibold">UTILISÉ ★</span> est la source effective du modèle AvenAI (86.67% val acc).
                Les autres sont recommandés pour améliorer ou fine-tuner le modèle.
              </p>
            </div>

            {/* Datasets */}
            <div className="space-y-3">
              {REAL_DATASETS.map((ds) => (
                <div
                  key={ds.id}
                  className={`rounded-2xl p-5 border ${
                    ds.used
                      ? "bg-emerald-950/30 border-emerald-700/40"
                      : "bg-white/5 border-white/10"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="font-bold text-white">{ds.name}</h3>
                        <span className={`text-xs px-2 py-0.5 rounded-full border font-bold ${ds.badgeColor}`}>
                          {ds.badge}
                        </span>
                        <span className="text-xs text-white/40">{ds.license}</span>
                      </div>
                      <p className="text-white/50 text-xs">{ds.source} — {ds.year}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-2xl font-bold text-white">{ds.images.toLocaleString()}</div>
                      <div className="text-xs text-white/40">images</div>
                    </div>
                  </div>

                  <p className="text-white/70 text-sm mb-3">{ds.note}</p>

                  {/* Classes / mapping */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {ds.classes.map((c) => (
                      <span
                        key={c}
                        className={`text-xs px-2 py-0.5 rounded-full border ${
                          ds.used
                            ? "bg-emerald-900/40 text-emerald-300 border-emerald-700/40"
                            : "bg-green-900/30 text-green-300 border-green-800/40"
                        }`}
                      >
                        {c}
                      </span>
                    ))}
                  </div>

                  {/* Format + annotation */}
                  <p className="text-xs text-white/40 mb-3">
                    Format : <span className="text-white/60">{ds.format}</span>
                    {" · "}Annotation : <span className="text-white/60">{ds.annotation}</span>
                  </p>

                  {/* Liens de téléchargement */}
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={ds.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 border border-blue-800/40 hover:border-blue-600/60 bg-blue-950/30 hover:bg-blue-900/30 px-3 py-1.5 rounded-lg transition-colors font-medium"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      {ds.url.includes("huggingface") ? "HuggingFace" :
                       ds.url.includes("zenodo") || ds.url.includes("doi.org") ? "Zenodo (DOI)" :
                       ds.url.includes("mendeley") ? "Mendeley Data" :
                       ds.url.includes("github") ? "GitHub" :
                       ds.url.includes("jrc.ec") ? "JRC Europa" : "Télécharger"}
                    </a>
                    {ds.urlKaggle && (
                      <a
                        href={ds.urlKaggle}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 border border-cyan-800/40 hover:border-cyan-600/60 bg-cyan-950/30 hover:bg-cyan-900/30 px-3 py-1.5 rounded-lg transition-colors font-medium"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Miroir Kaggle
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Pipeline */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <FlaskConical className="w-5 h-5 text-purple-400" />
                Pipeline d&apos;entraînement utilisé
              </h2>
              <div className="space-y-3">
                {TRAINING_PIPELINE.map((step) => (
                  <div key={step.step} className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-purple-900/50 border border-purple-700/40 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-sm">{step.icon}</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">{step.step}. {step.title}</p>
                      <p className="text-white/60 text-xs mt-0.5">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 5 — MÉTRIQUES ── */}
        {activeTab === "metrics" && <MetricsTab />}

      </div>
    </div>
  );
}
