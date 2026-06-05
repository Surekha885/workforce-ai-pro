from sqlalchemy import func, and_
from sqlalchemy.orm import Session
from models.risk_monitor import RiskMonitor
from utils.email_handler import send_risk_alert
from datetime import datetime
from models.employee import Employee
from fastapi import HTTPException


HIGH_RISK_THRESHOLD = 70.0
MEDIUM_RISK_THRESHOLD = 40.0


def detect_high_risk(db: Session, employee_id: int, risk_percentage: float):
    # Determine alert level
    if risk_percentage >= HIGH_RISK_THRESHOLD:
        alert_level = "High"
    elif risk_percentage >= MEDIUM_RISK_THRESHOLD:
        alert_level = "Medium"
    else:
        alert_level = "Low"

    # Fetch employee record (needed for alerts)
    employee = db.query(Employee).filter(Employee.id == employee_id).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")

    # Get last record for change tracking
    last_record = db.query(RiskMonitor).filter(
        RiskMonitor.employee_id == employee_id
    ).order_by(RiskMonitor.timestamp.desc()).first()

    change = 0.0
    previous_risk_level = None
    if last_record:
        change = risk_percentage - last_record.risk_percentage
        previous_risk_level = last_record.risk_percentage

    # Create new risk log
    risk_log = RiskMonitor(
        employee_id=employee_id,
        risk_percentage=risk_percentage,
        alert_level=alert_level,
        previous_risk_level=previous_risk_level,
        new_risk_level=risk_percentage,
        change=change,
        change_detected=(abs(change) > 10),   # threshold for change detection
        alert_sent=False,
        timestamp=datetime.utcnow()
    )
    db.add(risk_log)
    db.commit()
    db.refresh(risk_log)

    # Trigger escalation alert if high risk
    if alert_level == "High":
        send_risk_alert(employee.name, risk_percentage)
        risk_log.alert_sent = True
        db.commit()

    return risk_log


def get_monitoring_logs(db: Session, employee_id: int):
    return db.query(RiskMonitor).filter(RiskMonitor.employee_id == employee_id).all()


def get_high_risk_employees(db: Session):
    latest_by_employee = db.query(
        RiskMonitor.employee_id,
        func.max(RiskMonitor.timestamp).label("latest_ts")
    ).group_by(RiskMonitor.employee_id).subquery()

    return db.query(RiskMonitor).join(
        latest_by_employee,
        and_(
            RiskMonitor.employee_id == latest_by_employee.c.employee_id,
            RiskMonitor.timestamp == latest_by_employee.c.latest_ts
        )
    ).filter(RiskMonitor.alert_level == "High").all()
