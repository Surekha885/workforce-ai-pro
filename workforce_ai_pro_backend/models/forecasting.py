from sqlalchemy import Column, Integer, Float, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class Forecasting(Base):
    __tablename__ = "forecasting"

    id = Column(Integer, primary_key=True, index=True)
    period = Column(String(50), nullable=False)   # monthly / yearly
    department = Column(String(255), nullable=False)
    predicted_value = Column(Float, nullable=False)
    stability_index = Column(Float, nullable=True)  # workforce stability score
    retention_rate = Column(Float, nullable=True)   # retention forecast
    created_at = Column(DateTime, default=datetime.utcnow)
