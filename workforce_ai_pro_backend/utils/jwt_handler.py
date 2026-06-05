from jose import JWTError, jwt
from datetime import datetime, timedelta

# Config values (better to load from .env)
JWT_SECRET_KEY = "your_secret_key_here"
JWT_ALGORITHM = "HS256"
JWT_ACCESS_TOKEN_EXPIRE_MINUTES = 30

# -------------------------
# CREATE TOKEN
# -------------------------
def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=JWT_ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, JWT_SECRET_KEY, algorithm=JWT_ALGORITHM)

# -------------------------
# DECODE TOKEN
# -------------------------
def decode_access_token(token: str):
    try:
        payload = jwt.decode(token, JWT_SECRET_KEY, algorithms=[JWT_ALGORITHM])
        return payload
    except JWTError:
        return None

# -------------------------
# VERIFY TOKEN (used in /auth/me)
# -------------------------
def verify_token(token: str):
    payload = decode_access_token(token)
    if payload is None:
        return None
    return payload
