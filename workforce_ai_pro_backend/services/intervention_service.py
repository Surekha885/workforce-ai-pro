from sqlalchemy.orm import Session
from models.intervention import Intervention
from datetime import datetime

def create_intervention(db: Session, employee_id: int, recommendation: str, retention_suggestion: str, log_notes: str = None):
    intervention = Intervention(
        employee_id=employee_id,
        recommendation=recommendation,
        retention_suggestion=retention_suggestion,
        follow_up_status="pending",
        log_notes=log_notes,
        created_at=datetime.utcnow()
    )
    db.add(intervention)
    db.commit()
    db.refresh(intervention)
    return intervention

def update_follow_up(db: Session, intervention_id: int, status: str, notes: str = None):
    intervention = db.query(Intervention).filter(Intervention.id == intervention_id).first()
    if intervention:
        intervention.follow_up_status = status
        if notes:
            intervention.log_notes = notes
        db.commit()
        db.refresh(intervention)
    return intervention

def get_employee_interventions(db: Session, employee_id: int):
    return db.query(Intervention).filter(Intervention.employee_id == employee_id).all()

def get_all_interventions(db: Session):
    return db.query(Intervention).all()
