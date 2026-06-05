from sqlalchemy.orm import Session
from models.report import Report
from datetime import datetime

def create_report(db: Session, report):
    new_report = Report(
        report_type=report.report_type,
        file_path=report.file_path,
        created_by=report.created_by,
        created_at=datetime.utcnow()
    )
    db.add(new_report)
    db.commit()
    db.refresh(new_report)
    return new_report

def get_all_reports(db: Session):
    return db.query(Report).all()
