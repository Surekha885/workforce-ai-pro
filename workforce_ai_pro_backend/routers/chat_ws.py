from fastapi import APIRouter, WebSocket, WebSocketDisconnect

router = APIRouter(prefix="/ws/chat", tags=["Chat"])

connections = {}

@router.websocket("/{employee_id}")
async def chat_ws(websocket: WebSocket, employee_id: int):
    await websocket.accept()
    connections[employee_id] = websocket
    try:
        while True:
            data = await websocket.receive_text()
            # Echo message back for testing
            await websocket.send_text(f"Message received from {employee_id}: {data}")
    except WebSocketDisconnect:
        del connections[employee_id]
