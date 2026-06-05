from sqlalchemy import Column, Integer, Float, String, ForeignKey, Date
from sqlalchemy.orm import relationship
from database import Base

class Payroll(Base):
    __tablename__ = "payroll"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    month = Column(String(10), nullable=False) 
    basic_salary = Column(Float, default=0.0)
    hra = Column(Float, default=0.0)
    deductions = Column(Float, default=0.0)
    bonus = Column(Float, default=0.0)
    net_salary = Column(Float, default=0.0)

    employee = relationship("Employee", backref="payrolls")
