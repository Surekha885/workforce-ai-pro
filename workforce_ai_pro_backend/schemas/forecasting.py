from pydantic import BaseModel
from datetime import datetime
from typing import List

class ForecastingRequest(BaseModel):
    data: List[float]

class ForecastingBase(BaseModel):
    period: str
    department: str
    predicted_value: float

class ForecastingCreate(ForecastingBase):
    stability_index: float
    retention_rate: float

class ForecastingResponse(ForecastingBase):
    id: int
    stability_index: float
    retention_rate: float
    created_at: datetime

    class Config:
        from_attributes = True