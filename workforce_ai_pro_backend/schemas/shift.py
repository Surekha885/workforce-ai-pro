from pydantic import BaseModel
from datetime import time

class ShiftBase(BaseModel):
    name: str
    start_time: time
    end_time: time

class ShiftCreate(ShiftBase):
    pass

class ShiftResponse(ShiftBase):
    id: int

    class Config:
        from_attributes = True
