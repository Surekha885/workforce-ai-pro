from fastapi import APIRouter, Depends, WebSocket
from sqlalchemy.orm import Session
from database import get_db
from services import monitoring_service
from schemas.monitoring import WorkforceActivityResponse
from typing import List

router = APIRouter(prefix="/monitoring", tags=["Monitoring"])

@router.post("/", response_model=WorkforceActivityResponse)
def log_activity(employee_id: int, activity_type: str, status: str, db: Session = Depends(get_db)):
    return monitoring_service.log_activity(db, employee_id, activity_type, status)

@router.get("/logs/all", response_model=List[WorkforceActivityResponse])
def activity_logs_all(db: Session = Depends(get_db)):
    return monitoring_service.get_all_activity_logs(db)

@router.get("/logs/{employee_id}", response_model=List[WorkforceActivityResponse])
def activity_logs(employee_id: int, db: Session = Depends(get_db)):
    return monitoring_service.get_activity_logs(db, employee_id)

@router.get("/instability/{employee_id}")
def instability_check(employee_id: int, db: Session = Depends(get_db)):
    return {"employee_id": employee_id, "unstable": monitoring_service.detect_instability(db, employee_id)}

# Live Workforce Feed via WebSocket
@router.websocket("/ws/feed")
async def workforce_feed(websocket: WebSocket):
    await websocket.accept()
    await websocket.send_text("Live workforce feed connected.")
    # In production, push new activity events here
    while True:
        data = await websocket.receive_text()
        await websocket.send_text(f"Echo: {data}")
