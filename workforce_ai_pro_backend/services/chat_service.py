from sqlalchemy.orm import Session
from models.chat import Chat
from schemas.chat import ChatCreate

def send_message(data: ChatCreate, db: Session):
    chat = Chat(**data.dict())
    db.add(chat)
    db.commit()
    db.refresh(chat)
    return chat

def get_chat_history(employee_id: int, db: Session):
    return db.query(Chat).filter(
        (Chat.sender_id == employee_id) | (Chat.receiver_id == employee_id)
    ).order_by(Chat.timestamp.asc()).all()

def mark_message_read(message_id: int, db: Session):
    message = db.query(Chat).filter(Chat.id == message_id).first()
    if message:
        message.is_read = True
        db.commit()
        db.refresh(message)
    return message

def get_communication_logs(employee_id: int, db: Session):
    return db.query(Chat).filter(
        (Chat.sender_id == employee_id) | (Chat.receiver_id == employee_id)
    ).order_by(Chat.timestamp.desc()).all()
