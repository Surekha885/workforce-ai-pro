from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import intervention_service
from schemas.intervention import InterventionResponse
from typing import List

router = APIRouter(prefix="/interventions", tags=["Interventions"])

@router.post("/", response_model=InterventionResponse)
def create_intervention(employee_id: int, recommendation: str, retention_suggestion: str, log_notes: str = None, db: Session = Depends(get_db)):
    return intervention_service.create_intervention(db, employee_id, recommendation, retention_suggestion, log_notes)

@router.put("/{intervention_id}", response_model=InterventionResponse)
def update_follow_up(intervention_id: int, status: str, notes: str = None, db: Session = Depends(get_db)):
    return intervention_service.update_follow_up(db, intervention_id, status, notes)

@router.get("/employee/{employee_id}", response_model=List[InterventionResponse])
def employee_interventions(employee_id: int, db: Session = Depends(get_db)):
    return intervention_service.get_employee_interventions(db, employee_id)

@router.get("/", response_model=List[InterventionResponse])
def all_interventions(db: Session = Depends(get_db)):
    return intervention_service.get_all_interventions(db)
