from pydantic import BaseModel
from datetime import datetime

class WorkforceStabilityBase(BaseModel):
    department: str
    stability_score: float

class WorkforceStabilityCreate(WorkforceStabilityBase):
    pass

class WorkforceStabilityResponse(WorkforceStabilityBase):
    id: int
    prediction_date: datetime

    class Config:
        from_attributes = True