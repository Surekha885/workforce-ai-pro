from pydantic import BaseModel
from datetime import datetime

class WorkforceActivityBase(BaseModel):
    employee_id: int
    activity_type: str
    status: str

class WorkforceActivityCreate(WorkforceActivityBase):
    pass

class WorkforceActivityResponse(WorkforceActivityBase):
    id: int
    timestamp: datetime

    class Config:
        from_attributes = True
