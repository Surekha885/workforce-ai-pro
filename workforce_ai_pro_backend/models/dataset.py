from sqlalchemy import Column, Integer, String, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class Dataset(Base):
    __tablename__ = "datasets"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    version = Column(Integer, default=1)
    upload_time = Column(DateTime, default=datetime.utcnow)
    status = Column(String(50), default="uploaded")  # uploaded, failed, validated
    failed_records = Column(Text, nullable=True)     # store failed rows as JSON/text
    content = Column(Text, nullable=True)            # raw CSV contents for later validation

    # Relationship to employee data if needed
    uploaded_by = Column(Integer, ForeignKey("users.id"))
    user = relationship("User", back_populates="datasets")
