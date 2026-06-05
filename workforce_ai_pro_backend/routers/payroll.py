from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from schemas import payroll
from services import payroll_service
from models.payroll import Payroll

router = APIRouter(prefix="/payroll", tags=["Payroll"])

# -------------------------
# Payroll Generation
# -------------------------
@router.post("/", response_model=payroll.PayrollOut)
def generate_payroll(data: payroll.PayrollCreate, db: Session = Depends(get_db)):
    return payroll_service.generate_payroll(data, db)

# -------------------------
# Get Payroll by Employee (Single Record)
# -------------------------
@router.get("/{employee_id}", response_model=payroll.PayrollResponse)
def get_payroll(employee_id: int, db: Session = Depends(get_db)):
    payroll_record = db.query(Payroll).filter(Payroll.employee_id == employee_id).first()
    if not payroll_record:
        raise HTTPException(status_code=404, detail="Payroll not found")
    return payroll_record

# -------------------------
# Salary Breakdown
# -------------------------
@router.get("/breakdown/{employee_id}")
def get_salary_breakdown(employee_id: int, db: Session = Depends(get_db)):
    payroll_record = db.query(Payroll).filter(Payroll.employee_id == employee_id).first()
    if not payroll_record:
        raise HTTPException(status_code=404, detail="Payroll not found")

    return {
        "employee_id": employee_id,
        "basic_salary": payroll_record.basic_salary,
        "hra": payroll_record.hra,
        "deductions": payroll_record.deductions,
        "bonus": payroll_record.bonus,
        "net_salary": payroll_record.net_salary
    }

# -------------------------
# Tax Deductions
# -------------------------
@router.get("/tax/{employee_id}")
def get_tax_details(employee_id: int, db: Session = Depends(get_db)):
    payroll_record = db.query(Payroll).filter(Payroll.employee_id == employee_id).first()
    if not payroll_record:
        raise HTTPException(status_code=404, detail="Payroll not found")

    # Example tax logic
    tds = round(payroll_record.basic_salary * 0.10, 2)
    pf = round(payroll_record.basic_salary * 0.12, 2)
    esi = round(payroll_record.basic_salary * 0.0175, 2)

    return {
        "employee_id": employee_id,
        "tds": tds,
        "pf": pf,
        "esi": esi,
        "total_tax": tds + pf + esi
    }

# -------------------------
# Bonuses & Incentives
# -------------------------
@router.post("/bonus/{employee_id}")
def add_bonus(employee_id: int, bonus_amount: float, db: Session = Depends(get_db)):
    payroll_record = db.query(Payroll).filter(Payroll.employee_id == employee_id).first()
    if not payroll_record:
        raise HTTPException(status_code=404, detail="Payroll not found")

    payroll_record.bonus = bonus_amount
    payroll_record.net_salary = (
        payroll_record.basic_salary + payroll_record.hra + payroll_record.bonus - payroll_record.deductions
    )
    db.commit()
    db.refresh(payroll_record)
    return {"message": f"Bonus ₹{bonus_amount} added for employee {employee_id}"}
