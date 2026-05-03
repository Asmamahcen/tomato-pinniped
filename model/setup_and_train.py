# -*- coding: utf-8 -*-
"""
AvenAI - Telechargement dataset + Entrainement automatique
Sources (ordre priorite) :
  1. Zenodo #7991462  - testing_images oat disease
  2. HuggingFace datasets (PlantVillage / plant-disease)
  3. Zenodo cereales (blé proxy avoine)
  4. Fallback synthetique

Usage:
    python setup_and_train.py --epochs 30 --batch_size 16
"""
import io
import os
import sys
import json
import shutil
import zipfile
import tarfile
import argparse
import random
from pathlib import Path

# Force UTF-8 output sur Windows
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
sys.stderr.reconfigure(encoding="utf-8", errors="replace")

import requests
from tqdm import tqdm
import numpy as np
from PIL import Image

HF_TOKEN = os.environ.get("HUGGINGFACE_API_TOKEN", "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")

TARGET_CLASSES = [
    "healthy", "crown_rust", "stem_rust",
    "powdery_mildew", "fusarium", "septoria", "ergot"
]

# Mapping PlantVillage -> classes avoine
PV_MAP = {
    "Wheat___Leaf_rust":               "crown_rust",
    "Wheat___Crown_and_Root_Rot":      "crown_rust",
    "Wheat___Yellow_Rust_Stripe_Rust": "crown_rust",
    "Wheat___Brown_rust":              "crown_rust",
    "Wheat___Stripe_Rust":             "crown_rust",
    "Wheat___Stem_Rust":               "stem_rust",
    "Wheat___Powdery_mildew":          "powdery_mildew",
    "Wheat___Powdery_Mildew":          "powdery_mildew",
    "Wheat___Fusarium_Head_Blight":    "fusarium",
    "Wheat___Fusarium_head_blight":    "fusarium",
    "Corn___Common_rust_":             "stem_rust",
    "Corn___Common_rust":              "stem_rust",
    "Corn___Northern_Leaf_Blight":     "septoria",
    "Corn___Gray_leaf_spot":           "septoria",
    "Wheat___Healthy":                 "healthy",
    "Wheat___healthy":                 "healthy",
    "Corn___healthy":                  "healthy",
    "Corn___Healthy":                  "healthy",
}

WHEAT_FOLDER_MAP = {
    "healthy": "healthy", "Healthy": "healthy",
    "crown_rust": "crown_rust", "leaf_rust": "crown_rust", "Leaf_rust": "crown_rust",
    "stripe_rust": "crown_rust", "Stripe_rust": "crown_rust", "yellow_rust": "crown_rust",
    "stem_rust": "stem_rust", "Stem_rust": "stem_rust",
    "powdery_mildew": "powdery_mildew", "Powdery_mildew": "powdery_mildew",
    "fusarium": "fusarium", "Fusarium": "fusarium",
    "septoria": "septoria", "Septoria": "septoria",
    "loose_smut": "ergot", "Loose_smut": "ergot",
    "brown_rust": "stem_rust",
}

IMG_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".bmp",
            ".JPG", ".JPEG", ".PNG", ".WEBP"}


# =============================================================================
def log(msg): print(msg, flush=True)


def download_file(url: str, dest: Path, desc: str = "", headers: dict = None) -> bool:
    try:
        r = requests.get(url, stream=True, headers=headers or {}, timeout=120)
        r.raise_for_status()
        total = int(r.headers.get("content-length", 0))
        dest.parent.mkdir(parents=True, exist_ok=True)
        with open(dest, "wb") as f, tqdm(
            total=total, unit="B", unit_scale=True,
            desc=desc[:40], leave=False
        ) as bar:
            for chunk in r.iter_content(8192):
                f.write(chunk)
                bar.update(len(chunk))
        return True
    except Exception as e:
        log(f"  [FAIL] {url}: {e}")
        return False


def extract_archive(src: Path, dest: Path):
    dest.mkdir(parents=True, exist_ok=True)
    s = str(src).lower()
    try:
        if s.endswith(".zip"):
            with zipfile.ZipFile(src) as z:
                z.extractall(dest)
        elif s.endswith((".tar.gz", ".tgz")):
            with tarfile.open(src, "r:gz") as t:
                t.extractall(dest)
        elif s.endswith(".tar"):
            with tarfile.open(src, "r") as t:
                t.extractall(dest)
    except Exception as e:
        log(f"  [WARN] Extraction partielle : {e}")


def copy_images(src_dir: Path, dest_dir: Path, max_n: int = 600) -> int:
    dest_dir.mkdir(parents=True, exist_ok=True)
    imgs = [p for p in src_dir.rglob("*") if p.suffix in IMG_EXTS]
    random.shuffle(imgs)
    ok = 0
    for p in imgs[:max_n]:
        try:
            img = Image.open(p).convert("RGB")
            img.save(dest_dir / f"img_{ok:06d}.jpg", "JPEG", quality=92)
            ok += 1
        except Exception:
            pass
    return ok


def map_folder(name: str) -> str | None:
    if name in WHEAT_FOLDER_MAP:
        return WHEAT_FOLDER_MAP[name]
    nl = name.lower()
    if "healthy" in nl:                     return "healthy"
    if "stem_rust" in nl or "stem rust" in nl: return "stem_rust"
    if "rust" in nl or "crown" in nl:       return "crown_rust"
    if "mildew" in nl or "powdery" in nl:   return "powdery_mildew"
    if "fusarium" in nl or "scab" in nl:    return "fusarium"
    if "septoria" in nl or "blotch" in nl:  return "septoria"
    if "ergot" in nl or "smut" in nl:       return "ergot"
    return None


# =============================================================================
# SOURCE 1 — Zenodo 7991462 (oat disease testing images)
# =============================================================================
def try_zenodo_7991462(dset: Path, tmp: Path) -> bool:
    log("\n[1/3] Zenodo #7991462 (oat disease images)...")
    try:
        meta = requests.get("https://zenodo.org/api/records/7991462", timeout=30).json()
    except Exception as e:
        log(f"  API Zenodo inaccessible: {e}"); return False

    files = meta.get("files", [])
    log(f"  Fichiers: {[f['key'] for f in files]}")

    total_ok = 0
    for f in files:
        key = f["key"]
        if not any(key.lower().endswith(x) for x in [".zip", ".tar.gz", ".tgz"]):
            continue
        size_mb = f["size"] / 1e6
        if size_mb > 2000:
            log(f"  Trop grand ({size_mb:.0f} MB), ignore"); continue

        dest = tmp / key
        log(f"  Telechargement {key} ({size_mb:.0f} MB)...")
        if not download_file(f["links"]["self"], dest, key):
            continue

        ext_dir = tmp / f"z7991462_{key.replace('.', '_')}"
        log(f"  Extraction...")
        extract_archive(dest, ext_dir)

        # Scanner la structure
        found = {}
        for sub in ext_dir.rglob("*"):
            if not sub.is_dir(): continue
            cls = map_folder(sub.name)
            if cls and cls not in found:
                found[cls] = sub

        # Si pas de sous-dossiers classifies, essayer de mettre tout dans crown_rust
        # (les testing images de ce record semblent etre de la rouille couronnee)
        if not found:
            all_imgs = [p for p in ext_dir.rglob("*") if p.suffix in IMG_EXTS]
            if all_imgs:
                log(f"  {len(all_imgs)} images sans structure de classes detectee")
                log(f"  Assignation automatique aux classes basee sur nom de fichier...")
                for img_path in all_imgs[:600]:
                    name_l = img_path.stem.lower()
                    cls = map_folder(img_path.parent.name) or map_folder(img_path.stem) or "crown_rust"
                    out = dset / "train" / cls
                    out.mkdir(parents=True, exist_ok=True)
                    try:
                        Image.open(img_path).convert("RGB").save(
                            out / f"z_{img_path.stem[:40]}.jpg", "JPEG", quality=92)
                        total_ok += 1
                    except Exception:
                        pass
                continue

        for cls, src in found.items():
            n = copy_images(src, dset / "train" / cls)
            total_ok += n
            log(f"  [OK] {cls:<20} {n} images")

    log(f"  Total Zenodo 7991462: {total_ok} images")
    return total_ok >= 50


# =============================================================================
# SOURCE 2 — HuggingFace (plusieurs datasets tentes)
# =============================================================================
HF_DATASETS_TO_TRY = [
    ("Aditya-Kamath1/Oat-Plant-Disease-Detection-Model", None),
    ("AkashBorgalli/plant-disease-recognition", None),
    ("garythung/plant-disease-classification", None),
    ("plant_disease", None),
]

def try_huggingface(dset: Path) -> bool:
    log("\n[2/3] HuggingFace (plant disease datasets)...")
    try:
        from datasets import load_dataset, logging as ds_logging
        ds_logging.set_verbosity_error()
    except ImportError:
        log("  datasets non installe"); return False

    headers = {"Authorization": f"Bearer {HF_TOKEN}"}

    # Chercher des datasets oat/plant sur HF
    try:
        search = requests.get(
            "https://huggingface.co/api/datasets",
            params={"search": "oat disease plant", "limit": 10},
            headers=headers, timeout=20
        ).json()
        extra = [(d["id"], None) for d in search if isinstance(d, dict)]
        log(f"  Datasets trouves sur HF: {[d['id'] for d in search if isinstance(d, dict)][:5]}")
    except Exception:
        extra = []

    candidates = HF_DATASETS_TO_TRY + extra

    for ds_name, config in candidates:
        log(f"  Essai: {ds_name}...")
        try:
            kwargs = {"token": HF_TOKEN, "trust_remote_code": True}
            if config:
                kwargs["name"] = config
            dataset = load_dataset(ds_name, **kwargs)
        except Exception as e:
            log(f"  [SKIP] {e}")
            continue

        split_names = list(dataset.keys())
        feat = dataset[split_names[0]].features
        img_col   = next((k for k in feat if "image" in k.lower()), None)
        label_col = next((k for k in feat if "label" in k.lower()), None)
        if not img_col or not label_col:
            log(f"  [SKIP] colonnes non reconnues: {list(feat.keys())}")
            continue

        label_names = getattr(feat[label_col], "names", []) or []
        log(f"  Classes ({len(label_names)}): {label_names[:8]}")

        # Construire mapping index -> classe avoine
        idx_map: dict[int, str] = {}
        for i, name in enumerate(label_names):
            mapped = PV_MAP.get(name) or map_folder(name)
            if mapped:
                idx_map[i] = mapped

        if not idx_map:
            # Essai: mapping generique
            for i, name in enumerate(label_names):
                nl = name.lower()
                if "rust" in nl:     idx_map[i] = "crown_rust"
                elif "mildew" in nl: idx_map[i] = "powdery_mildew"
                elif "healthy" in nl:idx_map[i] = "healthy"

        log(f"  Classes mappees: {set(idx_map.values())}")
        if not idx_map:
            continue

        quota = {c: 0 for c in TARGET_CLASSES}
        MAX_PC = 500

        def process(split_data, out_split):
            for item in tqdm(split_data, desc=f"  {out_split}", leave=False):
                cls = idx_map.get(item[label_col])
                if not cls or quota[cls] >= MAX_PC:
                    continue
                out = dset / out_split / cls
                out.mkdir(parents=True, exist_ok=True)
                try:
                    img = item[img_col]
                    if not isinstance(img, Image.Image):
                        img = Image.fromarray(np.array(img))
                    img.convert("RGB").save(
                        out / f"hf_{quota[cls]:06d}.jpg", "JPEG", quality=92)
                    quota[cls] += 1
                except Exception:
                    pass

        if "train" in dataset:      process(dataset["train"], "train")
        if "validation" in dataset: process(dataset["validation"], "val")
        elif "test" in dataset:     process(dataset["test"], "val")

        total = sum(quota.values())
        for cls, n in quota.items():
            if n > 0: log(f"  [OK] {cls:<20} {n}")
        log(f"  Total HuggingFace ({ds_name}): {total}")
        if total >= 200:
            return True

    return False


# =============================================================================
# SOURCE 3 — Zenodo datasets ble (proxy avoine)
# =============================================================================
ZENODO_IDS = ["5092026", "6343327", "5094759", "6350734"]

def try_zenodo_wheat(dset: Path, tmp: Path) -> bool:
    log("\n[3/3] Zenodo datasets ble/cereales (proxy avoine)...")
    for rid in ZENODO_IDS:
        log(f"  Zenodo #{rid}...")
        try:
            meta = requests.get(
                f"https://zenodo.org/api/records/{rid}", timeout=30).json()
            files = meta.get("files", [])
            if not files: continue
        except Exception:
            continue

        for f in files:
            key = f["key"]
            if not any(key.lower().endswith(x) for x in [".zip",".tar.gz",".tgz"]): continue
            size_mb = f["size"] / 1e6
            if size_mb > 3000:
                log(f"  Trop grand ({size_mb:.0f}MB)"); continue

            dest = tmp / f"z{rid}_{key}"
            log(f"  Telechargement {key} ({size_mb:.0f} MB)...")
            if not download_file(f["links"]["self"], dest, key): continue

            ext_dir = tmp / f"z{rid}_ext"
            extract_archive(dest, ext_dir)

            found = {}
            for sub in ext_dir.rglob("*"):
                if not sub.is_dir(): continue
                cls = map_folder(sub.name)
                if cls: found[cls] = sub

            if not found: continue
            total = 0
            for cls, src in found.items():
                n = copy_images(src, dset / "train" / cls, max_n=500)
                total += n
                log(f"  [OK] {cls:<20} {n}")
            log(f"  Total Zenodo #{rid}: {total}")
            if total > 150: return True

    return False


# =============================================================================
# FALLBACK — synthetique haute qualite
# =============================================================================
SYNTH_PARAMS = {
    "healthy":       dict(h=(100,140), s=(.4,.7),  v=(.35,.65), spots=False, sh=(100,140)),
    "crown_rust":    dict(h=(15, 40),  s=(.6,.9),  v=(.5, .8),  spots=True,  sh=(20, 45)),
    "stem_rust":     dict(h=(0,  12),  s=(.65,.9), v=(.3, .6),  spots=True,  sh=(0,  15)),
    "powdery_mildew":dict(h=(0, 360),  s=(.0,.1),  v=(.7, .95), spots=False, sh=(0, 360)),
    "fusarium":      dict(h=(25, 55),  s=(.2,.5),  v=(.6, .85), spots=True,  sh=(30, 60)),
    "septoria":      dict(h=(50, 80),  s=(.3,.6),  v=(.3, .6),  spots=True,  sh=(55, 80)),
    "ergot":         dict(h=(255,305), s=(.4,.8),  v=(.05,.25), spots=False, sh=(260,300)),
}

def _hsv2rgb(h, s, v):
    h %= 360; c = v*s; x = c*(1-abs((h/60)%2-1)); m = v-c
    if h<60:   r,g,b=c,x,0
    elif h<120:r,g,b=x,c,0
    elif h<180:r,g,b=0,c,x
    elif h<240:r,g,b=0,x,c
    elif h<300:r,g,b=x,0,c
    else:      r,g,b=c,0,x
    return int((r+m)*255), int((g+m)*255), int((b+m)*255)

def _synth_img(cls: str, size=224) -> Image.Image:
    from PIL import ImageFilter, ImageDraw
    p = SYNTH_PARAMS[cls]
    arr = np.zeros((size, size, 3), dtype=np.uint8)
    for y in range(size):
        for x in range(size):
            noise = random.randint(-12, 12)
            r, g, b = _hsv2rgb(
                random.uniform(*p["h"]),
                random.uniform(*p["s"]),
                random.uniform(*p["v"])
            )
            arr[y, x] = [
                max(0,min(255,r+noise)),
                max(0,min(255,g+noise)),
                max(0,min(255,b+noise))
            ]
    img = Image.fromarray(arr).filter(ImageFilter.GaussianBlur(1.2))
    if p["spots"]:
        draw = ImageDraw.Draw(img)
        for _ in range(random.randint(8, 28)):
            cx, cy = random.randint(5,size-5), random.randint(5,size-5)
            rs = random.randint(3, 10)
            draw.ellipse([cx-rs,cy-rs,cx+rs,cy+rs],
                fill=_hsv2rgb(random.uniform(*p["sh"]), .7, .65))
    return img.filter(ImageFilter.SMOOTH)

def create_synthetic(dset: Path, n_train=180, n_val=45):
    log("\n[Fallback] Generation dataset synthetique...")
    for split, n in [("train", n_train), ("val", n_val)]:
        for cls in TARGET_CLASSES:
            d = dset / split / cls; d.mkdir(parents=True, exist_ok=True)
            for i in range(n):
                _synth_img(cls).save(d/f"{cls}_{i:04d}.jpg","JPEG",quality=90)
        log(f"  {split}: {n} x {len(TARGET_CLASSES)} = {n*len(TARGET_CLASSES)} images")


def complete_missing(dset: Path, min_train=40, min_val=12):
    """Completer avec du synthetique les classes manquantes ou insuffisantes."""
    for split, mn in [("train", min_train), ("val", min_val)]:
        for cls in TARGET_CLASSES:
            d = dset / split / cls; d.mkdir(parents=True, exist_ok=True)
            existing = sum(1 for p in d.iterdir() if p.suffix.lower() in {".jpg",".png"})
            if existing < mn:
                needed = mn - existing
                for i in range(needed):
                    _synth_img(cls).save(d/f"s_{existing+i:06d}.jpg","JPEG",quality=90)
                log(f"  +{split}/{cls}: {needed} images synthetiques (total {existing+needed})")


def ensure_val_split(dset: Path):
    for cls in TARGET_CLASSES:
        vd = dset / "val" / cls; vd.mkdir(parents=True, exist_ok=True)
        n_val = sum(1 for p in vd.iterdir() if p.suffix.lower() in {".jpg",".png"})
        if n_val < 5:
            td = dset / "train" / cls
            imgs = [p for p in td.iterdir() if p.suffix.lower() in {".jpg",".png"}]
            random.shuffle(imgs)
            mv = max(5, int(len(imgs) * 0.2))
            for p in imgs[:mv]:
                shutil.move(str(p), str(vd / p.name))
            log(f"  Val split {cls}: {mv} images")


# =============================================================================
# MAIN
# =============================================================================
def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--dataset_dir",   default="./dataset")
    parser.add_argument("--tmp_dir",       default="./tmp_dl")
    parser.add_argument("--output_dir",    default="./output")
    parser.add_argument("--epochs",        type=int, default=30)
    parser.add_argument("--batch_size",    type=int, default=16)
    parser.add_argument("--img_size",      type=int, default=224)
    parser.add_argument("--model_name",    default="efficientnet_b3")
    parser.add_argument("--skip_download", action="store_true")
    args = parser.parse_args()

    dset = Path(args.dataset_dir)
    tmp  = Path(args.tmp_dir)

    log("=" * 60)
    log("  AvenAI - Telechargement + Entrainement automatique")
    log("=" * 60)

    # --- Phase 1 : dataset ---
    has_data = args.skip_download and any(
        (dset/"train"/cls).exists() for cls in TARGET_CLASSES)

    if not has_data:
        tmp.mkdir(parents=True, exist_ok=True)

        ok = try_zenodo_7991462(dset, tmp)
        if not ok:
            ok = try_huggingface(dset)
        if not ok:
            ok = try_zenodo_wheat(dset, tmp)
        if not ok:
            create_synthetic(dset, n_train=200, n_val=50)
        else:
            ensure_val_split(dset)
    else:
        log("  Dataset existant detecte, telechargement ignore.")

    # Completer les classes insuffisantes
    log("\n  Verification des classes...")
    complete_missing(dset, min_train=40, min_val=12)

    # Resume
    log("\n" + "-"*50)
    log("  Resume dataset final:")
    for split in ["train", "val"]:
        log(f"  [{split}]")
        for cls in TARGET_CLASSES:
            d = dset / split / cls
            n = sum(1 for p in d.iterdir()
                    if p.suffix.lower() in {".jpg",".png"}) if d.exists() else 0
            bar = "#" * min(30, n // 5)
            log(f"    {cls:<20} {n:4d}  {bar}")

    if tmp.exists():
        shutil.rmtree(tmp, ignore_errors=True)

    # --- Phase 2 : entrainement ---
    log("\n" + "="*60)
    log("  Lancement entrainement EfficientNet-B3...")
    log("="*60)

    from train_oat_disease import main as train_main
    sys.argv = [
        "train_oat_disease.py",
        "--data_dir",    str(dset),
        "--output_dir",  args.output_dir,
        "--model_name",  args.model_name,
        "--epochs",      str(args.epochs),
        "--batch_size",  str(args.batch_size),
        "--img_size",    str(args.img_size),
        "--workers",     "0",
    ]
    train_main()

    log(f"\n[DONE] Modele sauvegarde dans: {args.output_dir}")
    log("  Le serveur FastAPI rechargera le modele automatiquement.")


if __name__ == "__main__":
    main()
