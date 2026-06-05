from sqlalchemy import Column, Integer, String, Date, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from database import Base

class Employee(Base):
    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    name = Column(String(255), nullable=False)
    department_id = Column(Integer, ForeignKey("departments.id"))

    designation = Column(String(255))
    joining_date = Column(Date)   # ✅ renamed for consistency
    is_active = Column(Boolean, default=True, index=True)

    # Relationships
    user = relationship("User", backref="employee")
    department = relationship("Department", backref="employees")
    predictions = relationship("Prediction", back_populates="employee", cascade="all, delete-orphan")
    activities = relationship("WorkforceActivity", back_populates="employee", cascade="all, delete-orphan")
    interventions = relationship("Intervention", back_populates="employee", cascade="all, delete-orphan")
    risk_logs = relationship("RiskMonitor", back_populates="employee", cascade="all, delete-orphan")
    alerts = relationship("SmartAlert", back_populates="employee", cascade="all, delete-orphan")
    tasks = relationship("WorkflowTask", back_populates="assignee", cascade="all, delete-orphan")

    # ✅ Added for Reports module
    reports = relationship("Report", back_populates="employee", cascade="all, delete-orphan")
