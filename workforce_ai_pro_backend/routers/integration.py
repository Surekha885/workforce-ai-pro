from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import integration_service
from schemas.integration import IntegrationLogResponse, IntegrationLogBase
from typing import List

router = APIRouter(prefix="/integration", tags=["Integration Logs"])

@router.post("/", response_model=IntegrationLogResponse)
def create_integration_log(log: IntegrationLogBase, db: Session = Depends(get_db)):
    return integration_service.create_log(db, log)

@router.get("/", response_model=List[IntegrationLogResponse])
def list_integration_logs(db: Session = Depends(get_db)):
    return integration_service.get_all_logs(db)
