import os
import shutil

UPLOAD_DIR = "uploads/"

def save_file(file, filename: str) -> str:
    os.makedirs(UPLOAD_DIR, exist_ok=True)
    file_path = os.path.join(UPLOAD_DIR, filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    return file_path

def delete_file(file_path: str):
    if os.path.exists(file_path):
        os.remove(file_path)
        return True
    return False
