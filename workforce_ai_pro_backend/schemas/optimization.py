from pydantic import BaseModel
from datetime import datetime

class OptimizationLogBase(BaseModel):
    query_name: str
    execution_time: float
    optimized: str

class OptimizationLogResponse(OptimizationLogBase):
    id: int
    logged_at: datetime

    class Config:
        from_attributes = True
