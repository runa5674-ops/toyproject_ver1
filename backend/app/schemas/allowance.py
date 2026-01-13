from pydantic import BaseModel
from datetime import datetime
from decimal import Decimal


class AllowanceBase(BaseModel):
    to_user_id: int
    amount: Decimal
    memo: str = ""


class AllowanceCreate(AllowanceBase):
    pass


class Allowance(AllowanceBase):
    id: int
    from_user_id: int
    created_at: datetime

    class Config:
        from_attributes = True

