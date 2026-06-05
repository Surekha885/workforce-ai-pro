from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models.shift import Shift
from models.employee import Employee

router = APIRouter(prefix="/shifts", tags=["Shifts"])

@router.post("/assign/{employee_id}")
def assign_shift(employee_id: int, shift_id: int, db: Session = Depends(get_db)):
    employee = db.query(Employee).filter(Employee.id == employee_id).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")

    shift = db.query(Shift).filter(Shift.id == shift_id).first()
    if not shift:
        raise HTTPException(status_code=404, detail="Shift not found")

    employee.shift_id = shift_id
    db.commit()
    db.refresh(employee)
    return {"message": f"Shift '{shift.name}' assigned to {employee.name}"}
