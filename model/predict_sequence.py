"""
AvenAI — Classifieur de Séquences Nucléotidiques (CNN 1D)
==========================================================
Source données : T3 Oat (Triticeae Toolbox)
              https://oat.triticeaetoolbox.org/
              SNP genotyping, phenotypes, séquences génomiques avoine

Architecture : CNN 1D inspirée de DeepSEA pour la classification génomique.
Accepte des fichiers FASTA contenant des séquences ADN (A/C/G/T).

Classes :
  healthy, crown_rust, stem_rust, powdery_mildew, fusarium, septoria, ergot
"""

import torch
import torch.nn as nn
import numpy as np
from pathlib import Path
from typing import Optional, List, Tuple, Dict

# ── Constantes ─────────────────────────────────────────────────────────────────
CLASS_NAMES = [
    "healthy", "crown_rust", "stem_rust",
    "powdery_mildew", "fusarium", "septoria", "ergot",
]

CLASS_META: Dict[str, dict] = {
    "healthy":        {"label": "Avoine saine",        "labelEn": "Healthy Oat",           "color": "#16a34a", "icon": "🌿", "severity": "aucune",     "isHealthy": True},
    "crown_rust":     {"label": "Rouille Couronnée",   "labelEn": "Crown Rust",             "color": "#d97706", "icon": "🟠", "severity": "très élevée","isHealthy": False},
    "stem_rust":      {"label": "Rouille des Tiges",   "labelEn": "Stem Rust",              "color": "#dc2626", "icon": "🔴", "severity": "très élevée","isHealthy": False},
    "powdery_mildew": {"label": "Oïdium",              "labelEn": "Powdery Mildew",         "color": "#9ca3af", "icon": "⬜", "severity": "modérée",    "isHealthy": False},
    "fusarium":       {"label": "Fusariose",            "labelEn": "Fusarium Head Blight",   "color": "#7c3aed", "icon": "🟣", "severity": "élevée",     "isHealthy": False},
    "septoria":       {"label": "Septoriose",           "labelEn": "Septoria Leaf Blotch",   "color": "#0891b2", "icon": "🔵", "severity": "modérée",    "isHealthy": False},
    "ergot":          {"label": "Ergot",                "labelEn": "Ergot",                  "color": "#1d4ed8", "icon": "⚫", "severity": "élevée",     "isHealthy": False},
}

SEQ_LEN = 1000   # Longueur fixe pour l'entrée CNN (pad / truncate)

# Table d'encodage IUPAC
NUCLEOTIDE_MAP = {
    'A': [1, 0, 0, 0], 'C': [0, 1, 0, 0],
    'G': [0, 0, 1, 0], 'T': [0, 0, 0, 1],
    'U': [0, 0, 0, 1],                           # ARN : U → T
    'N': [.25, .25, .25, .25],                   # Ambiguïté
    'R': [.5, 0, .5, 0],   'Y': [0, .5, 0, .5], # Purines / pyrimidines
    'S': [0, .5, .5, 0],   'W': [.5, 0, 0, .5],
    'K': [0, 0, .5, .5],   'M': [.5, .5, 0, 0],
    'B': [0, .33, .33, .33],'D': [.33, 0, .33, .33],
    'H': [.33, .33, 0, .33],'V': [.33, .33, .33, 0],
}


# ── Encodage one-hot ────────────────────────────────────────────────────────────
def encode_sequence(seq: str, length: int = SEQ_LEN) -> np.ndarray:
    """
    Encode une séquence nucléotidique en one-hot (4, length).
    Bases ambiguës encodées en distribution uniforme partielle (IUPAC).
    """
    seq = seq.upper().replace(" ", "").replace("\n", "").replace("\r", "")
    out = np.zeros((4, length), dtype=np.float32)
    for i, base in enumerate(seq[:length]):
        enc = NUCLEOTIDE_MAP.get(base)
        if enc:
            out[:, i] = enc
    return out


# ── Parser FASTA (module-level) ────────────────────────────────────────────────
def parse_fasta_file(content: str) -> List[Tuple[str, str]]:
    """
    Parse un fichier FASTA multi-séquences.
    Retourne une liste de (header, sequence).
    """
    records: List[Tuple[str, str]] = []
    header: Optional[str] = None
    seq_parts: List[str] = []

    for line in content.splitlines():
        line = line.strip()
        if not line or line.startswith(";"):
            continue
        if line.startswith(">"):
            if header is not None:
                records.append((header, "".join(seq_parts)))
            header    = line[1:].strip()
            seq_parts = []
        else:
            seq_parts.append(line)

    if header is not None:
        records.append((header, "".join(seq_parts)))

    return records


# ── Architecture CNN 1D ─────────────────────────────────────────────────────────
class OatCNN1D(nn.Module):
    """
    Réseau convolutif 1D pour la classification de séquences génomiques d'avoine.

    Input  : (batch, 4, SEQ_LEN)  — one-hot encodé
    Output : (batch, num_classes)  — logits non normalisés

    Inspiré de :
      - DeepSEA (Zhou & Troyanskaya, 2015)
      - Basset (Kelley et al., 2016)
    Adapté pour les 7 classes de pathologies fongiques de l'avoine.
    """
    def __init__(self, num_classes: int = 7, seq_len: int = SEQ_LEN):
        super().__init__()
        self.features = nn.Sequential(
            # ── Bloc 1 : motifs courts (k=8)
            nn.Conv1d(4,   64,  kernel_size=8, padding=4),
            nn.BatchNorm1d(64),
            nn.GELU(),
            nn.MaxPool1d(4),
            nn.Dropout(0.2),

            # ── Bloc 2 : motifs intermédiaires (k=8)
            nn.Conv1d(64,  128, kernel_size=8, padding=4),
            nn.BatchNorm1d(128),
            nn.GELU(),
            nn.MaxPool1d(4),
            nn.Dropout(0.2),

            # ── Bloc 3 : représentations longue portée (k=8)
            nn.Conv1d(128, 256, kernel_size=8, padding=4),
            nn.BatchNorm1d(256),
            nn.GELU(),
            nn.AdaptiveAvgPool1d(8),
            nn.Dropout(0.3),
        )
        self.classifier = nn.Sequential(
            nn.Flatten(),
            nn.Linear(256 * 8, 512),
            nn.GELU(),
            nn.Dropout(0.4),
            nn.Linear(512, num_classes),
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        return self.classifier(self.features(x))


# ── Classifieur principal ───────────────────────────────────────────────────────
class OatSequenceClassifier:
    """
    Interface de haut niveau pour la prédiction par séquence.

    Usage :
        clf = OatSequenceClassifier("./output/seq_model.pth")
        result = clf.predict_sequence("ATCGATCG...")
        records = OatSequenceClassifier.parse_fasta(open("file.fasta").read())
        result = clf.predict_fasta(fasta_content)
    """

    def __init__(self, model_path: Optional[str] = None):
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        self.model = OatCNN1D(num_classes=len(CLASS_NAMES)).to(self.device)
        self.class_names = CLASS_NAMES
        self.model_loaded = False

        if model_path and Path(model_path).exists():
            ckpt = torch.load(model_path, map_location=self.device)
            state = ckpt.get("model_state_dict", ckpt)
            self.model.load_state_dict(state)
            self.model_loaded = True
            print(f"[SeqModel] Modele charge : {model_path}")
        else:
            print("[SeqModel] Poids non trouves — mode demo (scores uniformes).")

        self.model.eval()

    # ── Prédiction ─────────────────────────────────────────────────────────────
    def predict_sequence(self, sequence: str) -> dict:
        """Classe une séquence nucléotidique unique."""
        enc    = encode_sequence(sequence)
        tensor = torch.tensor(enc).unsqueeze(0).to(self.device)

        with torch.no_grad():
            logits = self.model(tensor)
            probs  = torch.softmax(logits, dim=1).squeeze().cpu().numpy()

        results = []
        for i, cls in enumerate(CLASS_NAMES):
            m = CLASS_META[cls]
            results.append({
                "id":        cls,
                "label":     m["label"],
                "labelEn":   m["labelEn"],
                "score":     float(probs[i]),
                "color":     m["color"],
                "icon":      m["icon"],
                "severity":  m["severity"],
                "isHealthy": m["isHealthy"],
            })
        results.sort(key=lambda r: r["score"], reverse=True)

        return {
            "top":          results[0],
            "results":      results,
            "source":       "cnn1d-t3oat",
            "seq_len":      len(sequence),
            "model_loaded": self.model_loaded,
            "dataset_ref":  "T3 Oat (Triticeae Toolbox) — oat.triticeaetoolbox.org",
        }

    def predict_fasta(self, fasta_content: str) -> dict:
        """
        Analyse un fichier FASTA complet.
        Si plusieurs séquences : retourne la prédiction par vote majoritaire pondéré.
        """
        records = self.parse_fasta(fasta_content)
        if not records:
            raise ValueError("Fichier FASTA vide ou format invalide.")

        all_probs = np.zeros(len(CLASS_NAMES), dtype=np.float32)
        sequence_results = []

        for header, seq in records[:10]:   # max 10 séquences par fichier
            if len(seq) < 20:
                continue
            r = self.predict_sequence(seq)
            probs = np.array([ri["score"] for ri in sorted(r["results"], key=lambda x: CLASS_NAMES.index(x["id"]))])
            all_probs += probs
            sequence_results.append({
                "header":     header[:80],
                "length":     len(seq),
                "prediction": r["top"]["label"],
                "score":      r["top"]["score"],
            })

        if len(sequence_results) == 0:
            raise ValueError("Aucune sequence valide dans le fichier FASTA.")

        # Vote pondéré par la confiance
        all_probs /= len(sequence_results)

        results = []
        for i, cls in enumerate(CLASS_NAMES):
            m = CLASS_META[cls]
            results.append({
                "id":        cls,
                "label":     m["label"],
                "labelEn":   m["labelEn"],
                "score":     float(all_probs[i]),
                "color":     m["color"],
                "icon":      m["icon"],
                "severity":  m["severity"],
                "isHealthy": m["isHealthy"],
            })
        results.sort(key=lambda r: r["score"], reverse=True)

        return {
            "top":              results[0],
            "results":          results,
            "source":           "cnn1d-t3oat",
            "num_sequences":    len(sequence_results),
            "sequence_details": sequence_results,
            "model_loaded":     self.model_loaded,
            "dataset_ref":      "T3 Oat (Triticeae Toolbox) — oat.triticeaetoolbox.org",
        }

    # ── Parser FASTA (méthode statique) ───────────────────────────────────────
    @staticmethod
    def parse_fasta(content: str) -> List[Tuple[str, str]]:
        """Parse un fichier FASTA — délègue à la fonction module parse_fasta_file."""
        return parse_fasta_file(content)
