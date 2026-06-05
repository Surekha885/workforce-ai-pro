import io
import json
import pandas as pd
from sqlalchemy.orm import Session
from models.dataset import Dataset
from datetime import datetime

def upload_dataset(db: Session, file: bytes, filename: str, user_id: int):
    # Read CSV into pandas
    try:
        csv_text = file.decode("utf-8", errors="replace")
        df = pd.read_csv(io.StringIO(csv_text))
    except Exception as e:
        dataset = Dataset(
            name=filename,
            status="failed",
            failed_records=json.dumps({"parse_error": str(e)}),
            content=file.decode("utf-8", errors="replace"),
            uploaded_by=user_id
        )
        db.add(dataset)
        db.commit()
        db.refresh(dataset)
        return dataset

    failed_info = {}
    duplicate_rows = df[df.duplicated(keep=False)]
    invalid_rows = df[df.isnull().any(axis=1)]

    if not duplicate_rows.empty:
        failed_info["duplicates"] = duplicate_rows.to_dict(orient="records")

    if not invalid_rows.empty:
        failed_info["invalid_rows"] = invalid_rows.to_dict(orient="records")

    failed_records = json.dumps(failed_info) if failed_info else None

    # Versioning: find latest version for same dataset name
    latest = db.query(Dataset).filter(Dataset.name == filename).order_by(Dataset.version.desc()).first()
    new_version = latest.version + 1 if latest else 1

    dataset = Dataset(
        name=filename,
        version=new_version,
        upload_time=datetime.utcnow(),
        status="validated" if not failed_info else "failed",
        failed_records=failed_records,
        content=csv_text,
        uploaded_by=user_id
    )
    db.add(dataset)
    db.commit()
    db.refresh(dataset)
    return dataset


def get_datasets(db: Session):
    return db.query(Dataset).all()


def get_dataset_versions(db: Session, dataset_id: int):
    dataset = db.query(Dataset).filter(Dataset.id == dataset_id).first()
    if not dataset:
        return []
    return db.query(Dataset).filter(Dataset.name == dataset.name).order_by(Dataset.version.asc()).all()


def validate_dataset(db: Session, dataset_id: int):
    dataset = db.query(Dataset).filter(Dataset.id == dataset_id).first()
    if not dataset:
        raise ValueError("Dataset not found")
    if not dataset.content:
        raise ValueError("No raw dataset content available for validation")

    try:
        df = pd.read_csv(io.StringIO(dataset.content))
    except Exception as e:
        return {
            "duplicates": 0,
            "invalid_rows": 0,
            "errors": [str(e)]
        }

    duplicate_rows = df[df.duplicated(keep=False)]
    invalid_rows = df[df.isnull().any(axis=1)]

    duplicates = duplicate_rows.shape[0]
    invalid_count = invalid_rows.shape[0]

    return {
        "duplicates": int(duplicates),
        "invalid_rows": int(invalid_count),
        "errors": []
    }


def get_failed_records(db: Session, dataset_id: int):
    dataset = db.query(Dataset).filter(Dataset.id == dataset_id).first()
    if not dataset or not dataset.failed_records:
        return []

    try:
        payload = json.loads(dataset.failed_records)
    except json.JSONDecodeError:
        return [{"row_number": 0, "issue": "failed_records_unparseable", "row_data": {"raw": dataset.failed_records}}]

    failed_records = []
    row_number = 1
    for issue, rows in payload.items():
        for row in rows:
            failed_records.append({
                "row_number": row_number,
                "issue": issue,
                "row_data": row
            })
            row_number += 1

    return failed_records

