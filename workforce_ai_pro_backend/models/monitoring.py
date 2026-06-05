from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class WorkforceActivity(Base):
    __tablename__ = "workforce_activity"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    activity_type = Column(String(100), nullable=False)   # login, logout, task, break
    status = Column(String(50), nullable=False)           # active, idle, unstable
    timestamp = Column(DateTime, default=datetime.utcnow)

    employee = relationship("Employee", back_populates="activities")
