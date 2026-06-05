from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from database import get_db
from schemas import user
from services import auth_service
from utils.jwt_handler import verify_token

router = APIRouter(prefix="/auth", tags=["Authentication"])
security = HTTPBearer()

# -------------------------
# REGISTER
# -------------------------
@router.post("/register", response_model=user.UserOut)
def register_user(request: user.UserCreate, db: Session = Depends(get_db)):
    return auth_service.register_user(request, db)

# -------------------------
# LOGIN
# -------------------------
@router.post("/login")
def login_user(request: user.UserCreate, db: Session = Depends(get_db)):
    token = auth_service.login_user(request, db)
    if not token:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return {"access_token": token, "token_type": "bearer"}

# -------------------------
# FORGOT PASSWORD
# -------------------------
@router.post("/forgot-password")
def forgot_password(email: str, db: Session = Depends(get_db)):
    return auth_service.forgot_password(email, db)

# -------------------------
# RESET PASSWORD
# -------------------------
@router.post("/reset-password")
def reset_password(token: str, new_password: str, db: Session = Depends(get_db)):
    return auth_service.reset_password(token, new_password, db)

# -------------------------
# PROTECTED ROUTE (Authorize button)
# -------------------------
@router.get("/me", response_model=user.UserOut)
def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security),
                     db: Session = Depends(get_db)):
    token = credentials.credentials
    payload = verify_token(token)
    if not payload:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")
    current_user = auth_service.get_user_by_email(payload.get("sub"), db)
    if not current_user:
        raise HTTPException(status_code=404, detail="User not found")
    return current_user
