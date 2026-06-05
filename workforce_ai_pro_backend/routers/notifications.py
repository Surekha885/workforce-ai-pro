from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models.notification import Notification
from schemas.notification import NotificationCreate, NotificationOut

router = APIRouter(prefix="/notifications", tags=["Notifications"])

@router.post("/", response_model=NotificationOut)
def create_notification(data: NotificationCreate, db: Session = Depends(get_db)):
    notification = Notification(**data.dict())
    db.add(notification)
    db.commit()
    db.refresh(notification)
    return notification

@router.get("/{employee_id}", response_model=list[NotificationOut])
def get_notifications(employee_id: int, db: Session = Depends(get_db)):
    return db.query(Notification).filter(Notification.employee_id == employee_id).all()

@router.put("/{notification_id}/read")
def mark_as_read(notification_id: int, db: Session = Depends(get_db)):
    notification = db.query(Notification).filter(Notification.id == notification_id).first()
    if not notification:
        raise HTTPException(status_code=404, detail="Notification not found")
    notification.is_read = True
    db.commit()
    return {"message": "Notification marked as read"}

@router.get("/history/{employee_id}", response_model=list[NotificationOut])
def get_notification_history(employee_id: int, db: Session = Depends(get_db)):
    return db.query(Notification).filter(Notification.employee_id == employee_id).order_by(Notification.created_at.desc()).all()
