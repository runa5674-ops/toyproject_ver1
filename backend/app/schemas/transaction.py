from pydantic import BaseModel
from datetime import datetime
from decimal import Decimal


class TransactionBase(BaseModel):
    category: str
    amount: Decimal
    description: str = ""


class TransactionCreate(TransactionBase):
    transaction_date: datetime = None


class Transaction(TransactionBase):
    id: int
    user_id: int
    transaction_date: datetime
    created_at: datetime

    class Config:
        from_attributes = True

