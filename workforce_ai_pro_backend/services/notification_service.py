from sqlalchemy.orm import Session
from models.notification import Notification
from schemas.notification import NotificationCreate

# -------------------------
# Create Notification
# -------------------------
def create_notification(data: NotificationCreate, db: Session):
    notification = Notification(**data.dict())
    db.add(notification)
    db.commit()
    db.refresh(notification)
    return notification

# -------------------------
# Get Notifications by Employee
# -------------------------
def get_notifications(employee_id: int, db: Session):
    return db.query(Notification).filter(Notification.employee_id == employee_id).all()

# -------------------------
# Mark Notification as Read
# -------------------------
def mark_as_read(notification_id: int, db: Session):
    notification = db.query(Notification).filter(Notification.id == notification_id).first()
    if notification:
        notification.is_read = True
        db.commit()
        db.refresh(notification)
    return notification

# -------------------------
# Get Notification History
# -------------------------
def get_notification_history(employee_id: int, db: Session):
    return (
        db.query(Notification)
        .filter(Notification.employee_id == employee_id)
        .order_by(Notification.created_at.desc())
        .all()
    )
