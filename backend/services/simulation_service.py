from __future__ import annotations

from typing import List, Tuple

from ..models.schemas import (
    EduPathRequest,
    PredictionResult,
    CareerDNADimension,
    DigitalTwinPath,
    CareerMap,
    CareerMapNode,
    CareerMapEdge,
)
from simulation.digital_twin import simulate_timeline, BASE_SALARY_RANGES


BRANCH_SUMMARIES = {
    "AI": "Data-driven roles working with machine learning, analytics, and intelligent systems.",
    "Cyber Security": "Defensive and offensive security roles protecting systems and data.",
    "Development": "Engineering roles building software, platforms, and user-facing products.",
}


ROLE_MAP = {
    "AI": [
        "Data Scientist",
        "Machine Learning Engineer",
        "Computer Vision Engineer",
        "NLP Engineer",
    ],
    "Cyber Security": [
        "Security Analyst",
        "Ethical Hacker",
        "Digital Forensics Specialist",
    ],
    "Development": [
        "Software Engineer",
        "Web Developer",
        "DevOps Engineer",
        "Mobile App Developer",
    ],
}


def _global_strength(dna: List[CareerDNADimension]) -> float:
    if not dna:
        return 0.5
    avg = sum(d.score for d in dna) / (len(dna) * 100.0)
    return max(0.2, min(0.95, avg))


def build_digital_twin_scenarios(
    payload: EduPathRequest,
    predictions: PredictionResult,
    career_dna: List[CareerDNADimension],
) -> Tuple[List[DigitalTwinPath], CareerMap]:
    # Prepare digital twin paths
    strength = _global_strength(career_dna)
    paths: List[DigitalTwinPath] = []

    for bp in predictions.branches:
        branch = bp.name
        sal_min, sal_max = BASE_SALARY_RANGES[bp.name]

        paths.append(
            DigitalTwinPath(
                branch=bp.name,
                title=f"{branch} Path",
                summary=BRANCH_SUMMARIES[branch],
                difficulty_level=_difficulty_label(branch),
                estimated_graduation_success=min(1.0, 0.7 + 0.2 * bp.probability),
                job_probability=min(1.0, 0.6 + 0.25 * bp.probability),
                salary_range={"min": sal_min, "max": sal_max},
                timeline=simulate_timeline(bp.name, bp.probability, strength),
            )
        )

    # Prepare interactive career map graph
    nodes: List[CareerMapNode] = []
    edges: List[CareerMapEdge] = []

    prob_by_branch = {b.name: b.probability for b in predictions.branches}

    for branch, roles in ROLE_MAP.items():
        branch_prob = prob_by_branch.get(branch, 0.0)
        nodes.append(
            CareerMapNode(
                id=f"branch-{branch}",
                label=branch,
                type="branch",
                branch=branch,  # type: ignore[arg-type]
                emphasis=float(branch_prob),
            )
        )
        for role in roles:
            role_id = f"role-{role.replace(' ', '_')}"
            nodes.append(
                CareerMapNode(
                    id=role_id,
                    label=role,
                    type="role",
                    branch=branch,  # type: ignore[arg-type]
                    emphasis=float(branch_prob * 0.7),
                )
            )
            edges.append(
                CareerMapEdge(
                    source=f"branch-{branch}",
                    target=role_id,
                    strength=max(0.3, float(branch_prob)),
                )
            )

    return paths, CareerMap(nodes=nodes, edges=edges)


def _difficulty_label(branch: str) -> str:
    if branch == "AI":
        return "high"
    if branch == "Cyber Security":
        return "medium"
    return "low"

