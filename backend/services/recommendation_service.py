from __future__ import annotations

from typing import List

from ..models.schemas import (
    EduPathRequest,
    PredictionResult,
    CareerDNADimension,
    RecommendationItem,
    RecommendationBundle,
)


def build_recommendations(
    payload: EduPathRequest,
    predictions: PredictionResult,
    career_dna: List[CareerDNADimension],
) -> RecommendationBundle:
    top_branch = predictions.branches[0].name if predictions.branches else "Development"

    skills: List[RecommendationItem] = []
    courses: List[RecommendationItem] = []
    certs: List[RecommendationItem] = []
    experiences: List[RecommendationItem] = []

    def add(
        bucket: List[RecommendationItem],
        id_: str,
        label: str,
        type_: str,
        description: str,
        priority: int,
    ):
        bucket.append(
            RecommendationItem(
                id=id_,
                label=label,
                type=type_,  # type: ignore[arg-type]
                branch=top_branch,
                description=description,
                priority=priority,
            )
        )

    if top_branch == "AI":
        add(
            skills,
            "ai-python-ml",
            "Python for ML",
            "skill",
            "Strengthen Python, NumPy, and Pandas for data science workflows.",
            5,
        )
        add(
            skills,
            "ai-linear-algebra",
            "Linear Algebra & Probability",
            "skill",
            "Focus on vectors, matrices, eigenvalues, probability distributions, and statistics.",
            4,
        )
        add(
            courses,
            "ai-ml-course",
            "Supervised & Unsupervised ML",
            "course",
            "Take a hands-on course covering classification, regression, clustering, and model evaluation.",
            5,
        )
        add(
            certs,
            "ai-cloud-ml-cert",
            "Cloud Practitioner / ML Associate",
            "certification",
            "Consider an entry-level AWS, Azure, or GCP certification with an ML or data focus.",
            3,
        )
    elif top_branch == "Cyber Security":
        add(
            skills,
            "cyber-networking",
            "Networks & Operating Systems",
            "skill",
            "Deepen your knowledge of TCP/IP, Linux, and system internals.",
            5,
        )
        add(
            skills,
            "cyber-scripting",
            "Scripting for Automation",
            "skill",
            "Use Python or Bash to automate security tasks and log analysis.",
            4,
        )
        add(
            courses,
            "cyber-owasp",
            "OWASP Top 10 & Web Security",
            "course",
            "Study the most common web vulnerabilities and how to prevent them.",
            5,
        )
        add(
            certs,
            "cyber-comptia-sec",
            "CompTIA Security+ (or equivalent)",
            "certification",
            "Prepare for a foundational security certification such as Security+ or eJPT.",
            4,
        )
    else:  # Development
        add(
            skills,
            "dev-fullstack",
            "Full‑Stack Web Development",
            "skill",
            "Master HTML, CSS, JavaScript plus a framework such as React or Vue.",
            5,
        )
        add(
            skills,
            "dev-software-design",
            "Software Design & Architecture",
            "skill",
            "Learn design patterns, SOLID principles, and clean code practices.",
            4,
        )
        add(
            courses,
            "dev-backend-api",
            "REST APIs & Backend Systems",
            "course",
            "Take a backend course (Node, Django, or Spring) focused on API design.",
            5,
        )
        add(
            certs,
            "dev-cloud-fundamentals",
            "Cloud Fundamentals",
            "certification",
            "Consider an entry-level cloud certification to understand deployment and infrastructure.",
            3,
        )

    # Generic experiences for all branches
    add(
        experiences,
        "xp-open-source",
        "Contribute to Open Source",
        "experience",
        "Pick a small open-source project to contribute to; treat it like a simulated internship.",
        4,
    )
    add(
        experiences,
        "xp-portfolio",
        "Build a Themed Portfolio Project",
        "experience",
        "Create a portfolio project that tells a story aligned with your target branch (AI demo, security lab, or full-stack app).",
        5,
    )

    return RecommendationBundle(
        skills=skills,
        courses=courses,
        certifications=certs,
        experiences=experiences,
    )

