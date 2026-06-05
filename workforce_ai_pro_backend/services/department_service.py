from sqlalchemy.orm import Session
from models.department import Department
from schemas.department import DepartmentCreate

def create_department(request: DepartmentCreate, db: Session):
    dept = Department(**request.dict())
    db.add(dept)
    db.commit()
    db.refresh(dept)
    return dept

def list_departments(db: Session):
    return db.query(Department).all()
