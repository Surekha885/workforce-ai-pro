from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from schemas import employee
from services import employee_service

router = APIRouter(prefix="/employees", tags=["Employees"])

@router.post("/", response_model=employee.EmployeeOut)
def create_employee(request: employee.EmployeeCreate, db: Session = Depends(get_db)):
    return employee_service.create_employee(request, db)

@router.get("/{employee_id}", response_model=employee.EmployeeOut)
def get_employee(employee_id: int, db: Session = Depends(get_db)):
    return employee_service.get_employee(employee_id, db)

@router.put("/{employee_id}", response_model=employee.EmployeeOut)
def update_employee(employee_id: int, request: employee.EmployeeUpdate, db: Session = Depends(get_db)):
    return employee_service.update_employee(employee_id, request, db)

@router.delete("/{employee_id}")
def delete_employee(employee_id: int, db: Session = Depends(get_db)):
    return employee_service.delete_employee(employee_id, db)

@router.get("/")
def list_employees(db: Session = Depends(get_db)):
    return employee_service.list_employees(db)
