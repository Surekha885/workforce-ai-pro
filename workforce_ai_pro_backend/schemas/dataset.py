from pydantic import BaseModel
from typing import Optional, Dict, Any
from datetime import datetime

class DatasetBase(BaseModel):
    name: str

class DatasetCreate(DatasetBase):
    pass

class DatasetResponse(DatasetBase):
    id: int
    version: int
    upload_time: datetime
    status: str
    failed_records: Optional[str]

    class Config:
        from_attributes = True

class DatasetVersionResponse(BaseModel):
    id: int
    name: str
    version: int
    upload_time: datetime
    status: str
    failed_records: Optional[str]

    class Config:
        from_attributes = True

class FailedRecordResponse(BaseModel):
    row_number: int
    issue: str
    row_data: Optional[Dict[str, Any]]

    class Config:
        from_attributes = True
