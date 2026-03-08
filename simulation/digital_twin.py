from __future__ import annotations

from typing import List, Tuple

from backend.models.schemas import (
    BranchName,
    TimelinePoint,
)


BASE_SALARY_RANGES: dict[BranchName, Tuple[int, int]] = {
    "AI": (45000, 90000),
    "Cyber Security": (42000, 85000),
    "Development": (40000, 80000),
}


def _difficulty_for_branch(branch: BranchName) -> float:
    if branch == "AI":
        return 0.8
    if branch == "Cyber Security":
        return 0.75
    return 0.65


def simulate_timeline(
    branch: BranchName,
    branch_prob: float,
    global_strength: float,
) -> List[TimelinePoint]:
    """
    Build a simple future timeline for a branch.
    """
    base_grad = 0.7 + 0.2 * branch_prob + 0.1 * global_strength
    base_job = 0.6 + 0.25 * branch_prob + 0.1 * global_strength
    difficulty = _difficulty_for_branch(branch)

    sal_min, sal_max = BASE_SALARY_RANGES[branch]
    expected_mid_salary = int(sal_min + (sal_max - sal_min) * (0.4 + 0.4 * branch_prob))

    return [
        TimelinePoint(
            year_offset=0,
            label="Year 1 – Foundations",
            description=f"Core {branch} foundations, math, and programming. Focus on building strong habits.",
            graduation_chance=min(1.0, base_grad - 0.05),
            job_probability=min(1.0, base_job - 0.2),
            expected_salary=int(expected_mid_salary * 0.6),
            difficulty=difficulty * 0.8,
        ),
        TimelinePoint(
            year_offset=2,
            label="Year 3 – Specialization & Projects",
            description=f"Deepen your {branch} specialization through projects, labs, and internships.",
            graduation_chance=min(1.0, base_grad),
            job_probability=min(1.0, base_job - 0.1),
            expected_salary=int(expected_mid_salary * 0.85),
            difficulty=difficulty,
        ),
        TimelinePoint(
            year_offset=4,
            label="Year 5 – Graduation & Entry Role",
            description=f"Graduate and secure an entry-level role in {branch}.",
            graduation_chance=min(1.0, base_grad + 0.05),
            job_probability=min(1.0, base_job),
            expected_salary=expected_mid_salary,
            difficulty=difficulty * 1.05,
        ),
        TimelinePoint(
            year_offset=7,
            label="Year 8+ – Career Growth",
            description=f"Progress towards mid-level positions and specialised roles in {branch}.",
            graduation_chance=min(1.0, base_grad + 0.05),
            job_probability=min(1.0, base_job + 0.05),
            expected_salary=int(expected_mid_salary * 1.4),
            difficulty=difficulty,
        ),
    ]

