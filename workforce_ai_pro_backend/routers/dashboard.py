from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import dashboard_service

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])

@router.get("/employee-stats")
def employee_stats(db: Session = Depends(get_db)):
    return dashboard_service.get_employee_stats(db)

@router.get("/attendance-summary")
def attendance_summary(db: Session = Depends(get_db)):
    return dashboard_service.get_attendance_summary(db)

@router.get("/payroll-overview")
def payroll_overview(db: Session = Depends(get_db)):
    return dashboard_service.get_payroll_overview(db)

@router.get("/department-analytics")
def department_analytics(db: Session = Depends(get_db)):
    return dashboard_service.get_department_analytics(db)
