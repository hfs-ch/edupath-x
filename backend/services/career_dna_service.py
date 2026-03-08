from __future__ import annotations

from typing import List

from ..models.schemas import (
    EduPathRequest,
    PredictionResult,
    CareerDNADimension,
)


def build_career_dna(
    payload: EduPathRequest, predictions: PredictionResult
) -> List[CareerDNADimension]:
    """
    Heuristic "Career DNA" profile built from grades and engagement data.

    Each dimension is scored 0–100 and later visualised as a radar chart.
    """
    g = payload.grades
    e = payload.engagement

    # Normalised averages for key clusters
    analytical = (g.moy_mathsappliq + g.moy_approchesci) / 2.0
    programming = (g.python + g.java + g.moy_outilsdev1 + g.moy_outilsdev2) / 4.0
    systems = (g.moy_reseaux1 + g.moy_reseaux2 + g.moy_progsys1) / 3.0
    data_and_db = (g.moy_si_bd1 + g.moy_si_bd2) / 2.0
    communication = (g.moy_langues1 + g.moy_langues2 + g.moy_compcult) / 3.0

    engagement_boost = 1.0 + (e.engagement_level - 3) * 0.08

    def to_score(raw: float) -> float:
        return max(0.0, min(100.0, raw / 20.0 * 100.0 * engagement_boost))

    dna = [
        CareerDNADimension(
            id="analytical_reasoning",
            label="Analytical Reasoning",
            score=to_score(analytical),
            description="Mathematical thinking, problem solving, and applied statistics.",
        ),
        CareerDNADimension(
            id="programming_engineering",
            label="Programming & Engineering",
            score=to_score(programming),
            description="Code fluency, tooling, and ability to build production-grade systems.",
        ),
        CareerDNADimension(
            id="systems_networks",
            label="Systems & Networks",
            score=to_score(systems),
            description="Operating systems, networking, and low-level system understanding.",
        ),
        CareerDNADimension(
            id="data_modeling",
            label="Data & Databases",
            score=to_score(data_and_db),
            description="Data modeling, databases, and working with large datasets.",
        ),
        CareerDNADimension(
            id="communication_collaboration",
            label="Communication & Collaboration",
            score=to_score(communication),
            description="Languages, communication skills, and cross-team collaboration.",
        ),
    ]

    # Lightly bias dimensions depending on the top predicted branch.
    top_branch = predictions.branches[0].name if predictions.branches else "Development"
    for dim in dna:
        if top_branch == "AI" and dim.id in {"analytical_reasoning", "data_modeling"}:
            dim.score = min(100.0, dim.score + 5.0)
        if top_branch == "Cyber Security" and dim.id in {"systems_networks"}:
            dim.score = min(100.0, dim.score + 5.0)
        if top_branch == "Development" and dim.id in {"programming_engineering"}:
            dim.score = min(100.0, dim.score + 5.0)

    return dna

