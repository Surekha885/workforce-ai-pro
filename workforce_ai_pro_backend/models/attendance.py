from sqlalchemy import Column, Integer, DateTime, ForeignKey, String, Float
from sqlalchemy.orm import relationship
from database import Base

class Attendance(Base):
    __tablename__ = "attendance"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    check_in = Column(DateTime, nullable=False)
    check_out = Column(DateTime)
    status = Column(String(20), default="Present")
    working_hours = Column(Float, default=0.0)
    overtime_hours = Column(Float, default=0.0)

    employee = relationship("Employee", backref="attendance_records")
