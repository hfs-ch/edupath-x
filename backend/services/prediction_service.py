from __future__ import annotations

from typing import Dict

from ..models.schemas import (
    EduPathRequest,
    PredictionResult,
    BranchProbability,
)
from ai_models.prediction_model import predict_branch_probabilities


GENDER_MAP = {"Female": 0, "Male": 1}

# Mapping from API-friendly field names → model feature names
FEATURE_NAME_MAP: Dict[str, str] = {
    "gender": "Gender",
    "age": "Age",
    "note_20": "Note_20",
    "moy_langues1": "Moy_Langues1",
    "moy_compnum": "Moy_CompNum",
    "moy_poo": "Moy_POO",
    "moy_si_bd1": "Moy_SI_BD1",
    "moy_progsys1": "Moy_ProgSys1",
    "moy_reseaux1": "Moy_Reseaux1",
    "moy_outilsdev1": "Moy_OutilsDev1",
    "java": "Java",
    "python": "Python",
    "moy_langues2": "Moy_Langues2",
    "moy_compcult": "Moy_CompCult",
    "moy_mathsappliq": "Moy_MathsAppliq",
    "moy_outilsdev2": "Moy_OutilsDev2",
    "moy_si_bd2": "Moy_SI_BD2",
    "moy_approchesci": "Moy_ApprocheSci",
    "moy_reseaux2": "Moy_Reseaux2",
}


def _build_feature_vector(payload: EduPathRequest) -> Dict[str, float]:
    grades = payload.grades
    data_dict = grades.dict()

    feature_vector: Dict[str, float] = {}
    for api_name, model_name in FEATURE_NAME_MAP.items():
        value = data_dict[api_name]
        if api_name == "gender":
            value = GENDER_MAP.get(str(value), 0)
        feature_vector[model_name] = float(value)

    return feature_vector


def compute_branch_predictions(payload: EduPathRequest) -> PredictionResult:
    """
    Public service used by the FastAPI route.
    """
    feature_vector = _build_feature_vector(payload)
    classes, probs = predict_branch_probabilities(feature_vector)

    # Map sklearn label → canonical branch name
    canon_map = {
        "AI": "AI",
        "Cyber Security": "Cyber Security",
        "Development": "Development",
    }

    branch_probs = []
    for label, prob in zip(classes, probs):
        if label in canon_map:
            branch_probs.append(
                BranchProbability(name=canon_map[label], probability=float(prob))
            )

    # Sort descending by probability for convenience
    branch_probs.sort(key=lambda b: b.probability, reverse=True)
    return PredictionResult(branches=branch_probs)

