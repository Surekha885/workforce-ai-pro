from pydantic import BaseModel
from datetime import datetime

class RecommendationBase(BaseModel):
    employee_id: int
    suggestion: str
    confidence_score: float = 0.0

class RecommendationCreate(RecommendationBase):
    pass

class RecommendationResponse(RecommendationBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
