from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from ..database import get_db
from ..models.user import User
from ..schemas.user import User as UserSchema
from ..services.auth import get_current_user

router = APIRouter(prefix="/users", tags=["users"])


@router.get("/family", response_model=List[UserSchema])
def get_family_members(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get all members of current user's family"""
    family_members = db.query(User).filter(
        User.family_id == current_user.family_id
    ).all()
    
    return family_members

