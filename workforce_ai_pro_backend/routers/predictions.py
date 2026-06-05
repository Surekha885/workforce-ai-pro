from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import prediction_service
from schemas.prediction import PredictionResponse
from typing import List

router = APIRouter(prefix="/predictions", tags=["Predictions"])

@router.post("/", response_model=PredictionResponse)
def create_prediction(employee_data: dict, db: Session = Depends(get_db)):
    return prediction_service.predict_employee_attrition(db, employee_data)

@router.get("/department/{department}", response_model=List[PredictionResponse])
def department_predictions(department: str, db: Session = Depends(get_db)):
    return prediction_service.get_department_predictions(db, department)

@router.get("/employee/{employee_id}", response_model=List[PredictionResponse])
def employee_predictions(employee_id: int, db: Session = Depends(get_db)):
    return prediction_service.get_employee_predictions(db, employee_id)
