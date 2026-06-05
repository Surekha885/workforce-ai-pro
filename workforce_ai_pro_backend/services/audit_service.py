from sqlalchemy.orm import Session
from models.audit import AuditLog
from datetime import datetime

def create_audit_log(db: Session, log):
    new_log = AuditLog(
        user_id=log.user_id,
        action=log.action,
        details=log.details,
        timestamp=datetime.utcnow()
    )
    db.add(new_log)
    db.commit()
    db.refresh(new_log)
    return new_log

def get_all_audits(db: Session):
    return db.query(AuditLog).all()
