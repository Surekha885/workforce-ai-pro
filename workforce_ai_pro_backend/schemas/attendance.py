from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class AttendanceBase(BaseModel):
    employee_id: int
    check_in: datetime
    check_out: Optional[datetime] = None
    status: Optional[str] = "Present"
    working_hours: Optional[float] = 0.0
    overtime_hours: Optional[float] = 0.0

class AttendanceCreate(AttendanceBase):
    pass

class AttendanceOut(AttendanceBase):
    id: int

    class Config:
        from_attributes = True
