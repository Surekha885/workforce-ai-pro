from sqlalchemy.orm import Session
from models.performance import PerformanceReview
from datetime import datetime

def create_review(db: Session, review):
    new_review = PerformanceReview(
        employee_id=review.employee_id,
        rating=review.rating,
        comments=review.comments,
        goals=review.goals,
        review_date=datetime.utcnow()
    )
    db.add(new_review)
    db.commit()
    db.refresh(new_review)
    return new_review

def get_all_reviews(db: Session):
    return db.query(PerformanceReview).all()
