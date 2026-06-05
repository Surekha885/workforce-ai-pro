from pydantic import BaseModel
from datetime import datetime

class PerformanceReviewBase(BaseModel):
    employee_id: int
    rating: float
    comments: str | None = None
    goals: str | None = None

class PerformanceReviewCreate(PerformanceReviewBase):
    pass

class PerformanceReviewResponse(PerformanceReviewBase):
    id: int
    review_date: datetime

    class Config:
        from_attributes = True
