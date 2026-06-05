from sqlalchemy import Column, Integer, String, Float, DateTime
from database import Base
import datetime

class WorkforceStability(Base):
    __tablename__ = "workforce_stability"

    id = Column(Integer, primary_key=True, index=True)
    department = Column(String(100), nullable=False)
    stability_score = Column(Float, default=0.0)
    prediction_date = Column(DateTime, default=datetime.datetime.utcnow)
