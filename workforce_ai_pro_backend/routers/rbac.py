from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services import rbac_service
from schemas.rbac import RoleResponse, RoleCreate
from typing import List

router = APIRouter(prefix="/roles", tags=["RBAC"])

@router.post("/", response_model=RoleResponse)
def create_role(role: RoleCreate, db: Session = Depends(get_db)):
    return rbac_service.create_role(db, role)

@router.get("/", response_model=List[RoleResponse])
def list_roles(db: Session = Depends(get_db)):
    return rbac_service.get_all_roles(db)

@router.get("/{role_id}", response_model=RoleResponse)
def get_role(role_id: int, db: Session = Depends(get_db)):
    return rbac_service.get_role_by_id(db, role_id)

@router.delete("/{role_id}")
def delete_role(role_id: int, db: Session = Depends(get_db)):
    return rbac_service.delete_role(db, role_id)
