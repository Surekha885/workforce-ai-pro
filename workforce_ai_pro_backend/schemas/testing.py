from pydantic import BaseModel
from datetime import datetime

class TestResultBase(BaseModel):
    module_name: str
    test_case: str
    passed: bool = False

class TestResultResponse(TestResultBase):
    id: int
    executed_at: datetime

    class Config:
        from_attributes = True
