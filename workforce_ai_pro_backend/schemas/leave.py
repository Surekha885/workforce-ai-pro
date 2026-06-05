from pydantic import BaseModel
from typing import Optional
from datetime import date

class LeaveBase(BaseModel):
    employee_id: int
    start_date: date
    end_date: date
    type: str
    status: Optional[str] = "Pending"

class LeaveCreate(LeaveBase):
    pass

class LeaveOut(LeaveBase):
    id: int

class LeaveResponse(LeaveBase):
    id: int

    class Config:
        from_attributes = True
