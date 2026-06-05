from sqlalchemy import Column, Integer, Float, String, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class RiskMonitor(Base):
    __tablename__ = "risk_monitor"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)

    # Current risk percentage
    risk_percentage = Column(Float, nullable=False)

    # Alert level: High / Medium / Low
    alert_level = Column(String(50), nullable=False)

    # Risk change tracking
    previous_risk_level = Column(Float, nullable=True)
    new_risk_level = Column(Float, nullable=False)
    change = Column(Float, default=0.0)

    # Flags and timestamp
    change_detected = Column(Boolean, default=False)
    alert_sent = Column(Boolean, default=False)
    timestamp = Column(DateTime, default=datetime.utcnow)

    employee = relationship("Employee", back_populates="risk_logs")
