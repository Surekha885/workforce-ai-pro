from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import optimization_service
from schemas.optimization import OptimizationLogResponse, OptimizationLogBase
from typing import List

router = APIRouter(prefix="/optimization", tags=["Optimization Logs"])

@router.post("/", response_model=OptimizationLogResponse)
def create_optimization_log(log: OptimizationLogBase, db: Session = Depends(get_db)):
    return optimization_service.create_log(db, log)

@router.get("/", response_model=List[OptimizationLogResponse])
def list_optimization_logs(db: Session = Depends(get_db)):
    return optimization_service.get_all_logs(db)
