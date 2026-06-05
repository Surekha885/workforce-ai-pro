from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import stability_service
from schemas.stability import WorkforceStabilityResponse, WorkforceStabilityCreate
from typing import List

router = APIRouter(prefix="/stability", tags=["Workforce Stability"])

@router.post("/", response_model=WorkforceStabilityResponse)
def create_stability(stability: WorkforceStabilityCreate, db: Session = Depends(get_db)):
    return stability_service.create_stability(db, stability)

@router.get("/", response_model=List[WorkforceStabilityResponse])
def list_stability(db: Session = Depends(get_db)):
    return stability_service.get_all_stability(db)
