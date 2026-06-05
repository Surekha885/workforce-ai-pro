from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import report_service
from schemas.report import ReportResponse, ReportCreate
from typing import List

router = APIRouter(prefix="/reports", tags=["Reports"])

@router.post("/", response_model=ReportResponse)
def create_report(report: ReportCreate, db: Session = Depends(get_db)):
    return report_service.create_report(db, report)

@router.get("/", response_model=List[ReportResponse])
def list_reports(db: Session = Depends(get_db)):
    return report_service.get_all_reports(db)
