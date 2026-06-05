from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from schemas import attendance
from services import attendance_service

router = APIRouter(prefix="/attendance", tags=["Attendance"])

@router.post("/", response_model=attendance.AttendanceOut)
def mark_attendance(request: attendance.AttendanceCreate, db: Session = Depends(get_db)):
    return attendance_service.mark_attendance(request, db)

@router.get("/report/{employee_id}")
def attendance_report(employee_id: int, db: Session = Depends(get_db)):
    return attendance_service.attendance_report(employee_id, db)
@router.post("/check-in")
def check_in(employee_id: int, db: Session = Depends(get_db)):
    from models.attendance import Attendance
    from datetime import datetime

    new_record = Attendance(
        employee_id=employee_id,
        check_in=datetime.utcnow(),
        status="Present"
    )
    db.add(new_record)
    db.commit()
    db.refresh(new_record)
    return {"message": "Check-in recorded", "attendance_id": new_record.id}

@router.post("/check-out/{attendance_id}")
def check_out(attendance_id: int, db: Session = Depends(get_db)):
    from models.attendance import Attendance
    from datetime import datetime

    record = db.query(Attendance).filter(Attendance.id == attendance_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Attendance record not found")

    record.check_out = datetime.utcnow()
    # Calculate working hours
    delta = record.check_out - record.check_in
    record.working_hours = round(delta.total_seconds() / 3600, 2)
    record.overtime_hours = max(record.working_hours - 8, 0)
    db.commit()
    db.refresh(record)
    return {
        "message": "Check-out recorded",
        "working_hours": record.working_hours,
        "overtime_hours": record.overtime_hours
    }
