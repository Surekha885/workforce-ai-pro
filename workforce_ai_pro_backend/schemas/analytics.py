from pydantic import BaseModel
from datetime import datetime

class AnalyticsBase(BaseModel):
    department: str
    total_employees: int
    attrition_count: int
    turnover_rate: float

class AnalyticsCreate(AnalyticsBase):
    trend_report: str

class AnalyticsResponse(AnalyticsBase):
    id: int
    trend_report: str
    created_at: datetime

    class Config:
        from_attributes = True
