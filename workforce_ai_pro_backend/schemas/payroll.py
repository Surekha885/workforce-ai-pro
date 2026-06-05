from pydantic import BaseModel
from typing import Optional
from datetime import date

class PayrollBase(BaseModel):
    employee_id: int
    month: date   # ✅ match DB DATE type
    basic_salary: float
    hra: Optional[float] = 0.0
    deductions: Optional[float] = 0.0
    bonus: Optional[float] = 0.0
    net_salary: Optional[float] = 0.0

class PayrollCreate(PayrollBase):
    pass

class PayrollOut(PayrollBase):
    id: int

class PayrollResponse(PayrollBase):
    id: int

    class Config:
        from_attributes = True
