from sqlalchemy import Column, Integer, String, DateTime
from database import Base
import datetime

class SearchFilterLog(Base):
    __tablename__ = "search_filter_logs"

    id = Column(Integer, primary_key=True, index=True)
    filter_type = Column(String(50))   # department, risk, payroll, attendance
    applied_by = Column(Integer)
    applied_at = Column(DateTime, default=datetime.datetime.utcnow)
