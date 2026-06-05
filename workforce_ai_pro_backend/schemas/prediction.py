from pydantic import BaseModel
from datetime import datetime

class PredictionBase(BaseModel):
    employee_id: int
    department: str

class PredictionCreate(PredictionBase):
    risk_percentage: float
    confidence_score: float

class PredictionResponse(PredictionBase):
    id: int
    risk_percentage: float
    confidence_score: float
    prediction_time: datetime
    status: str

    class Config:
        from_attributes = True
