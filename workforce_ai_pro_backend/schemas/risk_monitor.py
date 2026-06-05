from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class RiskMonitorBase(BaseModel):
    employee_id: int
    risk_percentage: float
    alert_level: str
    previous_risk_level: float | None
    new_risk_level: float

class RiskMonitorCreate(RiskMonitorBase):
    change: float = 0.0

class RiskMonitorResponse(RiskMonitorBase):
    id: int
    change: float
    timestamp: datetime

    class Config:
        from_attributes = True
