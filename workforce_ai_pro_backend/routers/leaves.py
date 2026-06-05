from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from schemas import leave
from services import leave_service

router = APIRouter(prefix="/leaves", tags=["Leaves"])

@router.post("/", response_model=leave.LeaveOut)
def apply_leave(request: leave.LeaveCreate, db: Session = Depends(get_db)):
    return leave_service.apply_leave(request, db)

@router.put("/{leave_id}")
def update_leave_status(leave_id: int, status: str, db: Session = Depends(get_db)):
    return leave_service.update_leave_status(leave_id, status, db)

@router.get("/report/{employee_id}")
def leave_report(employee_id: int, db: Session = Depends(get_db)):
    return leave_service.leave_report(employee_id, db)

@router.get("/balance/{employee_id}")
def get_leave_balance(employee_id: int, db: Session = Depends(get_db)):
    from models.leave import Leave
    from models.employee import Employee

    employee = db.query(Employee).filter(Employee.id == employee_id).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")

    # Example leave categories
    total_casual = 12
    total_sick = 8
    total_earned = 10

    # Calculate used leaves
    used_casual = db.query(Leave).filter(Leave.employee_id == employee_id, Leave.leave_type == "Casual", Leave.status == "Approved").count()
    used_sick = db.query(Leave).filter(Leave.employee_id == employee_id, Leave.leave_type == "Sick", Leave.status == "Approved").count()
    used_earned = db.query(Leave).filter(Leave.employee_id == employee_id, Leave.leave_type == "Earned", Leave.status == "Approved").count()

    return {
        "employee_id": employee_id,
        "casual_leave_balance": total_casual - used_casual,
        "sick_leave_balance": total_sick - used_sick,
        "earned_leave_balance": total_earned - used_earned
    }

@router.get("/policies/")
def get_leave_policies():
    return {
        "Casual Leave": {
            "max_days_per_year": 12,
            "carry_forward": False,
            "approval_required": True
        },
        "Sick Leave": {
            "max_days_per_year": 8,
            "carry_forward": True,
            "approval_required": True
        },
        "Earned Leave": {
            "max_days_per_year": 10,
            "carry_forward": True,
            "approval_required": True
        }
    }
