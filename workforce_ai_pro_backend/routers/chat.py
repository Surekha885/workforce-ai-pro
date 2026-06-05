from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from schemas import chat
from services import chat_service
from models.chat import Chat

router = APIRouter(prefix="/chat", tags=["Chat"])

# -------------------------
# Send Message
# -------------------------
@router.post("/", response_model=chat.ChatOut)
def send_message(data: chat.ChatCreate, db: Session = Depends(get_db)):
    return chat_service.send_message(data, db)

# -------------------------
# Chat History
# -------------------------
@router.get("/{employee_id}", response_model=list[chat.ChatOut])
def get_chat_history(employee_id: int, db: Session = Depends(get_db)):
    return chat_service.get_chat_history(employee_id, db)

# -------------------------
# Read Receipts
# -------------------------
@router.put("/read/{message_id}")
def mark_message_read(message_id: int, db: Session = Depends(get_db)):
    message = chat_service.mark_message_read(message_id, db)
    if not message:
        raise HTTPException(status_code=404, detail="Message not found")
    return {"message": f"Message {message_id} marked as read"}

# -------------------------
# Communication Logs
# -------------------------
@router.get("/logs/{employee_id}", response_model=list[chat.ChatOut])
def get_communication_logs(employee_id: int, db: Session = Depends(get_db)):
    return chat_service.get_communication_logs(employee_id, db)
