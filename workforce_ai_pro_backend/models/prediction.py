from sqlalchemy import Column, Integer, Float, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    department = Column(String(255), nullable=False)
    risk_percentage = Column(Float, nullable=False)
    confidence_score = Column(Float, nullable=False)
    prediction_time = Column(DateTime, default=datetime.utcnow)

    # Historical storage
    status = Column(String(50), default="active")  # active, archived

    employee = relationship("Employee", back_populates="predictions")
