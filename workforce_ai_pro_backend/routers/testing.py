from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import testing_service
from schemas.testing import TestResultResponse, TestResultBase
from typing import List

router = APIRouter(prefix="/testing", tags=["Testing"])

@router.post("/", response_model=TestResultResponse)
def create_test_result(result: TestResultBase, db: Session = Depends(get_db)):
    return testing_service.create_result(db, result)

@router.get("/", response_model=List[TestResultResponse])
def list_test_results(db: Session = Depends(get_db)):
    return testing_service.get_all_results(db)
