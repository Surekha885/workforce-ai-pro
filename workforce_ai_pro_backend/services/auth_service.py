from sqlalchemy.orm import Session
from models.user import User
from schemas.user import UserCreate
from utils.password_handler import hash_password, verify_password
from utils.jwt_handler import create_access_token, decode_access_token
from utils.email_handler import send_reset_email

# -------------------------
# REGISTER USER
# -------------------------
def register_user(request: UserCreate, db: Session):
    hashed_pw = hash_password(request.password)
    new_user = User(
        username=request.username,
        email=request.email,
        hashed_password=hashed_pw,
        is_active=True,
        role="employee"  # default role, adjust as needed
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

# -------------------------
# LOGIN USER
# -------------------------
def login_user(request: UserCreate, db: Session):
    user = db.query(User).filter(User.username == request.username).first()
    if not user or not verify_password(request.password, user.hashed_password):
        return None
    # ✅ Use email as JWT subject so /auth/me works
    return create_access_token({"sub": user.email})

# -------------------------
# FORGOT PASSWORD
# -------------------------
def forgot_password(email: str, db: Session):
    user = db.query(User).filter(User.email == email).first()
    if not user:
        return {"message": "User not found"}
    token = create_access_token({"sub": user.email})
    send_reset_email(email, token)
    return {"message": "Password reset email sent"}

# -------------------------
# RESET PASSWORD
# -------------------------
def reset_password(token: str, new_password: str, db: Session):
    payload = decode_access_token(token)
    email = payload.get("sub")
    user = db.query(User).filter(User.email == email).first()
    if not user:
        return {"message": "Invalid token"}
    user.hashed_password = hash_password(new_password)
    db.commit()
    return {"message": "Password reset successful"}

# -------------------------
# GET USER BY EMAIL
# -------------------------
def get_user_by_email(email: str, db: Session):
    return db.query(User).filter(User.email == email).first()
