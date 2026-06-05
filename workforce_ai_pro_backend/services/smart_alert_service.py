from sqlalchemy.orm import Session
from models.smart_alert import SmartAlert
from datetime import datetime

def generate_ai_alert(db: Session, message: str, employee_id: int = None, priority: str = "medium"):
    alert = SmartAlert(
        employee_id=employee_id,
        alert_type="AI",
        priority=priority,
        message=message,
        created_at=datetime.utcnow()
    )
    db.add(alert)
    db.commit()
    db.refresh(alert)
    return alert

def risk_escalation_alert(db: Session, employee_id: int, risk_percentage: float):
    priority = "high" if risk_percentage >= 70 else "medium"
    message = f"Risk escalation: Employee {employee_id} has {risk_percentage}% attrition risk."
    alert = SmartAlert(
        employee_id=employee_id,
        alert_type="Risk",
        priority=priority,
        message=message,
        created_at=datetime.utcnow()
    )
    db.add(alert)
    db.commit()
    db.refresh(alert)
    return alert

def workforce_notification(db: Session, message: str, priority: str = "low"):
    alert = SmartAlert(
        alert_type="Workforce",
        priority=priority,
        message=message,
        created_at=datetime.utcnow()
    )
    db.add(alert)
    db.commit()
    db.refresh(alert)
    return alert

def get_alerts(db: Session, priority: str = None):
    query = db.query(SmartAlert)
    if priority:
        query = query.filter(SmartAlert.priority == priority)
    return query.all()
