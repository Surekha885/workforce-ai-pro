import logging
from datetime import datetime

logging.basicConfig(filename="audit.log", level=logging.INFO)

def log_action(user_id: int, action: str, details: str = ""):
    entry = f"{datetime.utcnow()} | User {user_id} | {action} | {details}"
    logging.info(entry)
    return entry
