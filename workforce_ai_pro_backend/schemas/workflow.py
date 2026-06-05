from pydantic import BaseModel
from datetime import datetime

class WorkflowTaskBase(BaseModel):
    title: str
    description: str | None = None
    assigned_to: int | None = None
    due_date: datetime | None = None
    status: str = "Pending"

class WorkflowTaskCreate(WorkflowTaskBase):
    pass

class WorkflowTaskResponse(WorkflowTaskBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
