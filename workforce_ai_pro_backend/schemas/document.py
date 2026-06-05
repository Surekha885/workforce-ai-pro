from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class DocumentBase(BaseModel):
    employee_id: int
    file_name: str
    file_path: str
    uploaded_at: Optional[datetime] = None

class DocumentCreate(DocumentBase):
    pass

class DocumentOut(DocumentBase):
    id: int

    class Config:
        from_attributes = True
