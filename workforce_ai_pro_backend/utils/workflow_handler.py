from datetime import datetime

def assign_task(title: str, assigned_to: int, due_date: datetime):
    return {
        "title": title,
        "assigned_to": assigned_to,
        "due_date": due_date,
        "status": "Pending"
    }

def update_task_status(task, status: str):
    task["status"] = status
    return task
