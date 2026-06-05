from sqlalchemy.orm import Session
from models.analytics import AttritionAnalytics
from datetime import datetime

def calculate_attrition_statistics(db: Session, department: str, total_employees: int, attrition_count: int):
    turnover_rate = (attrition_count / total_employees) * 100 if total_employees > 0 else 0.0

    # Simple trend report logic
    if turnover_rate > 20:
        trend_report = "High attrition trend"
    elif turnover_rate > 10:
        trend_report = "Moderate attrition trend"
    else:
        trend_report = "Stable workforce"

    record = AttritionAnalytics(
        department=department,
        total_employees=total_employees,
        attrition_count=attrition_count,
        turnover_rate=turnover_rate,
        trend_report=trend_report,
        created_at=datetime.utcnow()
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record

def get_department_analysis(db: Session, department: str):
    return db.query(AttritionAnalytics).filter(AttritionAnalytics.department == department).all()

def get_all_reports(db: Session):
    return db.query(AttritionAnalytics).all()
