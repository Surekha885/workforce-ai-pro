from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import risk_monitor_service
from schemas.risk_monitor import RiskMonitorResponse
from typing import List

router = APIRouter(prefix="/risk-monitor", tags=["Risk Monitoring"])

@router.post("/", response_model=RiskMonitorResponse)
def log_risk(employee_id: int, risk_percentage: float, db: Session = Depends(get_db)):
    return risk_monitor_service.detect_high_risk(db, employee_id, risk_percentage)

@router.get("/logs/{employee_id}", response_model=List[RiskMonitorResponse])
def monitoring_logs(employee_id: int, db: Session = Depends(get_db)):
    return risk_monitor_service.get_monitoring_logs(db, employee_id)

@router.get("/high-risk", response_model=List[RiskMonitorResponse])
def high_risk_employees(db: Session = Depends(get_db)):
    return risk_monitor_service.get_high_risk_employees(db)
