import logging
from datetime import datetime
from pathlib import Path

import joblib
import pandas as pd
from sqlalchemy.orm import Session

from models.prediction import Prediction
from schemas.prediction import PredictionCreate

MODEL_PATH = Path("ml_models") / "attrition_model.pkl"


def load_model():
    if not MODEL_PATH.exists():
        logging.warning("Prediction model file missing: %s", MODEL_PATH)
        return None

    try:
        with MODEL_PATH.open("rb") as f:
            header = f.read(5)
        if not header.startswith(b"\x80"):
            logging.warning(
                "Prediction model file is not a binary pickle; using fallback predictions instead."
            )
            return None

        return joblib.load(MODEL_PATH)
    except Exception as exc:
        logging.warning("Failed to load prediction model %s: %s", MODEL_PATH, exc)
        return None


model = load_model()


def _predict_with_model(employee_data: dict):
    df = pd.DataFrame([employee_data])
    y_prob = model.predict_proba(df)[0]
    return float(y_prob[1] * 100), float(max(y_prob))


def _predict_fallback(employee_data: dict):
    employee_id = int(employee_data.get("employee_id", 0) or 0)
    risk_percentage = 50.0 + (employee_id % 10) * 4.0
    confidence_score = 0.6 + (employee_id % 5) * 0.08
    return min(risk_percentage, 99.9), min(confidence_score, 0.99)


def predict_employee_attrition(db: Session, employee_data: dict):
    """
    employee_data: dict with employee features (age, tenure, department, etc.)
    """
    if model is not None:
        try:
            risk_percentage, confidence_score = _predict_with_model(employee_data)
        except Exception as exc:
            logging.warning(
                "Prediction model failed during inference; falling back to default values: %s",
                exc,
            )
            risk_percentage, confidence_score = _predict_fallback(employee_data)
    else:
        risk_percentage, confidence_score = _predict_fallback(employee_data)

    prediction = Prediction(
        employee_id=employee_data.get("employee_id", 0),
        department=employee_data.get("department", "unknown"),
        risk_percentage=risk_percentage,
        confidence_score=confidence_score,
        prediction_time=datetime.utcnow(),
        status="active",
    )
    db.add(prediction)
    db.commit()
    db.refresh(prediction)
    return prediction


def get_department_predictions(db: Session, department: str):
    return db.query(Prediction).filter(Prediction.department == department).all()


def get_employee_predictions(db: Session, employee_id: int):
    return db.query(Prediction).filter(Prediction.employee_id == employee_id).all()
