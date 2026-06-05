from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import smart_alert_service
from schemas.smart_alert import SmartAlertResponse
from typing import List

router = APIRouter(prefix="/smart-alerts", tags=["Smart Alerts"])

@router.post("/ai", response_model=SmartAlertResponse)
def create_ai_alert(message: str, employee_id: int | None = None, priority: str = "medium", db: Session = Depends(get_db)):
    return smart_alert_service.generate_ai_alert(db, message, employee_id, priority)

@router.post("/risk", response_model=SmartAlertResponse)
def create_risk_alert(employee_id: int, risk_percentage: float, db: Session = Depends(get_db)):
    return smart_alert_service.risk_escalation_alert(db, employee_id, risk_percentage)

@router.post("/workforce", response_model=SmartAlertResponse)
def create_workforce_alert(message: str, priority: str = "low", db: Session = Depends(get_db)):
    return smart_alert_service.workforce_notification(db, message, priority)

@router.get("/", response_model=List[SmartAlertResponse])
def list_alerts(priority: str | None = None, db: Session = Depends(get_db)):
    return smart_alert_service.get_alerts(db, priority)
