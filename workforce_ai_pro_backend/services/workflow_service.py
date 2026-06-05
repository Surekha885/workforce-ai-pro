from sqlalchemy.orm import Session
from models.workflow import WorkflowTask
from datetime import datetime

def create_task(db: Session, task):
    new_task = WorkflowTask(
        title=task.title,
        description=task.description,
        assigned_to=task.assigned_to,
        due_date=task.due_date,
        status=task.status,
        created_at=datetime.utcnow()
    )
    db.add(new_task)
    db.commit()
    db.refresh(new_task)
    return new_task

def get_all_tasks(db: Session):
    return db.query(WorkflowTask).all()
