import os
import shutil
from sqlalchemy.orm import Session
from models.document import Document
from schemas.document import DocumentCreate
from datetime import datetime

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)   # ✅ Ensure uploads folder exists

def upload_document(employee_id: int, file, db: Session):
    # ✅ Sanitize filename (replace spaces with underscores)
    safe_filename = file.filename.replace(" ", "_")
    file_path = os.path.join(UPLOAD_DIR, safe_filename)

    # ✅ Save file safely
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # ✅ Insert record into DB
    doc = Document(
        employee_id=employee_id,
        file_name=safe_filename,
        file_path=file_path,
        uploaded_at=datetime.utcnow()
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)
    return doc

def list_documents(employee_id: int, db: Session):
    return db.query(Document).filter(Document.employee_id == employee_id).all()

def delete_document(document_id: int, db: Session):
    doc = db.query(Document).filter(Document.id == document_id).first()
    if doc:
        # ✅ Delete file from disk too
        if os.path.exists(doc.file_path):
            os.remove(doc.file_path)
        db.delete(doc)
        db.commit()
        return {"message": "Document deleted"}
    return {"error": "Document not found"}
