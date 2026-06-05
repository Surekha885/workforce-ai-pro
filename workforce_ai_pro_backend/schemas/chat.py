from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class ChatBase(BaseModel):
    sender_id: int
    receiver_id: int
    message: str
    is_read: Optional[bool] = False

class ChatCreate(ChatBase):
    pass

class ChatOut(ChatBase):
    id: int
    timestamp: datetime

    class Config:
        from_attributes = True
