import pandas as pd
from sqlalchemy.orm import Session
from models.forecasting import Forecasting
from datetime import datetime
from statsmodels.tsa.holtwinters import ExponentialSmoothing
from fastapi import HTTPException

def monthly_forecast(db: Session, department: str, data: list):
    """
    data: list of monthly employee counts for department
    """
    if not isinstance(data, list) or len(data) == 0:
        raise HTTPException(status_code=400, detail="Forecast data must be a non-empty list of numeric values.")

    series = pd.Series(data)
    model = ExponentialSmoothing(series, trend="add", seasonal=None)
    fit = model.fit()
    forecast_series = fit.forecast(steps=1)
    forecast_value = float(forecast_series.iloc[0])

    mean_value = float(series.mean()) if series.mean() != 0 else 0.0
    stability_index = float(series.std() / mean_value) if mean_value else 0.0
    retention_rate = float(max(0.0, min(100.0, 100 - stability_index * 100)))

    record = Forecasting(
        period="monthly",
        department=department,
        predicted_value=forecast_value,
        stability_index=stability_index,
        retention_rate=retention_rate,
        created_at=datetime.utcnow()
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record

def yearly_forecast(db: Session, department: str, data: list):
    """
    data: list of yearly employee counts for department
    """
    series = pd.Series(data)
    model = ExponentialSmoothing(series, trend="add", seasonal=None)
    fit = model.fit()
    forecast_value = float(fit.forecast(1).iloc[0])   # ✅ safest


    stability_index = float(series.std() / series.mean())
    retention_rate = float(100 - stability_index * 100)

    record = Forecasting(
        period="yearly",
        department=department,
        predicted_value=forecast_value,
        stability_index=stability_index,
        retention_rate=retention_rate,
        created_at=datetime.utcnow()
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record

def get_forecasts(db: Session, department: str):
    return db.query(Forecasting).filter(Forecasting.department == department).all()
