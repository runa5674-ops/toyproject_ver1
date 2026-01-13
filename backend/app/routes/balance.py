from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from decimal import Decimal

from ..database import get_db
from ..models.user import User
from ..models.transaction import Transaction
from ..models.allowance import Allowance
from ..services.auth import get_current_user

router = APIRouter(prefix="/balance", tags=["balance"])


@router.get("")
def get_balance(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get current balance for user"""
    # Sum of allowances received
    allowances_sum = db.query(
        func.sum(Allowance.amount)
    ).filter(
        Allowance.to_user_id == current_user.id
    ).scalar() or Decimal(0)
    
    # Sum of transactions (expenses)
    transactions_sum = db.query(
        func.sum(Transaction.amount)
    ).filter(
        Transaction.user_id == current_user.id
    ).scalar() or Decimal(0)
    
    # Balance = Income - Expenses
    balance = allowances_sum - transactions_sum
    
    return {
        "user_id": current_user.id,
        "total_income": float(allowances_sum),
        "total_expenses": float(transactions_sum),
        "current_balance": float(balance)
    }

