from sqlalchemy.orm import Session
from models.rbac import Role

def create_role(db: Session, role):
    new_role = Role(
        name=role.name,
        description=role.description
    )
    db.add(new_role)
    db.commit()
    db.refresh(new_role)
    return new_role

def get_all_roles(db: Session):
    return db.query(Role).all()

def get_role_by_id(db: Session, role_id: int):
    return db.query(Role).filter(Role.id == role_id).first()

def delete_role(db: Session, role_id: int):
    role = db.query(Role).filter(Role.id == role_id).first()
    if role:
        db.delete(role)
        db.commit()
        return {"message": "Role deleted successfully"}
    return {"error": "Role not found"}
