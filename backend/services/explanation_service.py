from __future__ import annotations

from typing import List, Dict

from ..models.schemas import (
    EduPathRequest,
    PredictionResult,
    CareerDNADimension,
    DigitalTwinPath,
    Explanation,
    ExplanationBundle,
)


def build_explanations(
    payload: EduPathRequest,
    predictions: PredictionResult,
    career_dna: List[CareerDNADimension],
    twins: List[DigitalTwinPath],
) -> ExplanationBundle:
    top_branch = predictions.branches[0].name if predictions.branches else "Development"

    summary = Explanation(
        title="Why this path was suggested",
        details=_build_summary_text(payload, predictions, career_dna, twins, top_branch),
        factors=_build_factor_scores(career_dna),
    )

    fairness = Explanation(
        title="How we think about fairness",
        details=(
            "EduPath X uses academic data and self‑reported preferences to suggest paths. "
            "We do not use sensitive attributes such as race, religion, or socio‑economic status. "
            "Predictions are probabilistic, not deterministic, and are designed to support—not replace—"
            "human guidance from advisors, mentors, or guardians."
        ),
        factors={},
    )

    limitations = Explanation(
        title="Limitations & responsible use",
        details=(
            "This system is trained on a limited historical dataset of CS students and may not fully capture "
            "your unique context, interests, or future changes in the job market. "
            "Use these insights as one input among many: personal passion, mental health, family situation, and "
            "local opportunities matter a lot. If a recommendation feels wrong, discuss it with a counselor and "
            "treat it as a prompt for deeper reflection rather than a final verdict."
        ),
        factors={},
    )

    return ExplanationBundle(
        summary=summary,
        fairness_and_ethics=fairness,
        limitations=limitations,
    )


def _build_summary_text(
    payload: EduPathRequest,
    predictions: PredictionResult,
    career_dna: List[CareerDNADimension],
    twins: List[DigitalTwinPath],
    top_branch: str,
) -> str:
    top_prob = predictions.branches[0].probability if predictions.branches else 0.0
    engagement = payload.engagement.engagement_level

    strengths = sorted(career_dna, key=lambda d: d.score, reverse=True)[:3]
    strengths_text = ", ".join(f"{s.label} ({s.score:.0f}/100)" for s in strengths)

    twin = next((t for t in twins if t.branch == top_branch), None)
    grad = twin.estimated_graduation_success if twin else 0.0
    job = twin.job_probability if twin else 0.0

    preferred = payload.engagement.preferred_branch
    preferred_text = (
        f" You indicated a preference for **{preferred}**, so we highlight ways to bridge towards that path."
        if preferred and preferred != top_branch
        else ""
    )

    return (
        f"We recommend focusing on **{top_branch}** with a model confidence of "
        f"approximately **{top_prob*100:.0f}%**. "
        f"Your strongest dimensions are **{strengths_text}**, combined with an engagement level of **{engagement}/5**. "
        f"In the simulated future, your estimated chance of graduating in this path is around "
        f"**{grad*100:.0f}%**, with a job probability close to **{job*100:.0f}%** in the early years after graduation."
        f"{preferred_text}"
    )


def _build_factor_scores(dna: List[CareerDNADimension]) -> Dict[str, float]:
    total = sum(d.score for d in dna) or 1.0
    return {d.label: float(d.score / total) for d in dna}

