"""
AvenAI — Serveur FastAPI pour la prédiction des maladies de l'avoine
=====================================================================
Expose l'API REST utilisée par l'application Next.js.

Usage :
    uvicorn server:app --host 0.0.0.0 --port 8000 --reload

Endpoints :
    POST /predict           { image: File }
    POST /predict-sequence  { file: File (FASTA) } | { sequence: str }
    GET  /health            { status, model_loaded, seq_model_loaded, classes }
"""

import os
import io
from pathlib import Path
from contextlib import asynccontextmanager
from typing import Optional

import torch
from fastapi import FastAPI, File, UploadFile, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse
from PIL import Image

from predict_oat import OatDiseaseClassifier
from predict_sequence import OatSequenceClassifier

# ── Configuration ──────────────────────────────────────────────────────────────
MODEL_PATH     = os.environ.get("MODEL_PATH",     "./output/best_model.pth")
SEQ_MODEL_PATH = os.environ.get("SEQ_MODEL_PATH", "./output/seq_model_best.pth")
HOST           = os.environ.get("HOST", "0.0.0.0")
PORT           = int(os.environ.get("PORT", 8000))
ALLOWED_TYPES  = {"image/jpeg", "image/png", "image/webp", "image/bmp"}
MAX_FILE_SIZE  = 20 * 1024 * 1024   # 20 Mo
MAX_FASTA_SIZE = 5  * 1024 * 1024   # 5 Mo

# ── Instances globales ─────────────────────────────────────────────────────────
classifier:     Optional[OatDiseaseClassifier]  = None
seq_classifier: Optional[OatSequenceClassifier] = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Charge les modèles au démarrage, libère les ressources à l'arrêt."""
    global classifier, seq_classifier

    # Modèle image (EfficientNet-B3)
    model_path = Path(MODEL_PATH)
    if model_path.exists():
        print(f"Chargement modele image : {model_path}")
        classifier = OatDiseaseClassifier(str(model_path))
        print("Modele image pret.")
    else:
        print(f"ATTENTION : Modele image introuvable ({model_path})")
        print("Lancez : python train_oat_disease.py --data_dir ./dataset")

    # Modèle séquence (CNN 1D — T3 Oat)
    seq_path = Path(SEQ_MODEL_PATH)
    seq_classifier = OatSequenceClassifier(str(seq_path) if seq_path.exists() else None)

    yield

    # Libération mémoire GPU à l'arrêt
    if torch.cuda.is_available():
        torch.cuda.empty_cache()


# ── Application ────────────────────────────────────────────────────────────────
app = FastAPI(
    title="AvenAI — Détection maladies de l'avoine",
    description=(
        "API de classification des pathologies fongiques de l'avoine (7 classes). "
        "Prend en charge les images (EfficientNet-B3) et les séquences FASTA (CNN 1D)."
    ),
    version="2.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Routes ─────────────────────────────────────────────────────────────────────
@app.get("/")
async def root():
    """Redirige vers l'application Next.js sur le port 3000."""
    return RedirectResponse(url="http://localhost:3000", status_code=302)


@app.get("/health")
async def health():
    """Vérifie que le serveur et les modèles sont opérationnels."""
    return {
        "status":           "ok",
        "model_loaded":     classifier is not None,
        "seq_model_loaded": seq_classifier is not None and seq_classifier.model_loaded,
        "classes":          classifier.class_names if classifier else [],
        "device":           str(classifier.device) if classifier else "N/A",
    }


@app.post("/predict")
async def predict(image: UploadFile = File(...)):
    """
    Analyse une image d'avoine et retourne le diagnostic de maladie.

    Returns:
        {
          "top": { id, label, labelEn, score, isHealthy, severity,
                   color, icon, description, symptoms, treatment },
          "results": [ ... liste complète des 7 classes triées par score ... ]
        }
    """
    if classifier is None:
        raise HTTPException(
            status_code=503,
            detail="Modèle non chargé. Entraînez d'abord le modèle avec train_oat_disease.py"
        )

    if image.content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=400,
            detail=f"Type non supporté : {image.content_type}. Accepté : JPG, PNG, WEBP"
        )

    data = await image.read()
    if len(data) < 100:
        raise HTTPException(status_code=400, detail="Image trop petite ou vide.")
    if len(data) > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="Image trop grande (max 20 Mo).")

    try:
        pil_img = Image.open(io.BytesIO(data)).convert("RGB")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Impossible de lire l'image : {e}")

    try:
        result = classifier.predict(pil_img)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erreur prédiction : {e}")

    return result


@app.post("/predict-sequence")
async def predict_sequence(
    file: Optional[UploadFile] = File(None),
    sequence: Optional[str]    = Form(None),
):
    """
    Analyse une séquence nucléotidique d'avoine (FASTA ou texte brut).

    Entrée :
      - file     : fichier FASTA (multipart)
      - sequence : séquence brute en texte (form field)

    Returns :
        {
          "top":              { id, label, labelEn, score, ... },
          "results":          [ ... 7 classes triées ... ],
          "source":           "cnn1d-t3oat",
          "seq_len":          int,
          "num_sequences":    int,
          "sequence_details": [ { header, length, prediction, score } ],
          "model_loaded":     bool,
          "dataset_ref":      "T3 Oat (Triticeae Toolbox)"
        }
    """
    if seq_classifier is None:
        raise HTTPException(status_code=503, detail="Modèle séquence non initialisé.")

    # ── Cas 1 : fichier FASTA ──────────────────────────────────────────────────
    if file is not None:
        data = await file.read()
        if len(data) > MAX_FASTA_SIZE:
            raise HTTPException(status_code=400, detail="Fichier FASTA trop grand (max 5 Mo).")
        try:
            fasta_content = data.decode("utf-8", errors="ignore")
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Impossible de lire le fichier : {e}")

        try:
            result = seq_classifier.predict_fasta(fasta_content)
        except ValueError as e:
            raise HTTPException(status_code=400, detail=str(e))
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Erreur prédiction séquence : {e}")
        return result

    # ── Cas 2 : séquence brute ─────────────────────────────────────────────────
    if sequence is not None and len(sequence.strip()) >= 20:
        seq = sequence.strip()
        # Accepte aussi FASTA inline (avec >header)
        if seq.startswith(">"):
            try:
                result = seq_classifier.predict_fasta(seq)
            except ValueError as e:
                raise HTTPException(status_code=400, detail=str(e))
        else:
            result = seq_classifier.predict_sequence(seq)
        return result

    raise HTTPException(
        status_code=400,
        detail="Fournissez un fichier FASTA (champ 'file') ou une séquence texte (champ 'sequence', min 20 bases)."
    )


# ── Démarrage standalone ───────────────────────────────────────────────────────
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("server:app", host=HOST, port=PORT, reload=False)
