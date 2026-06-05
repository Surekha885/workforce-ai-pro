from pydantic import BaseModel
from datetime import datetime

class SearchFilterLogBase(BaseModel):
    filter_type: str
    applied_by: int

class SearchFilterLogResponse(SearchFilterLogBase):
    id: int
    applied_at: datetime

    class Config:
        from_attributes = True