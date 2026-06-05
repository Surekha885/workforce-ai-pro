from sqlalchemy.orm import Session
from models.payroll import Payroll
from schemas.payroll import PayrollCreate

def generate_payroll(data, db):
    payroll = Payroll(**data.dict())
    payroll.net_salary = payroll.basic_salary + payroll.hra + payroll.bonus - payroll.deductions
    db.add(payroll)
    db.commit()
    db.refresh(payroll)
    return payroll

def get_payroll(employee_id: int, db: Session):
    return db.query(Payroll).filter(Payroll.employee_id == employee_id).all()
