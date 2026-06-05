from pydantic import BaseModel
from datetime import datetime

class IntegrationLogBase(BaseModel):
    system: str
    status: str
    message: str | None = None

class IntegrationLogResponse(IntegrationLogBase):
    id: int
    timestamp: datetime

    class Config:
        from_attributes = True
