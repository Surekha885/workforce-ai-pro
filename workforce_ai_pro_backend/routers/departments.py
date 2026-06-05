from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models.department import Department
from schemas.department import DepartmentResponse, DepartmentCreate

router = APIRouter(prefix="/departments", tags=["Departments"])

# Existing endpoints
@router.get("/", response_model=list[DepartmentResponse])
def list_departments(db: Session = Depends(get_db)):
    return db.query(Department).all()

@router.post("/", response_model=DepartmentResponse)
def create_department(request: DepartmentCreate, db: Session = Depends(get_db)):
    new_department = Department(name=request.name, description=request.description)
    db.add(new_department)
    db.commit()
    db.refresh(new_department)
    return new_department

@router.get("/{department_id}", response_model=DepartmentResponse)
def get_department(department_id: int, db: Session = Depends(get_db)):
    department = db.query(Department).filter(Department.id == department_id).first()
    if not department:
        raise HTTPException(status_code=404, detail="Department not found")
    return department

@router.put("/{department_id}", response_model=DepartmentResponse)
def update_department(department_id: int, request: DepartmentCreate, db: Session = Depends(get_db)):
    department = db.query(Department).filter(Department.id == department_id).first()
    if not department:
        raise HTTPException(status_code=404, detail="Department not found")
    department.name = request.name
    department.description = request.description
    db.commit()
    db.refresh(department)
    return department

@router.delete("/{department_id}")
def delete_department(department_id: int, db: Session = Depends(get_db)):
    department = db.query(Department).filter(Department.id == department_id).first()
    if not department:
        raise HTTPException(status_code=404, detail="Department not found")
    db.delete(department)
    db.commit()
    return {"message": "Department deleted successfully"}

# ➕ Department Statistics
@router.get("/{department_id}/stats")
def department_stats(department_id: int, db: Session = Depends(get_db)):
    from models.employee import Employee
    employees = db.query(Employee).filter(Employee.department_id == department_id).all()
    total_employees = len(employees)
    active_employees = len([e for e in employees if e.is_active])
    return {
        "department_id": department_id,
        "total_employees": total_employees,
        "active_employees": active_employees
    }
