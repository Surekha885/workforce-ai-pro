from sqlalchemy.orm import Session
from models.leave import Leave
from schemas.leave import LeaveCreate

def apply_leave(request: LeaveCreate, db: Session):
    leave = Leave(**request.dict())
    db.add(leave)
    db.commit()
    db.refresh(leave)
    return leave

def update_leave_status(leave_id: int, status: str, db: Session):
    leave = db.query(Leave).filter(Leave.id == leave_id).first()
    leave.status = status
    db.commit()
    db.refresh(leave)
    return leave

def leave_report(employee_id: int, db: Session):
    return db.query(Leave).filter(Leave.employee_id == employee_id).all()
