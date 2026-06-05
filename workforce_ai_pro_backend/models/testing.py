from sqlalchemy import Column, Integer, String, DateTime, Boolean
from database import Base
import datetime

class TestResult(Base):
    __tablename__ = "test_results"

    id = Column(Integer, primary_key=True, index=True)
    module_name = Column(String(100), nullable=False)
    test_case = Column(String(200), nullable=False)
    passed = Column(Boolean, default=False)
    executed_at = Column(DateTime, default=datetime.datetime.utcnow)
