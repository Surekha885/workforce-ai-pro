from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import uiux_service
from schemas.uiux import UIUXSettingResponse, UIUXSettingCreate
from typing import List

router = APIRouter(prefix="/uiux", tags=["UI/UX"])

@router.post("/", response_model=UIUXSettingResponse)
def create_setting(setting: UIUXSettingCreate, db: Session = Depends(get_db)):
    return uiux_service.create_setting(db, setting)

@router.get("/", response_model=List[UIUXSettingResponse])
def list_settings(db: Session = Depends(get_db)):
    return uiux_service.get_all_settings(db)
