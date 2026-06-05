from sqlalchemy.orm import Session
from models.search_filter import SearchFilterLog
from datetime import datetime

def create_filter_log(db: Session, log):
    new_log = SearchFilterLog(
        filter_type=log.filter_type,
        applied_by=log.applied_by,
        applied_at=datetime.utcnow()
    )
    db.add(new_log)
    db.commit()
    db.refresh(new_log)
    return new_log

def get_all_filters(db: Session):
    return db.query(SearchFilterLog).all()
