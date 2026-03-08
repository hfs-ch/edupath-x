from __future__ import annotations

from typing import List, Dict, Optional, Literal, Any
from pydantic import BaseModel, Field


BranchName = Literal["AI", "Cyber Security", "Development"]


class GradesInput(BaseModel):
    """Core academic signals used by the sklearn model."""

    gender: Literal["Female", "Male"] = Field(..., description="Student gender")
    age: int = Field(..., ge=16, le=60)
    note_20: float = Field(..., ge=0, le=20, description="Global grade /20")

    # Semester 5 aggregated grades
    moy_langues1: float = Field(..., ge=0, le=20)
    moy_compnum: float = Field(..., ge=0, le=20)
    moy_poo: float = Field(..., ge=0, le=20)
    moy_si_bd1: float = Field(..., ge=0, le=20)
    moy_progsys1: float = Field(..., ge=0, le=20)
    moy_reseaux1: float = Field(..., ge=0, le=20)
    moy_outilsdev1: float = Field(..., ge=0, le=20)

    # Semester 6 – including individual Java/Python scores
    java: float = Field(..., ge=0, le=20)
    python: float = Field(..., ge=0, le=20)
    moy_langues2: float = Field(..., ge=0, le=20)
    moy_compcult: float = Field(..., ge=0, le=20)
    moy_mathsappliq: float = Field(..., ge=0, le=20)
    moy_outilsdev2: float = Field(..., ge=0, le=20)
    moy_si_bd2: float = Field(..., ge=0, le=20)
    moy_approchesci: float = Field(..., ge=0, le=20)
    moy_reseaux2: float = Field(..., ge=0, le=20)


class EngagementProfile(BaseModel):
    engagement_level: int = Field(
        3,
        ge=1,
        le=5,
        description="Self-reported engagement level (1–5)",
    )
    interests: List[str] = Field(
        default_factory=list,
        description="Free-form interests or preferred domains",
    )
    preferred_branch: Optional[BranchName] = Field(
        None, description="Which branch the student thinks they want"
    )
    skills: List[str] = Field(
        default_factory=list, description="Key skills or technologies of interest"
    )
    environment: Optional[str] = Field(
        None,
        description="Preferred environment (e.g. remote, startup, research lab, enterprise)",
    )


class EduPathRequest(BaseModel):
    """
    Top-level request object sent from the React frontend.

    It keeps user-facing fields clean while allowing the backend
    to map them into the sklearn feature vector.
    """

    student_id: Optional[str] = None
    grades: GradesInput
    engagement: EngagementProfile


class BranchProbability(BaseModel):
    name: BranchName
    probability: float = Field(..., ge=0.0, le=1.0)


class PredictionResult(BaseModel):
    branches: List[BranchProbability]


class CareerDNADimension(BaseModel):
    id: str
    label: str
    score: float = Field(..., ge=0.0, le=100.0)
    description: str


class TimelinePoint(BaseModel):
    year_offset: int
    label: str
    description: str
    graduation_chance: float = Field(..., ge=0.0, le=1.0)
    job_probability: float = Field(..., ge=0.0, le=1.0)
    expected_salary: int = Field(..., ge=0)
    difficulty: float = Field(..., ge=0.0, le=1.0)


class DigitalTwinPath(BaseModel):
    branch: BranchName
    title: str
    summary: str
    difficulty_level: Literal["low", "medium", "high"]
    estimated_graduation_success: float = Field(..., ge=0.0, le=1.0)
    job_probability: float = Field(..., ge=0.0, le=1.0)
    salary_range: Dict[str, int]
    timeline: List[TimelinePoint]


class CareerMapNode(BaseModel):
    id: str
    label: str
    type: Literal["branch", "role"]
    branch: Optional[BranchName] = None
    emphasis: float = Field(
        0.0, ge=0.0, le=1.0, description="How strongly this node is recommended"
    )


class CareerMapEdge(BaseModel):
    source: str
    target: str
    strength: float = Field(..., ge=0.0, le=1.0)


class CareerMap(BaseModel):
    nodes: List[CareerMapNode]
    edges: List[CareerMapEdge]


class RecommendationItem(BaseModel):
    id: str
    label: str
    type: Literal["skill", "course", "certification", "experience"]
    branch: Optional[BranchName] = None
    description: str
    priority: int = Field(..., ge=1, le=5)


class RecommendationBundle(BaseModel):
    skills: List[RecommendationItem]
    courses: List[RecommendationItem]
    certifications: List[RecommendationItem]
    experiences: List[RecommendationItem]


class Explanation(BaseModel):
    title: str
    details: str
    factors: Dict[str, float] = Field(
        default_factory=dict,
        description="Relative contribution of key features (not exact SHAP values but a heuristic explanation).",
    )


class ExplanationBundle(BaseModel):
    summary: Explanation
    fairness_and_ethics: Explanation
    limitations: Explanation


class EduPathResponse(BaseModel):
    primary_branch: BranchName
    predictions: PredictionResult
    career_dna: List[CareerDNADimension]
    digital_twins: List[DigitalTwinPath]
    career_map: CareerMap
    recommendations: RecommendationBundle
    explanations: ExplanationBundle

    # For transparency/debugging in the UI
    raw_input: EduPathRequest


class HealthResponse(BaseModel):
    status: str
    message: str


class ChatMessage(BaseModel):
    role: str = Field(..., description="Role: 'user', 'assistant', or 'system'")
    content: str = Field(..., description="Message content")


class ChatRequest(BaseModel):
    message: str = Field(..., description="The user's current message to send to the AI")
    history: List[ChatMessage] = Field(
        default_factory=list, 
        description="Previous messages in the conversation for context"
    )


class ChatResponse(BaseModel):
    response: str = Field(..., description="The AI's response to the user's message")
    error: Optional[str] = Field(None, description="Error message if something went wrong")

