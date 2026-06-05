from fastapi import APIRouter, Depends, UploadFile, File
from sqlalchemy.orm import Session
from database import get_db
from schemas import document
from services import document_service

router = APIRouter(prefix="/documents", tags=["Documents"])

@router.post("/", response_model=document.DocumentOut)
def upload_document(employee_id: int, file: UploadFile = File(...), db: Session = Depends(get_db)):
    return document_service.upload_document(employee_id, file, db)

@router.get("/{employee_id}")
def list_documents(employee_id: int, db: Session = Depends(get_db)):
    return document_service.list_documents(employee_id, db)

@router.delete("/{document_id}")
def delete_document(document_id: int, db: Session = Depends(get_db)):
    return document_service.delete_document(document_id, db)
