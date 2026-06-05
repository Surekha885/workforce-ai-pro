from sqlalchemy import Column, Integer, String, DateTime, Float
from database import Base
import datetime

class OptimizationLog(Base):
    __tablename__ = "optimization_logs"

    id = Column(Integer, primary_key=True, index=True)
    query_name = Column(String(100))
    execution_time = Column(Float)
    optimized = Column(String(50))   # Yes/No
    logged_at = Column(DateTime, default=datetime.datetime.utcnow)
