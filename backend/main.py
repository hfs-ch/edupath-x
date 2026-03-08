from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import Any

from .models.schemas import (
    EduPathRequest,
    EduPathResponse,
    HealthResponse,
    ChatRequest,
    ChatResponse,
)
from .services.prediction_service import compute_branch_predictions
from .services.career_dna_service import build_career_dna
from .services.simulation_service import build_digital_twin_scenarios
from .services.recommendation_service import build_recommendations
from .services.explanation_service import build_explanations
from .services.chat_service import chat_service


app = FastAPI(
    title="EduPath X API",
    version="1.0.0",
    description="AI platform for academic & career path exploration using digital twins.",
)


# CORS configuration – allow local dev frontends
origins = [
    "http://localhost:5173",  # Vite default
    "http://localhost:5174",  # Vite fallback port
    "http://localhost:5175",  # Vite further fallback
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
    "http://127.0.0.1:5175",
    "http://localhost:3000",  # React default
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", response_model=HealthResponse)
def health_check() -> HealthResponse:
    return HealthResponse(status="ok", message="EduPath X backend is running.")


def _run_pipeline(payload: EduPathRequest):
    """Shared pipeline: predictions -> career_dna -> digital_twins + career_map -> recommendations -> explanations."""
    try:
        predictions = compute_branch_predictions(payload)
    except RuntimeError as exc:
        raise HTTPException(status_code=500, detail=str(exc))
    career_dna = build_career_dna(payload, predictions)
    digital_twins, career_map = build_digital_twin_scenarios(payload, predictions, career_dna)
    recommendations = build_recommendations(payload, predictions, career_dna)
    explanations = build_explanations(payload, predictions, career_dna, digital_twins)
    primary_branch = max(predictions.branches, key=lambda b: b.probability).name
    return {
        "primary_branch": primary_branch,
        "predictions": predictions,
        "career_dna": career_dna,
        "digital_twins": digital_twins,
        "career_map": career_map,
        "recommendations": recommendations,
        "explanations": explanations,
    }


@app.post("/api/edupath/analyze", response_model=EduPathResponse)
def analyze_student_profile(payload: EduPathRequest) -> EduPathResponse:
    """
    High-level orchestration endpoint.

    Given a student profile, this endpoint:
    - predicts success probability per branch (AI, Cyber, Development)
    - builds a Career DNA radar profile
    - simulates digital twin futures for each branch
    - generates an interactive career map graph
    - suggests skills, certifications, and courses
    - explains why specific paths were recommended (ethical AI layer)
    """
    data = _run_pipeline(payload)
    return EduPathResponse(
        primary_branch=data["primary_branch"],
        predictions=data["predictions"],
        career_dna=data["career_dna"],
        digital_twins=data["digital_twins"],
        career_map=data["career_map"],
        recommendations=data["recommendations"],
        explanations=data["explanations"],
        raw_input=payload,
    )


@app.post("/api/predict")
def career_path_prediction(payload: EduPathRequest):
    """Student data input + career path prediction. Returns primary branch, probabilities, and Career DNA."""
    data = _run_pipeline(payload)
    return {
        "primary_branch": data["primary_branch"],
        "predictions": data["predictions"],
        "career_dna": data["career_dna"],
    }


@app.post("/api/simulate")
def digital_twin_simulation(payload: EduPathRequest):
    """Digital Twin simulation: returns timeline scenarios and career map graph."""
    data = _run_pipeline(payload)
    return {
        "primary_branch": data["primary_branch"],
        "digital_twins": data["digital_twins"],
        "career_map": data["career_map"],
    }


@app.post("/api/recommendations")
def suggested_certifications_and_skills(payload: EduPathRequest):
    """Suggested certifications, skills, courses, and experiences for the predicted path."""
    data = _run_pipeline(payload)
    return {
        "primary_branch": data["primary_branch"],
        "recommendations": data["recommendations"],
    }


@app.post("/api/chat", response_model=ChatResponse)
async def ai_chat_assistance(payload: ChatRequest):
    """
    AI Chat endpoint for career guidance and Q&A with conversation history.
    Sends user messages with historical context to an AI API and returns the response.
    Supports real conversations with memory of previous exchanges.
    """
    try:
        # Convert history to list of dicts if needed
        history = [msg.dict() if hasattr(msg, 'dict') else msg for msg in payload.history] if payload.history else None
        response = await chat_service.send_message(payload.message, history=history)
        return ChatResponse(response=response)
    except Exception as e:
        return ChatResponse(response="", error=str(e))


# Convenience root route
@app.get("/")
def root() -> dict[str, Any]:
    return {
        "name": "EduPath X",
        "version": "1.0.0",
        "message": "Welcome to EduPath X – AI-powered academic & career path exploration.",
        "docs": "/docs",
    }


if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting EduPath X Backend Server...")
    print("📡 Backend available at http://localhost:8000")
    print("📚 API docs at http://localhost:8000/docs")
    uvicorn.run(
        "backend.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )

