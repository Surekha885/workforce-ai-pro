from sqlalchemy.orm import Session
from models.employee import Employee
from schemas.employee import EmployeeCreate, EmployeeUpdate

def create_employee(request: EmployeeCreate, db: Session):
    new_emp = Employee(**request.dict())
    db.add(new_emp)
    db.commit()
    db.refresh(new_emp)
    return new_emp

def get_employee(employee_id: int, db: Session):
    return db.query(Employee).filter(Employee.id == employee_id).first()

def update_employee(employee_id: int, request: EmployeeUpdate, db: Session):
    emp = db.query(Employee).filter(Employee.id == employee_id).first()
    for key, value in request.dict(exclude_unset=True).items():
        setattr(emp, key, value)
    db.commit()
    db.refresh(emp)
    return emp

def delete_employee(employee_id: int, db: Session):
    emp = db.query(Employee).filter(Employee.id == employee_id).first()
    db.delete(emp)
    db.commit()
    return {"message": "Employee deleted"}

def list_employees(db: Session):
    return db.query(Employee).all()
