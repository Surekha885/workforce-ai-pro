from sqlalchemy import Column, Integer, Float, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class AttritionAnalytics(Base):
    __tablename__ = "attrition_analytics"

    id = Column(Integer, primary_key=True, index=True)
    department = Column(String(255), nullable=False)
    total_employees = Column(Integer, nullable=False)
    attrition_count = Column(Integer, nullable=False)
    turnover_rate = Column(Float, nullable=False)
    trend_report = Column(String(255), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
