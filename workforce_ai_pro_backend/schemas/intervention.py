from pydantic import BaseModel
from datetime import datetime

class InterventionBase(BaseModel):
    employee_id: int
    recommendation: str
    retention_suggestion: str

class InterventionCreate(InterventionBase):
    follow_up_status: str = "pending"
    log_notes: str = None

class InterventionResponse(InterventionBase):
    id: int
    follow_up_status: str
    log_notes: str | None
    created_at: datetime

    class Config:
        from_attributes = True
