from sqlalchemy.orm import Session
from models.recommendation import Recommendation
from datetime import datetime

def create_recommendation(db: Session, rec):
    new_rec = Recommendation(
        employee_id=rec.employee_id,
        suggestion=rec.suggestion,
        confidence_score=rec.confidence_score,
        created_at=datetime.utcnow()
    )
    db.add(new_rec)
    db.commit()
    db.refresh(new_rec)
    return new_rec

def get_all_recommendations(db: Session):
    return db.query(Recommendation).all()
