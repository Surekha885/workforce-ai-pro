from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models.employee import Employee

router = APIRouter(prefix="/roles", tags=["Roles"])

@router.put("/assign/{employee_id}")
def assign_role(employee_id: int, role: str, db: Session = Depends(get_db)):
    employee = db.query(Employee).filter(Employee.id == employee_id).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
    employee.designation = role
    db.commit()
    db.refresh(employee)
    return {"message": f"Role '{role}' assigned to {employee.name}"}
