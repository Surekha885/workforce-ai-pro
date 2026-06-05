from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import performance_service
from schemas.performance import PerformanceReviewResponse, PerformanceReviewCreate
from typing import List

router = APIRouter(prefix="/performance", tags=["Performance Reviews"])

@router.post("/", response_model=PerformanceReviewResponse)
def create_review(review: PerformanceReviewCreate, db: Session = Depends(get_db)):
    return performance_service.create_review(db, review)

@router.get("/", response_model=List[PerformanceReviewResponse])
def list_reviews(db: Session = Depends(get_db)):
    return performance_service.get_all_reviews(db)
