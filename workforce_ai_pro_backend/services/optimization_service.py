from sqlalchemy.orm import Session
from models.optimization import OptimizationLog
from datetime import datetime

def create_log(db: Session, log):
    new_log = OptimizationLog(
        query_name=log.query_name,
        execution_time=log.execution_time,
        optimized=log.optimized,
        logged_at=datetime.utcnow()
    )
    db.add(new_log)
    db.commit()
    db.refresh(new_log)
    return new_log

def get_all_logs(db: Session):
    return db.query(OptimizationLog).all()
