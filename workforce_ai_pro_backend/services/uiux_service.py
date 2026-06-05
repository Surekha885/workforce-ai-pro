from sqlalchemy.orm import Session
from models.uiux import UIUXSetting
from datetime import datetime

def create_setting(db: Session, setting):
    new_setting = UIUXSetting(
        component=setting.component,
        state=setting.state,
        updated_at=datetime.utcnow()
    )
    db.add(new_setting)
    db.commit()
    db.refresh(new_setting)
    return new_setting

def get_all_settings(db: Session):
    return db.query(UIUXSetting).all()
