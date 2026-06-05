from sqlalchemy.orm import Session
from models.attendance import Attendance
from schemas.attendance import AttendanceCreate
from datetime import datetime

def mark_attendance(request: AttendanceCreate, db: Session):
    record = Attendance(**request.dict())
    if record.check_out and record.check_in:
        delta = record.check_out - record.check_in
        record.working_hours = delta.total_seconds() / 3600
    db.add(record)
    db.commit()
    db.refresh(record)
    return record

def attendance_report(employee_id: int, db: Session):
    return db.query(Attendance).filter(Attendance.employee_id == employee_id).all()
