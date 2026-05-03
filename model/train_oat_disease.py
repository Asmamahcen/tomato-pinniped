"""
AvenAI — Entraînement du modèle de détection des maladies de l'avoine
======================================================================
Architecture : EfficientNet-B3 (transfer learning depuis ImageNet)
Classes      : 7 pathologies fongiques de l'avoine
Datasets     : Zenodo #7991462 + SAD Mendeley + WFD (transfer learning)

Usage :
    python train_oat_disease.py --data_dir ./dataset --epochs 30 --batch_size 32

Structure du dataset attendue :
    dataset/
    ├── train/
    │   ├── healthy/          (avoine saine)
    │   ├── crown_rust/       (rouille couronnée)
    │   ├── stem_rust/        (rouille des tiges)
    │   ├── powdery_mildew/   (oïdium)
    │   ├── fusarium/         (fusariose)
    │   ├── septoria/         (septoriose)
    │   └── ergot/            (ergot)
    └── val/
        └── (mêmes sous-dossiers)
"""

import os
import argparse
import json
import time
from pathlib import Path

import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader
import torchvision.transforms as transforms
from torchvision.datasets import ImageFolder

import timm
import numpy as np
from sklearn.metrics import classification_report, confusion_matrix
import matplotlib.pyplot as plt
import seaborn as sns
from tqdm import tqdm

# ── Configuration des classes ──────────────────────────────────────────────────
CLASS_NAMES = [
    "crown_rust",       # Rouille Couronnée (Puccinia coronata)
    "ergot",            # Ergot (Claviceps purpurea)
    "fusarium",         # Fusariose des Épis (Fusarium graminearum)
    "healthy",          # Avoine Saine
    "powdery_mildew",   # Oïdium (Blumeria graminis)
    "septoria",         # Septoriose Foliaire (Septoria avenae)
    "stem_rust",        # Rouille des Tiges (Puccinia graminis)
]

CLASS_LABELS_FR = {
    "crown_rust":     "Rouille Couronnée",
    "ergot":          "Ergot",
    "fusarium":       "Fusariose des Épis",
    "healthy":        "Avoine Saine",
    "powdery_mildew": "Oïdium",
    "septoria":       "Septoriose Foliaire",
    "stem_rust":      "Rouille des Tiges",
}

IMG_SIZE   = 224    # EfficientNet-B3 fonctionne bien en 224 ou 300
NUM_EPOCHS = 30
BATCH_SIZE = 32
LR         = 1e-4
WEIGHT_DECAY = 1e-5
SCHEDULER_PATIENCE = 5
EARLY_STOP_PATIENCE = 10


# ── Augmentations ──────────────────────────────────────────────────────────────
def get_transforms(img_size: int):
    """
    Augmentations agressives pour les images de maladies des plantes.
    Les maladies peuvent apparaître sous différentes orientations et éclairages.
    """
    train_tf = transforms.Compose([
        transforms.Resize((int(img_size * 1.15), int(img_size * 1.15))),
        transforms.RandomCrop(img_size),
        transforms.RandomHorizontalFlip(p=0.5),
        transforms.RandomVerticalFlip(p=0.3),
        transforms.RandomRotation(degrees=30),
        transforms.ColorJitter(
            brightness=0.3,
            contrast=0.3,
            saturation=0.3,
            hue=0.1,
        ),
        transforms.RandomGrayscale(p=0.05),
        transforms.ToTensor(),
        transforms.Normalize(
            mean=[0.485, 0.456, 0.406],   # ImageNet stats
            std=[0.229, 0.224, 0.225],
        ),
        transforms.RandomErasing(p=0.2, scale=(0.02, 0.15)),
    ])

    val_tf = transforms.Compose([
        transforms.Resize((img_size, img_size)),
        transforms.ToTensor(),
        transforms.Normalize(
            mean=[0.485, 0.456, 0.406],
            std=[0.229, 0.224, 0.225],
        ),
    ])

    return train_tf, val_tf


# ── Modèle ─────────────────────────────────────────────────────────────────────
def build_model(num_classes: int, model_name: str = "efficientnet_b3") -> nn.Module:
    """
    Charge EfficientNet-B3 pré-entraîné sur ImageNet et remplace
    la tête de classification pour nos 7 classes d'avoine.
    """
    model = timm.create_model(
        model_name,
        pretrained=True,
        num_classes=num_classes,
    )

    # Geler le backbone dans un premier temps (fine-tuning progressif)
    for name, param in model.named_parameters():
        if "classifier" not in name and "head" not in name:
            param.requires_grad = False

    print(f"Modèle : {model_name}")
    total_params    = sum(p.numel() for p in model.parameters())
    trainable_params = sum(p.numel() for p in model.parameters() if p.requires_grad)
    print(f"Paramètres totaux    : {total_params:,}")
    print(f"Paramètres entraînés : {trainable_params:,} ({trainable_params/total_params*100:.1f}%)")

    return model


def unfreeze_backbone(model: nn.Module, unfreeze_from: int = -3):
    """
    Dégèle les dernières couches du backbone pour le fine-tuning.
    Appeler après quelques époques avec la tête seule.
    """
    layers = list(model.children())
    for layer in layers[unfreeze_from:]:
        for param in layer.parameters():
            param.requires_grad = True

    trainable = sum(p.numel() for p in model.parameters() if p.requires_grad)
    total     = sum(p.numel() for p in model.parameters())
    print(f"Backbone partiellement dégelé : {trainable:,}/{total:,} paramètres entraînés")


# ── Entraînement ───────────────────────────────────────────────────────────────
def train_epoch(model, loader, criterion, optimizer, device, scaler=None):
    model.train()
    running_loss, correct, total = 0.0, 0, 0

    for images, labels in tqdm(loader, desc="  Train", leave=False):
        images, labels = images.to(device), labels.to(device)
        optimizer.zero_grad()

        if scaler is not None:
            with torch.cuda.amp.autocast():
                outputs = model(images)
                loss    = criterion(outputs, labels)
            scaler.scale(loss).backward()
            scaler.step(optimizer)
            scaler.update()
        else:
            outputs = model(images)
            loss    = criterion(outputs, labels)
            loss.backward()
            optimizer.step()

        running_loss += loss.item() * images.size(0)
        _, predicted  = outputs.max(1)
        total        += labels.size(0)
        correct      += predicted.eq(labels).sum().item()

    return running_loss / total, correct / total


def val_epoch(model, loader, criterion, device):
    model.eval()
    running_loss, correct, total = 0.0, 0, 0
    all_preds, all_labels = [], []

    with torch.no_grad():
        for images, labels in tqdm(loader, desc="  Val  ", leave=False):
            images, labels = images.to(device), labels.to(device)
            outputs = model(images)
            loss    = criterion(outputs, labels)

            running_loss += loss.item() * images.size(0)
            _, predicted  = outputs.max(1)
            total        += labels.size(0)
            correct      += predicted.eq(labels).sum().item()

            all_preds.extend(predicted.cpu().numpy())
            all_labels.extend(labels.cpu().numpy())

    return running_loss / total, correct / total, all_preds, all_labels


# ── Visualisations ─────────────────────────────────────────────────────────────
def plot_history(history: dict, save_path: str):
    fig, axes = plt.subplots(1, 2, figsize=(14, 5))
    epochs = range(1, len(history["train_loss"]) + 1)

    axes[0].plot(epochs, history["train_loss"], "b-", label="Train")
    axes[0].plot(epochs, history["val_loss"],   "r-", label="Validation")
    axes[0].set_title("Loss par époque")
    axes[0].set_xlabel("Époque")
    axes[0].set_ylabel("Loss (Cross-Entropy)")
    axes[0].legend()
    axes[0].grid(True, alpha=0.3)

    axes[1].plot(epochs, [a * 100 for a in history["train_acc"]], "b-", label="Train")
    axes[1].plot(epochs, [a * 100 for a in history["val_acc"]],   "r-", label="Validation")
    axes[1].set_title("Accuracy par époque")
    axes[1].set_xlabel("Époque")
    axes[1].set_ylabel("Accuracy (%)")
    axes[1].legend()
    axes[1].grid(True, alpha=0.3)

    plt.suptitle("AvenAI — Courbes d'entraînement (EfficientNet-B3)", fontsize=13)
    plt.tight_layout()
    plt.savefig(save_path, dpi=150, bbox_inches="tight")
    print(f"Courbes sauvegardées : {save_path}")


def plot_confusion_matrix(all_labels, all_preds, class_names_fr: list, save_path: str):
    cm = confusion_matrix(all_labels, all_preds)
    cm_normalized = cm.astype(float) / cm.sum(axis=1, keepdims=True)

    fig, ax = plt.subplots(figsize=(10, 8))
    sns.heatmap(
        cm_normalized,
        annot=True,
        fmt=".2f",
        cmap="YlOrRd",
        xticklabels=class_names_fr,
        yticklabels=class_names_fr,
        ax=ax,
        linewidths=0.5,
    )
    ax.set_title("Matrice de confusion normalisée — AvenAI", fontsize=13)
    ax.set_xlabel("Classe prédite")
    ax.set_ylabel("Classe réelle")
    plt.xticks(rotation=45, ha="right")
    plt.yticks(rotation=0)
    plt.tight_layout()
    plt.savefig(save_path, dpi=150, bbox_inches="tight")
    print(f"Matrice de confusion sauvegardée : {save_path}")


# ── Point d'entrée principal ───────────────────────────────────────────────────
def main():
    parser = argparse.ArgumentParser(
        description="AvenAI — Entraînement EfficientNet-B3 pour maladies de l'avoine"
    )
    parser.add_argument("--data_dir",   type=str, default="./dataset",
                        help="Dossier racine du dataset (avec sous-dossiers train/ et val/)")
    parser.add_argument("--output_dir", type=str, default="./output",
                        help="Dossier de sortie pour les poids et graphiques")
    parser.add_argument("--model_name", type=str, default="efficientnet_b3",
                        choices=["efficientnet_b0","efficientnet_b3","efficientnet_b4",
                                 "resnet50", "convnext_small"],
                        help="Architecture backbone")
    parser.add_argument("--epochs",     type=int, default=NUM_EPOCHS)
    parser.add_argument("--batch_size", type=int, default=BATCH_SIZE)
    parser.add_argument("--lr",         type=float, default=LR)
    parser.add_argument("--img_size",   type=int, default=IMG_SIZE)
    parser.add_argument("--unfreeze_epoch", type=int, default=5,
                        help="Époque à partir de laquelle dégeler le backbone")
    parser.add_argument("--workers",    type=int, default=4)
    args = parser.parse_args()

    # ── Setup ──────────────────────────────────────────────────────────────────
    output_dir = Path(args.output_dir)
    output_dir.mkdir(parents=True, exist_ok=True)

    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    print(f"\n{'='*60}")
    print(f"  AvenAI — Détection maladies avoine (EfficientNet-B3)")
    print(f"{'='*60}")
    print(f"Device  : {device}")
    print(f"Dataset : {args.data_dir}")
    print(f"Output  : {args.output_dir}")

    if device.type == "cuda":
        print(f"GPU     : {torch.cuda.get_device_name(0)}")

    # ── Données ────────────────────────────────────────────────────────────────
    train_tf, val_tf = get_transforms(args.img_size)

    train_dataset = ImageFolder(
        root=os.path.join(args.data_dir, "train"),
        transform=train_tf,
    )
    val_dataset = ImageFolder(
        root=os.path.join(args.data_dir, "val"),
        transform=val_tf,
    )

    train_loader = DataLoader(
        train_dataset,
        batch_size=args.batch_size,
        shuffle=True,
        num_workers=args.workers,
        pin_memory=(device.type == "cuda"),
    )
    val_loader = DataLoader(
        val_dataset,
        batch_size=args.batch_size,
        shuffle=False,
        num_workers=args.workers,
        pin_memory=(device.type == "cuda"),
    )

    num_classes = len(train_dataset.classes)
    class_names = train_dataset.classes  # ordre alphabétique (ImageFolder)
    class_names_fr = [CLASS_LABELS_FR.get(c, c) for c in class_names]

    print(f"\nClasses ({num_classes}) : {class_names}")
    print(f"Images train : {len(train_dataset)} | Images val : {len(val_dataset)}")

    # Calcul des poids de classe (gestion du déséquilibre)
    counts = np.array([0] * num_classes)
    for _, label in train_dataset.samples:
        counts[label] += 1
    class_weights = torch.tensor(
        1.0 / (counts + 1e-6), dtype=torch.float
    ).to(device)
    class_weights = class_weights / class_weights.sum() * num_classes
    print(f"Poids de classe : {class_weights.cpu().numpy().round(3)}")

    # ── Modèle ─────────────────────────────────────────────────────────────────
    model     = build_model(num_classes, args.model_name).to(device)
    criterion = nn.CrossEntropyLoss(weight=class_weights)
    optimizer = optim.AdamW(
        filter(lambda p: p.requires_grad, model.parameters()),
        lr=args.lr,
        weight_decay=WEIGHT_DECAY,
    )
    scheduler = optim.lr_scheduler.ReduceLROnPlateau(
        optimizer, mode="min", factor=0.5,
        patience=SCHEDULER_PATIENCE,
    )
    scaler = torch.cuda.amp.GradScaler() if device.type == "cuda" else None

    # ── Boucle d'entraînement ──────────────────────────────────────────────────
    best_val_acc   = 0.0
    patience_count = 0
    history = {"train_loss": [], "train_acc": [], "val_loss": [], "val_acc": []}

    print(f"\nDébut de l'entraînement ({args.epochs} époques)...\n")

    for epoch in range(1, args.epochs + 1):
        t0 = time.time()

        # Dégeler le backbone après quelques époques
        if epoch == args.unfreeze_epoch:
            print(f"\n[Époque {epoch}] Dégel du backbone pour fine-tuning complet...")
            for param in model.parameters():
                param.requires_grad = True
            # Reconfigurer l'optimizer avec LR réduit pour le backbone
            optimizer = optim.AdamW(
                model.parameters(),
                lr=args.lr * 0.1,
                weight_decay=WEIGHT_DECAY,
            )

        train_loss, train_acc = train_epoch(
            model, train_loader, criterion, optimizer, device, scaler
        )
        val_loss, val_acc, val_preds, val_labels = val_epoch(
            model, val_loader, criterion, device
        )

        scheduler.step(val_loss)

        history["train_loss"].append(train_loss)
        history["train_acc"].append(train_acc)
        history["val_loss"].append(val_loss)
        history["val_acc"].append(val_acc)

        elapsed = time.time() - t0
        print(
            f"Époque {epoch:3d}/{args.epochs} | "
            f"Train Loss: {train_loss:.4f} Acc: {train_acc*100:.1f}% | "
            f"Val Loss: {val_loss:.4f} Acc: {val_acc*100:.1f}% | "
            f"({elapsed:.0f}s)"
        )

        # Sauvegarder le meilleur modèle
        if val_acc > best_val_acc:
            best_val_acc = val_acc
            patience_count = 0
            best_path = output_dir / "best_model.pth"
            torch.save({
                "epoch":       epoch,
                "model_state": model.state_dict(),
                "val_acc":     val_acc,
                "val_loss":    val_loss,
                "class_names": class_names,
                "model_name":  args.model_name,
                "img_size":    args.img_size,
            }, best_path)
            print(f"  ✓ Nouveau meilleur modèle sauvegardé (val_acc={val_acc*100:.2f}%)")
        else:
            patience_count += 1
            if patience_count >= EARLY_STOP_PATIENCE:
                print(f"\nArrêt précoce après {epoch} époques (patience={EARLY_STOP_PATIENCE})")
                break

    # ── Résultats finaux ───────────────────────────────────────────────────────
    print(f"\n{'='*60}")
    print(f"  ENTRAÎNEMENT TERMINÉ — Meilleure val_acc : {best_val_acc*100:.2f}%")
    print(f"{'='*60}\n")

    # Rapport de classification sur la validation
    print("Rapport de classification :\n")
    print(classification_report(
        val_labels, val_preds,
        target_names=class_names_fr,
        digits=3,
    ))

    # Graphiques
    plot_history(history, str(output_dir / "training_curves.png"))
    plot_confusion_matrix(
        val_labels, val_preds, class_names_fr,
        str(output_dir / "confusion_matrix.png"),
    )

    # Sauvegarder l'historique et la config
    with open(output_dir / "training_history.json", "w", encoding="utf-8") as f:
        json.dump({
            "history":       history,
            "best_val_acc":  best_val_acc,
            "class_names":   class_names,
            "model_name":    args.model_name,
            "epochs_trained": epoch,
        }, f, indent=2)

    # Exporter en TorchScript pour le déploiement
    print("\nExport TorchScript...")
    model_for_export = build_model(num_classes, args.model_name)
    checkpoint = torch.load(output_dir / "best_model.pth", map_location="cpu")
    model_for_export.load_state_dict(checkpoint["model_state"])
    model_for_export.eval()
    scripted = torch.jit.script(model_for_export)
    scripted.save(str(output_dir / "model_scripted.pt"))
    print(f"Modèle TorchScript sauvegardé : {output_dir / 'model_scripted.pt'}")

    print(f"\nFichiers de sortie dans : {output_dir.resolve()}")
    print("  - best_model.pth         (poids PyTorch)")
    print("  - model_scripted.pt      (TorchScript, pour déploiement)")
    print("  - training_curves.png    (courbes loss/accuracy)")
    print("  - confusion_matrix.png   (matrice de confusion)")
    print("  - training_history.json  (métriques complètes)")


if __name__ == "__main__":
    main()
