from pydantic import BaseModel
from datetime import datetime

class UIUXSettingBase(BaseModel):
    component: str
    state: str

class UIUXSettingCreate(UIUXSettingBase):
    pass

class UIUXSettingResponse(UIUXSettingBase):
    id: int
    updated_at: datetime

    class Config:
        from_attributes = True