from pydantic import BaseModel
from datetime import datetime

class ReportBase(BaseModel):
    report_type: str
    file_path: str

class ReportCreate(ReportBase):
    created_by: int

class ReportResponse(ReportBase):
    id: int
    created_at: datetime
    created_by: int

    class Config:
        from_attributes = True
        
