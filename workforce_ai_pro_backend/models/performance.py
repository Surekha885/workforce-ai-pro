from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Float
from database import Base
import datetime

class PerformanceReview(Base):
    __tablename__ = "performance_reviews"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"))
    rating = Column(Float, nullable=False)
    comments = Column(String(500))
    review_date = Column(DateTime, default=datetime.datetime.utcnow)
    goals = Column(String(500))
