from fastapi import APIRouter, UploadFile, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from services import dataset_service
from schemas.dataset import DatasetResponse, DatasetVersionResponse, FailedRecordResponse
from typing import List

router = APIRouter(prefix="/datasets", tags=["Datasets"])

# -------------------------------
# 1️⃣ Dataset Upload (with versioning)
# -------------------------------
@router.post("/", response_model=DatasetResponse)
async def upload_dataset(file: UploadFile, db: Session = Depends(get_db), user_id: int = 1):
    # Accept only CSV uploads — reject images and other binary files early
    allowed_types = ("text/csv", "application/vnd.ms-excel", "text/plain")
    if file.content_type not in allowed_types and not file.filename.lower().endswith('.csv'):
        raise HTTPException(status_code=400, detail="Unsupported file type: upload a CSV file")

    contents = await file.read()
    try:
        dataset = dataset_service.upload_dataset(db, contents, file.filename, user_id)
    except Exception as e:
        # Surface parser/validation errors as a 400 for clarity
        raise HTTPException(status_code=400, detail=str(e))
    return dataset

# -------------------------------
# 2️⃣ List All Datasets
# -------------------------------
@router.get("/", response_model=List[DatasetResponse])
def list_datasets(db: Session = Depends(get_db)):
    return dataset_service.get_datasets(db)

# -------------------------------
# 3️⃣ Dataset Versioning
# -------------------------------
@router.get("/{dataset_id}/versions", response_model=List[DatasetVersionResponse])
def list_versions(dataset_id: int, db: Session = Depends(get_db)):
    versions = dataset_service.get_dataset_versions(db, dataset_id)
    if not versions:
        raise HTTPException(status_code=404, detail="No versions found for this dataset")
    return versions

# -------------------------------
# 4️⃣ Duplicate Record Validation
# -------------------------------
@router.post("/{dataset_id}/validate")
def validate_dataset(dataset_id: int, db: Session = Depends(get_db)):
    result = dataset_service.validate_dataset(db, dataset_id)
    return {
        "dataset_id": dataset_id,
        "duplicates_found": result["duplicates"],
        "invalid_rows": result["invalid_rows"]
    }

# -------------------------------
# 5️⃣ Failed Record Reporting
# -------------------------------
@router.get("/{dataset_id}/failed-records", response_model=List[FailedRecordResponse])
def get_failed_records(dataset_id: int, db: Session = Depends(get_db)):
    failed_records = dataset_service.get_failed_records(db, dataset_id)
    if not failed_records:
        raise HTTPException(status_code=404, detail="No failed records found")
    return failed_records
