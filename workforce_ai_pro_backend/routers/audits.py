from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import audit_service
from schemas.audit import AuditLogResponse, AuditLogBase
from typing import List

router = APIRouter(prefix="/audits", tags=["Audit Logs"])

@router.post("/", response_model=AuditLogResponse)
def create_audit(log: AuditLogBase, db: Session = Depends(get_db)):
    return audit_service.create_audit_log(db, log)

@router.get("/", response_model=List[AuditLogResponse])
def list_audits(db: Session = Depends(get_db)):
    return audit_service.get_all_audits(db)
