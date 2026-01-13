from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from ..database import get_db
from ..models.user import User
from ..models.allowance import Allowance
from ..schemas.allowance import Allowance as AllowanceSchema, AllowanceCreate
from ..services.auth import get_current_user, get_current_parent

router = APIRouter(prefix="/allowances", tags=["allowances"])


@router.post("", response_model=AllowanceSchema, status_code=status.HTTP_201_CREATED)
def create_allowance(
    allowance_data: AllowanceCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_parent)  # Only parents can give allowance
):
    """Create a new allowance (parent gives money to child)"""
    # Check if to_user exists and is in the same family
    to_user = db.query(User).filter(User.id == allowance_data.to_user_id).first()
    if not to_user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Recipient user not found"
        )
    
    if to_user.family_id != current_user.family_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Can only give allowance to family members"
        )
    
    db_allowance = Allowance(
        from_user_id=current_user.id,
        to_user_id=allowance_data.to_user_id,
        amount=allowance_data.amount,
        memo=allowance_data.memo
    )
    db.add(db_allowance)
    db.commit()
    db.refresh(db_allowance)
    
    return db_allowance


@router.get("", response_model=List[AllowanceSchema])
def get_allowances(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get all allowances (given or received) for current user"""
    allowances = db.query(Allowance).filter(
        (Allowance.from_user_id == current_user.id) | 
        (Allowance.to_user_id == current_user.id)
    ).order_by(Allowance.created_at.desc()).offset(skip).limit(limit).all()
    
    return allowances


@router.get("/received", response_model=List[AllowanceSchema])
def get_received_allowances(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get allowances received by current user"""
    allowances = db.query(Allowance).filter(
        Allowance.to_user_id == current_user.id
    ).order_by(Allowance.created_at.desc()).offset(skip).limit(limit).all()
    
    return allowances


@router.get("/given", response_model=List[AllowanceSchema])
def get_given_allowances(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_parent)
):
    """Get allowances given by current user (parents only)"""
    allowances = db.query(Allowance).filter(
        Allowance.from_user_id == current_user.id
    ).order_by(Allowance.created_at.desc()).offset(skip).limit(limit).all()
    
    return allowances

