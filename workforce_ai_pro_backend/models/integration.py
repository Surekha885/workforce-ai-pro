from sqlalchemy import Column, Integer, String, DateTime
from database import Base
import datetime

class IntegrationLog(Base):
    __tablename__ = "integration_logs"

    id = Column(Integer, primary_key=True, index=True)
    system = Column(String(100), nullable=False)   # frontend, backend, sync
    status = Column(String(50), nullable=False)    # success, failed
    message = Column(String(500))
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
