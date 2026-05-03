"""
AvenAI — Script d'inférence : prédiction maladie de l'avoine
=============================================================
Usage :
    # Prédire une seule image
    python predict_oat.py --model output/best_model.pth --image path/to/leaf.jpg

    # Prédire un dossier d'images (batch)
    python predict_oat.py --model output/best_model.pth --folder path/to/images/
"""

import argparse
import json
from pathlib import Path
from typing import Dict, List

import torch
import torch.nn.functional as F
import torchvision.transforms as transforms
from PIL import Image
import timm
import numpy as np

# ── Métadonnées des maladies ───────────────────────────────────────────────────
DISEASE_META = {
    "healthy": {
        "label_fr":   "Avoine Saine",
        "label_en":   "Healthy Oat",
        "is_healthy": True,
        "severity":   "aucune",
        "color":      "#16a34a",
        "icon":       "🌿",
        "description": "Plant d'avoine en bonne santé. Feuillage vert vif homogène sans signe visible de maladie fongique.",
        "symptoms": [],
        "treatment": [
            "Surveillance régulière",
            "Bon équilibre azoté",
            "Rotation culturale",
            "Semences certifiées",
        ],
    },
    "crown_rust": {
        "label_fr":   "Rouille Couronnée",
        "label_en":   "Crown Rust",
        "is_healthy": False,
        "severity":   "très élevée",
        "color":      "#d97706",
        "icon":       "🟠",
        "description": "Puccinia coronata f. sp. avenae. La maladie fongique la plus dévastatrice de l'avoine. Pustules orange-jaune vif dispersées sur les feuilles.",
        "symptoms": [
            "Pustules ovales orange-jaune (uredinia) sur face supérieure des feuilles",
            "Tissu chlorotique entourant chaque pustule",
            "Jaunissement et dessèchement prématuré",
        ],
        "treatment": [
            "Triazoles : tébuconazole, propiconazole",
            "Variétés résistantes (gènes Pc)",
            "Éliminer les Rhamnus (hôte alternatif)",
            "Surveillance dès le stade tallage",
        ],
    },
    "stem_rust": {
        "label_fr":   "Rouille des Tiges",
        "label_en":   "Stem Rust",
        "is_healthy": False,
        "severity":   "élevée",
        "color":      "#dc2626",
        "icon":       "🔴",
        "description": "Puccinia graminis f. sp. avenae. Pustules brun-rouge foncé allongées sur tiges et gaines. Particulièrement destructrice par temps chaud.",
        "symptoms": [
            "Pustules brun-rouille allongées sur tiges et gaines",
            "Éclats de l'épiderme autour des pustules",
            "Versement (lodging) des plantes sévèrement infectées",
        ],
        "treatment": [
            "Strobilurines : azoxystrobine",
            "Combinaison triazole + strobilurine",
            "Variétés résistantes (gènes Sr)",
        ],
    },
    "powdery_mildew": {
        "label_fr":   "Oïdium",
        "label_en":   "Powdery Mildew",
        "is_healthy": False,
        "severity":   "modérée",
        "color":      "#9ca3af",
        "icon":       "⬜",
        "description": "Blumeria graminis f. sp. avenae. Feutrage blanc-grisâtre poudreux sur les surfaces foliaires.",
        "symptoms": [
            "Feutrage blanc grisâtre poudreux sur les feuilles",
            "Chlorose sous le mycélium",
            "Points noirs (cléistothèces) en fin de saison",
        ],
        "treatment": [
            "Soufre micronisé, trifloxystrobine",
            "Éviter l'excès d'azote",
            "Espacement des rangs",
        ],
    },
    "fusarium": {
        "label_fr":   "Fusariose des Épis",
        "label_en":   "Fusarium Head Blight",
        "is_healthy": False,
        "severity":   "très élevée",
        "color":      "#7c3aed",
        "icon":       "🟣",
        "description": "Fusarium graminearum / F. culmorum. Blanchiment prématuré des épillets. Production de mycotoxines (DON, ZEA).",
        "symptoms": [
            "Blanchiment prématuré des épillets",
            "Mycélium rose-orangé entre les épillets",
            "Grains flétris, ridés, rosés",
        ],
        "treatment": [
            "Triazoles à la floraison (BBCH 60–65)",
            "Rotation sans maïs/blé",
            "Tests mycotoxines avant commercialisation",
        ],
    },
    "septoria": {
        "label_fr":   "Septoriose Foliaire",
        "label_en":   "Leaf Blotch",
        "is_healthy": False,
        "severity":   "modérée",
        "color":      "#0891b2",
        "icon":       "🔵",
        "description": "Septoria avenae f. sp. avenae. Taches foliaires brun-olive allongées causant une sénescence prématurée.",
        "symptoms": [
            "Taches allongées brun-olive à centre pâle",
            "Points noirs (pycnides) dans les lésions",
            "Progression de la base vers le sommet",
        ],
        "treatment": [
            "Époxiconazole, flutriafol (triazoles)",
            "Densité de semis raisonnée",
            "Rotations culturales",
        ],
    },
    "ergot": {
        "label_fr":   "Ergot",
        "label_en":   "Ergot",
        "is_healthy": False,
        "severity":   "élevée",
        "color":      "#1d4ed8",
        "icon":       "⚫",
        "description": "Claviceps purpurea. Sclérotes noirs-violacés dans les épis. Alcaloïdes toxiques (ergotamine).",
        "symptoms": [
            "Sclérotes noirs-violacés dans les épis",
            "Miellat sucré (stade sphacélial)",
            "Déformation et allongement des épillets",
        ],
        "treatment": [
            "Semences certifiées et triées",
            "Contrôle des adventices",
            "Élimination mécanique des sclérotes",
        ],
    },
}


# ── Chargement du modèle ───────────────────────────────────────────────────────
class OatDiseaseClassifier:
    def __init__(self, model_path: str, device: str = "auto"):
        if device == "auto":
            self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        else:
            self.device = torch.device(device)

        # Charger le checkpoint
        checkpoint = torch.load(model_path, map_location=self.device)
        self.class_names = checkpoint.get("class_names", list(DISEASE_META.keys()))
        model_name  = checkpoint.get("model_name", "efficientnet_b3")
        self.img_size = checkpoint.get("img_size", 224)

        # Construire et charger le modèle
        self.model = timm.create_model(
            model_name,
            pretrained=False,
            num_classes=len(self.class_names),
        )
        self.model.load_state_dict(checkpoint["model_state"])
        self.model.to(self.device)
        self.model.eval()

        # Transform d'inférence (identique à val)
        self.transform = transforms.Compose([
            transforms.Resize((self.img_size, self.img_size)),
            transforms.ToTensor(),
            transforms.Normalize(
                mean=[0.485, 0.456, 0.406],
                std=[0.229, 0.224, 0.225],
            ),
        ])

        val_acc = checkpoint.get("val_acc", None)
        print(f"Modèle chargé : {model_name}")
        print(f"Classes : {self.class_names}")
        if val_acc:
            print(f"Val accuracy (entraînement) : {val_acc*100:.2f}%")

    def predict(self, image_input) -> Dict:
        """
        Prédit la maladie pour une image.

        Args:
            image_input : chemin (str/Path) ou objet PIL.Image

        Returns:
            dict avec 'top' (meilleur résultat) et 'results' (liste complète triée)
        """
        if isinstance(image_input, (str, Path)):
            img = Image.open(image_input).convert("RGB")
        elif isinstance(image_input, Image.Image):
            img = image_input.convert("RGB")
        else:
            raise ValueError("image_input doit être un chemin ou un objet PIL.Image")

        tensor = self.transform(img).unsqueeze(0).to(self.device)

        with torch.no_grad():
            logits = self.model(tensor)
            probs  = F.softmax(logits, dim=1)[0].cpu().numpy()

        # Construire les résultats triés par probabilité décroissante
        results = []
        for i, cls_id in enumerate(self.class_names):
            meta = DISEASE_META.get(cls_id, {})
            results.append({
                "id":          cls_id,
                "label":       meta.get("label_fr", cls_id),
                "labelEn":     meta.get("label_en", cls_id),
                "score":       float(probs[i]),
                "isHealthy":   meta.get("is_healthy", False),
                "severity":    meta.get("severity", "inconnue"),
                "color":       meta.get("color", "#888888"),
                "icon":        meta.get("icon", "❓"),
                "description": meta.get("description", ""),
                "symptoms":    meta.get("symptoms", []),
                "treatment":   meta.get("treatment", []),
            })

        results.sort(key=lambda x: x["score"], reverse=True)

        return {
            "top":     results[0],
            "results": results,
        }

    def predict_batch(self, image_paths: List[str]) -> List[Dict]:
        """Prédit en batch plusieurs images."""
        return [self.predict(p) for p in image_paths]


# ── Point d'entrée CLI ─────────────────────────────────────────────────────────
def main():
    parser = argparse.ArgumentParser(
        description="AvenAI — Prédiction maladie de l'avoine"
    )
    parser.add_argument("--model",  type=str, required=True,
                        help="Chemin vers best_model.pth")
    parser.add_argument("--image",  type=str, default=None,
                        help="Chemin vers une image à analyser")
    parser.add_argument("--folder", type=str, default=None,
                        help="Dossier d'images à analyser en batch")
    parser.add_argument("--output", type=str, default=None,
                        help="Fichier JSON de sortie pour les résultats batch")
    args = parser.parse_args()

    classifier = OatDiseaseClassifier(args.model)

    if args.image:
        # ── Mode image unique ──────────────────────────────────────────────────
        result = classifier.predict(args.image)
        top    = result["top"]

        print(f"\n{'─'*50}")
        print(f"  Résultat pour : {args.image}")
        print(f"{'─'*50}")
        print(f"  Diagnostic   : {top['icon']} {top['label']} ({top['labelEn']})")
        print(f"  Confiance    : {top['score']*100:.1f}%")
        print(f"  Sévérité     : {top['severity']}")
        print(f"\n  Description  : {top['description'][:120]}...")

        if top["symptoms"]:
            print(f"\n  Symptômes :")
            for s in top["symptoms"]:
                print(f"    • {s}")

        print(f"\n  Traitement :")
        for t in top["treatment"]:
            print(f"    ✓ {t}")

        print(f"\n{'─'*50}")
        print(f"  Toutes les classes (probabilités) :")
        for r in result["results"]:
            bar = "█" * int(r["score"] * 30)
            print(f"  {r['icon']} {r['label']:<25} {r['score']*100:5.1f}% {bar}")

    elif args.folder:
        # ── Mode batch ─────────────────────────────────────────────────────────
        folder = Path(args.folder)
        exts   = {".jpg", ".jpeg", ".png", ".webp", ".bmp"}
        images = [str(p) for p in folder.iterdir() if p.suffix.lower() in exts]

        print(f"\nAnalyse de {len(images)} images dans {folder}...")
        all_results = []

        for img_path in images:
            result = classifier.predict(img_path)
            top    = result["top"]
            all_results.append({
                "image":     img_path,
                "diagnosis": top["label"],
                "class_id":  top["id"],
                "score":     top["score"],
                "is_healthy": top["isHealthy"],
            })
            status = "✓" if top["isHealthy"] else "⚠"
            print(f"  {status} {Path(img_path).name:<40} → {top['label']:<25} ({top['score']*100:.1f}%)")

        # Résumé
        print(f"\n{'─'*50}")
        print(f"  Résumé ({len(images)} images) :")
        from collections import Counter
        counts = Counter(r["diagnosis"] for r in all_results)
        for label, cnt in counts.most_common():
            pct = cnt / len(all_results) * 100
            print(f"  {label:<25} {cnt:3d} ({pct:.1f}%)")

        # Sauvegarder les résultats
        if args.output:
            with open(args.output, "w", encoding="utf-8") as f:
                json.dump(all_results, f, ensure_ascii=False, indent=2)
            print(f"\nRésultats sauvegardés : {args.output}")

    else:
        parser.print_help()


if __name__ == "__main__":
    main()
