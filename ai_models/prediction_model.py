from __future__ import annotations

from pathlib import Path
from typing import Dict, List, Tuple

import joblib
import numpy as np


ROOT_DIR = Path(__file__).resolve().parents[1]
MODEL_PATH = ROOT_DIR / "CS_students_career_predictor.pkl"
METADATA_PATH = ROOT_DIR / "model_metadata.pkl"


_MODEL = None
_METADATA: Dict[str, object] | None = None


def _load_artifacts() -> Tuple[object, Dict[str, object]]:
    global _MODEL, _METADATA

    if _MODEL is not None and _METADATA is not None:
        return _MODEL, _METADATA

    if not MODEL_PATH.exists() or not METADATA_PATH.exists():
        raise RuntimeError(
            "Model artifacts not found. Please run `python train.py` "
            "from the project root to generate CS_students_career_predictor.pkl "
            "and model_metadata.pkl."
        )

    _MODEL = joblib.load(MODEL_PATH)
    _METADATA = joblib.load(METADATA_PATH)
    return _MODEL, _METADATA


def predict_branch_probabilities(
    feature_vector: Dict[str, float],
) -> Tuple[List[str], np.ndarray]:
    """
    Low-level wrapper around the trained GradientBoosting model.

    Parameters
    ----------
    feature_vector:
        Mapping of feature name → value, using the exact names
        that the sklearn model was trained on.
    """
    model, metadata = _load_artifacts()
    feature_names: List[str] = list(metadata["feature_names"])

    x = np.array([[feature_vector[name] for name in feature_names]], dtype=float)

    probabilities = model.predict_proba(x)[0].astype(float)
    classes = list(model.classes_)

    # Optional: apply the same network-excellence floor logic
    # used in the legacy Streamlit app, so behaviour is consistent.
    moy_reseaux1 = feature_vector.get("Moy_Reseaux1", 0.0)
    moy_reseaux2 = feature_vector.get("Moy_Reseaux2", 0.0)
    avg_networks = (moy_reseaux1 + moy_reseaux2) / 2.0

    if avg_networks > 14.0 and "Cyber Security" in classes:
        cyber_idx = classes.index("Cyber Security")
        min_cyber = (avg_networks - 14.0) / 6.0 * 0.9  # up to 90% floor
        if probabilities[cyber_idx] < min_cyber:
            remaining = 1.0 - float(min_cyber)
            other_sum = float(
                sum(probabilities[i] for i in range(len(classes)) if i != cyber_idx)
            )
            for i in range(len(classes)):
                if i != cyber_idx:
                    probabilities[i] = probabilities[i] / other_sum * remaining
            probabilities[cyber_idx] = min_cyber

    # Final normalisation guard
    total = float(probabilities.sum())
    if total > 0:
        probabilities /= total

    return classes, probabilities

