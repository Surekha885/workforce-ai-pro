from sqlalchemy import Column, Integer, String, DateTime
from database import Base
import datetime

class UIUXSetting(Base):
    __tablename__ = "uiux_settings"

    id = Column(Integer, primary_key=True, index=True)
    component = Column(String(100), nullable=False)   # sidebar, navbar, table
    state = Column(String(50), nullable=False)        # loading, empty, active
    updated_at = Column(DateTime, default=datetime.datetime.utcnow)
