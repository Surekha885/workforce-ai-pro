from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import workflow_service
from schemas.workflow import WorkflowTaskResponse, WorkflowTaskCreate
from typing import List

router = APIRouter(prefix="/workflows", tags=["Workflows"])

@router.post("/", response_model=WorkflowTaskResponse)
def create_task(task: WorkflowTaskCreate, db: Session = Depends(get_db)):
    return workflow_service.create_task(db, task)

@router.get("/", response_model=List[WorkflowTaskResponse])
def list_tasks(db: Session = Depends(get_db)):
    return workflow_service.get_all_tasks(db)
