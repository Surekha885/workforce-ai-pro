from sqlalchemy.orm import Session
from models.employee import Employee
from models.attendance import Attendance
from models.payroll import Payroll
from models.department import Department

def get_employee_stats(db: Session):
    total = db.query(Employee).count()
    active = db.query(Employee).filter(Employee.is_active == True).count()
    return {"total": total, "active": active}

def get_attendance_summary(db: Session):
    present = db.query(Attendance).filter(Attendance.status == "Present").count()
    absent = db.query(Attendance).filter(Attendance.status == "Absent").count()
    return {"present": present, "absent": absent}

def get_payroll_overview(db: Session):
    total_salary = db.query(Payroll).with_entities(Payroll.net_salary).all()
    total = sum([p.net_salary for p in total_salary])
    return {"total_payout": total}

def get_department_analytics(db: Session):
    departments = db.query(Department).all()
    return {dept.name: len(dept.employees) for dept in departments}
