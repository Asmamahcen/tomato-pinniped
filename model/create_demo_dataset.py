"""
Crée un dataset synthétique minimal pour tester le pipeline d'entraînement.
Les images sont des textures colorées simulant les signatures visuelles de chaque maladie.
REMPLACEZ ces images par de vraies photos d'avoine pour un modèle précis.

Usage:
    python create_demo_dataset.py --output ./dataset --n_train 80 --n_val 20
"""

import argparse
import random
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

CLASSES = {
    "healthy":       {"hue": (100, 140), "sat": (0.4, 0.7), "bright": (0.4, 0.7), "spots": False},
    "crown_rust":    {"hue": (20,  40),  "sat": (0.6, 0.9), "bright": (0.5, 0.8), "spots": True},
    "stem_rust":     {"hue": (0,   15),  "sat": (0.6, 0.9), "bright": (0.3, 0.6), "spots": True},
    "powdery_mildew":{"hue": (0,   360), "sat": (0.0, 0.15),"bright": (0.7, 0.95),"spots": False},
    "fusarium":      {"hue": (30,  60),  "sat": (0.2, 0.5), "bright": (0.6, 0.85),"spots": True},
    "septoria":      {"hue": (60,  90),  "sat": (0.3, 0.6), "bright": (0.3, 0.6), "spots": True},
    "ergot":         {"hue": (260, 300), "sat": (0.4, 0.8), "bright": (0.05,0.25),"spots": False},
}


def hsv_to_rgb(h, s, v):
    h = h % 360
    c = v * s
    x = c * (1 - abs((h / 60) % 2 - 1))
    m = v - c
    if   h < 60:  r, g, b = c, x, 0
    elif h < 120: r, g, b = x, c, 0
    elif h < 180: r, g, b = 0, c, x
    elif h < 240: r, g, b = 0, x, c
    elif h < 300: r, g, b = x, 0, c
    else:         r, g, b = c, 0, x
    return int((r + m) * 255), int((g + m) * 255), int((b + m) * 255)


def make_synthetic_image(cls_name: str, size: int = 224) -> Image.Image:
    cfg = CLASSES[cls_name]
    arr = np.zeros((size, size, 3), dtype=np.uint8)

    # Fond : couleur de base avec bruit
    for y in range(size):
        for x in range(0, size, 4):
            h = random.uniform(*cfg["hue"])
            s = random.uniform(*cfg["sat"])
            v = random.uniform(*cfg["bright"])
            r, g, b = hsv_to_rgb(h, s, v)
            noise = random.randint(-15, 15)
            arr[y, x] = [
                max(0, min(255, r + noise)),
                max(0, min(255, g + noise)),
                max(0, min(255, b + noise)),
            ]
            # Interpoler les colonnes manquantes
            if x + 4 < size:
                arr[y, x+1] = arr[y, x]
                arr[y, x+2] = arr[y, x]
                arr[y, x+3] = arr[y, x]

    img = Image.fromarray(arr)
    img = img.filter(ImageFilter.GaussianBlur(radius=1.5))

    # Taches / pustules pour les maladies avec spots
    if cfg["spots"]:
        draw = ImageDraw.Draw(img)
        n_spots = random.randint(10, 35)
        for _ in range(n_spots):
            cx = random.randint(5, size - 5)
            cy = random.randint(5, size - 5)
            r_size = random.randint(3, 12)
            h = random.uniform(*cfg["hue"])
            s = min(1.0, random.uniform(*cfg["sat"]) + 0.2)
            v = random.uniform(*cfg["bright"])
            color = hsv_to_rgb(h, s, v)
            draw.ellipse([cx - r_size, cy - r_size, cx + r_size, cy + r_size], fill=color)

    # Nervures / stries pour simuler une feuille
    draw = ImageDraw.Draw(img)
    stripe_v = random.uniform(0.3, 0.6)
    stripe_color = hsv_to_rgb(random.uniform(*cfg["hue"]), 0.2, stripe_v)
    for i in range(0, size, random.randint(20, 40)):
        draw.line([(i, 0), (i + random.randint(-20, 20), size)], fill=stripe_color, width=1)

    return img.filter(ImageFilter.SMOOTH)


def generate_split(base_dir: Path, split: str, n_per_class: int):
    split_dir = base_dir / split
    for cls_name in CLASSES:
        cls_dir = split_dir / cls_name
        cls_dir.mkdir(parents=True, exist_ok=True)
        for i in range(n_per_class):
            img = make_synthetic_image(cls_name)
            img.save(cls_dir / f"{cls_name}_{i:04d}.jpg", "JPEG", quality=90)
        print(f"  [{split}] {cls_name:<20} {n_per_class} images générées")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--output",  default="./dataset")
    parser.add_argument("--n_train", type=int, default=80)
    parser.add_argument("--n_val",   type=int, default=20)
    args = parser.parse_args()

    base = Path(args.output)
    print(f"\nGénération du dataset synthétique dans : {base.resolve()}")
    print(f"  Train : {args.n_train} images/classe × {len(CLASSES)} classes = {args.n_train * len(CLASSES)} images")
    print(f"  Val   : {args.n_val} images/classe × {len(CLASSES)} classes = {args.n_val * len(CLASSES)} images\n")

    generate_split(base, "train", args.n_train)
    print()
    generate_split(base, "val",   args.n_val)

    total = (args.n_train + args.n_val) * len(CLASSES)
    print(f"\n✓ Dataset synthétique créé ({total} images total)")
    print("  IMPORTANT : Remplacez ces images par de vraies photos d'avoine")
    print("  pour obtenir un modèle précis en production.\n")


if __name__ == "__main__":
    main()
