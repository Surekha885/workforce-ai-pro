from sqlalchemy.orm import Session
from models.monitoring import WorkforceActivity
from datetime import datetime

def log_activity(db: Session, employee_id: int, activity_type: str, status: str):
    activity = WorkforceActivity(
        employee_id=employee_id,
        activity_type=activity_type,
        status=status,
        timestamp=datetime.utcnow()
    )
    db.add(activity)
    db.commit()
    db.refresh(activity)
    return activity

def get_activity_logs(db: Session, employee_id: int):
    return db.query(WorkforceActivity).filter(WorkforceActivity.employee_id == employee_id).all()

def get_all_activity_logs(db: Session):
    return db.query(WorkforceActivity).order_by(WorkforceActivity.timestamp.desc()).all()

def detect_instability(db: Session, employee_id: int):
    logs = db.query(WorkforceActivity).filter(WorkforceActivity.employee_id == employee_id).order_by(WorkforceActivity.timestamp.desc()).limit(5).all()
    unstable_count = sum(1 for log in logs if log.status == "unstable")
    return unstable_count >= 3  # simple rule: 3 unstable logs in recent history
