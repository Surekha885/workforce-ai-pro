from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import analytics_service
from schemas.analytics import AnalyticsResponse
from typing import List

router = APIRouter(prefix="/analytics", tags=["Attrition Analytics"])

@router.post("/", response_model=AnalyticsResponse)
def create_analytics(department: str, total_employees: int, attrition_count: int, db: Session = Depends(get_db)):
    return analytics_service.calculate_attrition_statistics(db, department, total_employees, attrition_count)

@router.get("/department/{department}", response_model=List[AnalyticsResponse])
def department_analysis(department: str, db: Session = Depends(get_db)):
    return analytics_service.get_department_analysis(db, department)

@router.get("/", response_model=List[AnalyticsResponse])
def all_reports(db: Session = Depends(get_db)):
    return analytics_service.get_all_reports(db)
