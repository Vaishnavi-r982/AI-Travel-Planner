from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from app.ai_planner import generate_travel_plan


app = FastAPI(
    title="AI Travel Planner API",
    description="Generative AI based personalized travel planning application",
    version="1.0.0"
)


# Serve frontend files
app.mount(
    "/static",
    StaticFiles(directory="frontend"),
    name="static"
)


class TravelRequest(BaseModel):

    destination: str = Field(..., min_length=2)
    days: int = Field(..., ge=1, le=30)
    budget: float = Field(..., gt=0)
    travel_type: str = Field(..., min_length=2)
    interests: str = Field(..., min_length=2)


# Home page
@app.get("/")
def home():

    return FileResponse("frontend/index.html")


# Health check
@app.get("/api/health")
def health_check():

    return {
        "status": "healthy",
        "application": "AI Travel Planner"
    }


# Generate travel plan
@app.post("/api/plan")
def create_travel_plan(request: TravelRequest):

    try:

        travel_plan = generate_travel_plan(
            destination=request.destination,
            days=request.days,
            budget=request.budget,
            travel_type=request.travel_type,
            interests=request.interests
        )

        return {
            "success": True,
            "destination": request.destination,
            "days": request.days,
            "budget": request.budget,
            "travel_type": request.travel_type,
            "interests": request.interests,
            "travel_plan": travel_plan
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Unable to generate travel plan: {str(e)}"
        )