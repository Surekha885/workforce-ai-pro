from sqlalchemy.orm import Session
from models.integration import IntegrationLog
from datetime import datetime

def create_log(db: Session, log):
    new_log = IntegrationLog(
        system=log.system,
        status=log.status,
        message=log.message,
        timestamp=datetime.utcnow()
    )
    db.add(new_log)
    db.commit()
    db.refresh(new_log)
    return new_log

def get_all_logs(db: Session):
    return db.query(IntegrationLog).all()
