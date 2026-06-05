from pydantic import BaseModel
from typing import Optional
from datetime import date

class EmployeeBase(BaseModel):
    name: str
    designation: Optional[str] = None
    department_id: Optional[int] = None
    date_of_joining: Optional[date] = None

class EmployeeCreate(EmployeeBase):
    user_id: int

class EmployeeUpdate(EmployeeBase):
    is_active: Optional[bool] = True

class EmployeeOut(EmployeeBase):
    id: int
    is_active: bool

    class Config:
        from_attributes = True
