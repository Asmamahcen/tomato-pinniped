"""
AvenAI — Entraînement du modèle CNN 1D sur séquences génomiques d'avoine
=========================================================================
Dataset source : T3 Oat (Triticeae Toolbox)
  URL : https://oat.triticeaetoolbox.org/
  Données : SNP genotyping, phenotypes de résistance aux maladies

Accessions NCBI utilisées comme séquences de référence ITS :
  Puccinia coronata f. sp. avenae (rouille couronnée) — MK347321, MK347322
  Puccinia graminis f. sp. avenae (rouille des tiges) — KJ415407
  Blumeria graminis (oïdium)                          — KX756960
  Fusarium culmorum (fusariose)                       — MH862325
  Parastagonospora avenae (septoriose)                — KU848461
  Claviceps purpurea (ergot)                          — KT273818

Usage :
  python train_sequence_model.py --data_dir ./seq_dataset --epochs 50
  python train_sequence_model.py --download_ncbi --epochs 50
"""

import os, sys, argparse, json, time
from pathlib import Path
from typing import List, Tuple, Optional

import numpy as np
import torch
import torch.nn as nn
from torch.utils.data import Dataset, DataLoader
from sklearn.metrics import classification_report, confusion_matrix
from sklearn.model_selection import train_test_split

from predict_sequence import OatCNN1D, encode_sequence, parse_fasta_file, CLASS_NAMES, SEQ_LEN

# ── Accessions NCBI de référence ───────────────────────────────────────────────
# Séquences ITS (Internal Transcribed Spacer) des agents pathogènes de l'avoine
# Source : NCBI Nucleotide  https://www.ncbi.nlm.nih.gov/nuccore/
NCBI_ACCESSIONS = {
    "crown_rust":     ["MK347321", "MK347322", "MK347323", "KJ415409", "AY928039"],
    "stem_rust":      ["KJ415407", "KJ415408", "MG763614", "KY009124", "AF468965"],
    "powdery_mildew": ["KX756960", "KX756961", "MK070764", "AJ224388", "KF880628"],
    "fusarium":       ["MH862325", "MH862326", "KY496827", "NR_111523", "MH856024"],
    "septoria":       ["KU848461", "KU848462", "LN681572", "MH855972", "NR_160929"],
    "ergot":          ["KT273818", "KT273819", "AY916370", "MK542895", "KP861310"],
    "healthy":        ["AY303680", "AY303681", "AY303682", "KF742644", "MN243561"],  # Avena sativa
}


def download_ncbi_sequences(output_dir: str = "./seq_dataset") -> bool:
    """
    Télécharge les séquences NCBI via Biopython (Entrez API).
    Nécessite : pip install biopython
    """
    try:
        from Bio import Entrez, SeqIO
        Entrez.email = "avenai.research@example.com"

        print("Telechargement des sequences NCBI...")
        out = Path(output_dir)

        for cls, accessions in NCBI_ACCESSIONS.items():
            cls_dir = out / cls
            cls_dir.mkdir(parents=True, exist_ok=True)
            fasta_out = cls_dir / f"{cls}_sequences.fasta"

            if fasta_out.exists():
                print(f"  [SKIP] {cls} — deja telecharge")
                continue

            seqs = []
            for acc in accessions:
                try:
                    handle = Entrez.efetch(db="nucleotide", id=acc,
                                          rettype="fasta", retmode="text")
                    seqs.append(handle.read())
                    handle.close()
                    time.sleep(0.34)   # Respect rate limit NCBI (3 req/s)
                except Exception as e:
                    print(f"    WARN {acc} : {e}")

            if seqs:
                with open(fasta_out, "w") as f:
                    f.write("\n".join(seqs))
                print(f"  OK {cls} — {len(seqs)} sequences")

        return True

    except ImportError:
        print("Biopython non installe. Installer avec : pip install biopython")
        print("Alternative : deposez vos fichiers FASTA dans ./seq_dataset/<classe>/")
        return False


def load_fasta_dataset(data_dir: str) -> Tuple[List[str], List[int]]:
    """
    Charge tous les fichiers FASTA depuis data_dir/<classe>/*.fasta
    Structure attendue :
      seq_dataset/
        healthy/          ← fichiers .fasta
        crown_rust/
        stem_rust/
        ...
    """
    data_dir = Path(data_dir)
    sequences: List[str] = []
    labels:    List[int] = []

    for cls_idx, cls_name in enumerate(CLASS_NAMES):
        cls_dir = data_dir / cls_name
        if not cls_dir.exists():
            print(f"  WARN : dossier manquant — {cls_dir}")
            continue

        fasta_files = list(cls_dir.glob("*.fasta")) + list(cls_dir.glob("*.fa")) + list(cls_dir.glob("*.fas"))
        cls_seqs = 0

        for fasta_file in fasta_files:
            try:
                content = fasta_file.read_text(encoding="utf-8", errors="ignore")
                records = parse_fasta_file(content)
                for _, seq in records:
                    if len(seq) >= 50:   # Ignorer séquences trop courtes
                        sequences.append(seq)
                        labels.append(cls_idx)
                        cls_seqs += 1
            except Exception as e:
                print(f"  WARN {fasta_file.name} : {e}")

        print(f"  {cls_name:20s} : {cls_seqs} sequences")

    return sequences, labels


# ── Dataset PyTorch ─────────────────────────────────────────────────────────────
class SequenceDataset(Dataset):
    def __init__(self, sequences: List[str], labels: List[int],
                 augment: bool = False):
        self.sequences = sequences
        self.labels    = labels
        self.augment   = augment

    def __len__(self):
        return len(self.sequences)

    def __getitem__(self, idx):
        seq   = self.sequences[idx]
        label = self.labels[idx]

        # Augmentation : décalage aléatoire du point de départ
        if self.augment and len(seq) > SEQ_LEN:
            max_start = len(seq) - SEQ_LEN
            start = np.random.randint(0, max_start + 1)
            seq   = seq[start:start + SEQ_LEN]

        enc = encode_sequence(seq)
        return torch.tensor(enc, dtype=torch.float32), torch.tensor(label, dtype=torch.long)


# ── Entraînement ────────────────────────────────────────────────────────────────
def train(args):
    print("=" * 60)
    print("AvenAI — Entraînement modele sequences (CNN 1D)")
    print(f"Dataset : {args.data_dir}")
    print(f"Epoques : {args.epochs}  Batch : {args.batch_size}")
    print("=" * 60)

    # Télécharger si demandé
    if args.download_ncbi:
        download_ncbi_sequences(args.data_dir)

    # Charger les données
    print("\nChargement des sequences...")
    sequences, labels = load_fasta_dataset(args.data_dir)

    if len(sequences) == 0:
        print("\nERREUR : Aucune sequence trouvee.")
        print("Options :")
        print("  1. python train_sequence_model.py --download_ncbi")
        print("  2. Deposez des fichiers FASTA dans ./seq_dataset/<classe>/")
        sys.exit(1)

    print(f"\nTotal : {len(sequences)} sequences")

    # Split train/val
    X_tr, X_val, y_tr, y_val = train_test_split(
        sequences, labels, test_size=0.2, random_state=42,
        stratify=labels if len(set(labels)) > 1 else None
    )
    print(f"Train : {len(X_tr)}  Val : {len(X_val)}")

    # Dataloaders
    train_ds = SequenceDataset(X_tr, y_tr, augment=True)
    val_ds   = SequenceDataset(X_val, y_val, augment=False)
    train_dl = DataLoader(train_ds, batch_size=args.batch_size, shuffle=True,
                          num_workers=0, pin_memory=True)
    val_dl   = DataLoader(val_ds,   batch_size=args.batch_size, shuffle=False,
                          num_workers=0, pin_memory=True)

    # Modèle
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    print(f"Device : {device}")
    model  = OatCNN1D(num_classes=len(CLASS_NAMES)).to(device)

    total  = sum(p.numel() for p in model.parameters())
    print(f"Parametres : {total:,}")

    # Optimiseur
    criterion = nn.CrossEntropyLoss(label_smoothing=0.1)
    optimizer = torch.optim.AdamW(model.parameters(), lr=args.lr, weight_decay=1e-4)
    scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=args.epochs)

    # Dossier de sortie
    out_dir = Path(args.output_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    best_val_acc  = 0.0
    best_val_loss = float("inf")
    patience_cnt  = 0
    history: List[dict] = []

    print("\nDemarrage entraînement...")
    for epoch in range(1, args.epochs + 1):
        # ── Train ──
        model.train()
        tr_loss, tr_correct, tr_total = 0.0, 0, 0
        for xb, yb in train_dl:
            xb, yb = xb.to(device), yb.to(device)
            optimizer.zero_grad()
            logits = model(xb)
            loss   = criterion(logits, yb)
            loss.backward()
            nn.utils.clip_grad_norm_(model.parameters(), 1.0)
            optimizer.step()
            tr_loss    += loss.item() * len(yb)
            tr_correct += (logits.argmax(1) == yb).sum().item()
            tr_total   += len(yb)
        scheduler.step()

        # ── Validation ──
        model.eval()
        val_loss, val_correct, val_total = 0.0, 0, 0
        all_preds, all_true = [], []
        with torch.no_grad():
            for xb, yb in val_dl:
                xb, yb = xb.to(device), yb.to(device)
                logits  = model(xb)
                loss    = criterion(logits, yb)
                val_loss    += loss.item() * len(yb)
                preds = logits.argmax(1)
                val_correct += (preds == yb).sum().item()
                val_total   += len(yb)
                all_preds.extend(preds.cpu().numpy())
                all_true.extend(yb.cpu().numpy())

        t_acc  = tr_correct  / max(tr_total,  1)
        v_acc  = val_correct / max(val_total, 1)
        t_loss = tr_loss  / max(tr_total,  1)
        v_loss = val_loss / max(val_total, 1)

        history.append({"epoch": epoch, "t_acc": t_acc, "v_acc": v_acc,
                         "t_loss": t_loss, "v_loss": v_loss})
        print(f"Ep {epoch:3d}/{args.epochs}  "
              f"t_acc={t_acc:.4f}  v_acc={v_acc:.4f}  "
              f"t_loss={t_loss:.4f}  v_loss={v_loss:.4f}")

        # Sauvegarde meilleur modèle
        if v_acc > best_val_acc:
            best_val_acc  = v_acc
            best_val_loss = v_loss
            patience_cnt  = 0
            torch.save({
                "epoch":            epoch,
                "model_state_dict": model.state_dict(),
                "val_acc":          v_acc,
                "val_loss":         v_loss,
                "class_names":      CLASS_NAMES,
                "seq_len":          SEQ_LEN,
                "dataset":          "T3 Oat / NCBI ITS sequences",
            }, out_dir / "seq_model_best.pth")
            print(f"  -> Meilleur modele sauvegarde (val_acc={v_acc:.4f})")
        else:
            patience_cnt += 1
            if patience_cnt >= args.patience:
                print(f"\nEarly stopping (patience={args.patience})")
                break

    # Rapport final
    print(f"\nMeilleur val_acc : {best_val_acc:.4f}")
    if all_preds:
        print("\nRapport de classification :")
        print(classification_report(
            all_true, all_preds,
            target_names=CLASS_NAMES, zero_division=0
        ))

    # Sauvegarder l'historique
    with open(out_dir / "seq_training_history.json", "w") as f:
        json.dump(history, f, indent=2)

    print(f"\nModele : {out_dir}/seq_model_best.pth")
    print("OK Entrainement termine.")


# ── Main ────────────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    parser = argparse.ArgumentParser(
        description="Entraîner le CNN 1D AvenAI sur séquences d'avoine (T3 Oat / NCBI)"
    )
    parser.add_argument("--data_dir",     default="./seq_dataset",
                        help="Dossier contenant les FASTA par classe")
    parser.add_argument("--output_dir",   default="./output",
                        help="Dossier de sauvegarde du modèle")
    parser.add_argument("--download_ncbi", action="store_true",
                        help="Télécharger les séquences NCBI automatiquement (Biopython requis)")
    parser.add_argument("--epochs",       type=int,   default=50)
    parser.add_argument("--batch_size",   type=int,   default=32)
    parser.add_argument("--lr",           type=float, default=1e-3)
    parser.add_argument("--patience",     type=int,   default=15)
    args = parser.parse_args()
    train(args)
