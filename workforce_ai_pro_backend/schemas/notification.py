from pydantic import BaseModel
from typing import Optional
from datetime import datetime

# -------------------------
# Base Schema
# -------------------------
class NotificationBase(BaseModel):
    employee_id: int
    message: str
    is_read: Optional[bool] = False

# -------------------------
# Create Schema
# -------------------------
class NotificationCreate(NotificationBase):
    pass

# -------------------------
# Response Schema
# -------------------------
class NotificationOut(NotificationBase):
    id: int
    created_at: datetime   # ✅ only in response

    class Config:
        from_attributes = True   # Pydantic v2 replacement for orm_mode
