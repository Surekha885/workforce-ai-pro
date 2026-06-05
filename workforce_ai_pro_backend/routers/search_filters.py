from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import search_filter_service
from schemas.search_filter import SearchFilterLogResponse, SearchFilterLogBase
from typing import List

router = APIRouter(prefix="/search-filters", tags=["Search Filters"])

@router.post("/", response_model=SearchFilterLogResponse)
def create_filter_log(log: SearchFilterLogBase, db: Session = Depends(get_db)):
    return search_filter_service.create_filter_log(db, log)

@router.get("/", response_model=List[SearchFilterLogResponse])
def list_filters(db: Session = Depends(get_db)):
    return search_filter_service.get_all_filters(db)
