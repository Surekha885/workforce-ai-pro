from pydantic import BaseModel
from datetime import datetime

class SmartAlertBase(BaseModel):
    alert_type: str
    priority: str
    message: str
    employee_id: int | None = None

class SmartAlertCreate(SmartAlertBase):
    pass

class SmartAlertResponse(SmartAlertBase):
    id: int
    created_at: datetime

    class Config:
      from_attributes = True