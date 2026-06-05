def sync_frontend_backend(event: str, status: str):
    return {
        "event": event,
        "status": status,
        "message": f"Sync event '{event}' completed with status: {status}"
    }
