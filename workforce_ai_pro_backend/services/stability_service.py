from sqlalchemy.orm import Session
from models.stability import WorkforceStability
from datetime import datetime

def create_stability(db: Session, stability):
    new_stability = WorkforceStability(
        department=stability.department,
        stability_score=stability.stability_score,
        prediction_date=datetime.utcnow()
    )
    db.add(new_stability)
    db.commit()
    db.refresh(new_stability)
    return new_stability

def get_all_stability(db: Session):
    return db.query(WorkforceStability).all()
