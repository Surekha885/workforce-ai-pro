from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import recommendation_service
from schemas.recommendation import RecommendationResponse, RecommendationCreate
from typing import List

router = APIRouter(prefix="/recommendations", tags=["Recommendations"])

@router.post("/", response_model=RecommendationResponse)
def create_recommendation(rec: RecommendationCreate, db: Session = Depends(get_db)):
    return recommendation_service.create_recommendation(db, rec)

@router.get("/", response_model=List[RecommendationResponse])
def list_recommendations(db: Session = Depends(get_db)):
    return recommendation_service.get_all_recommendations(db)
