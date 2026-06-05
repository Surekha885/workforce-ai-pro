from fastapi import APIRouter, Depends, Body, Query
from sqlalchemy.orm import Session
from database import get_db
from services import forecasting_service
from schemas.forecasting import ForecastingResponse, ForecastingRequest
from typing import List

router = APIRouter(prefix="/forecasting", tags=["Forecasting"])

@router.post("/monthly", response_model=ForecastingResponse)
def monthly_forecast(
    department: str = Query(..., description="Department code or name"),
    request: ForecastingRequest = Body(...),
    db: Session = Depends(get_db),
):
    return forecasting_service.monthly_forecast(db, department, request.data)

@router.post("/yearly", response_model=ForecastingResponse)
def yearly_forecast(
    department: str = Query(..., description="Department code or name"),
    request: ForecastingRequest = Body(...),
    db: Session = Depends(get_db),
):
    return forecasting_service.yearly_forecast(db, department, request.data)

@router.get("/{department}", response_model=List[ForecastingResponse])
def get_forecasts(department: str, db: Session = Depends(get_db)):
    return forecasting_service.get_forecasts(db, department)
