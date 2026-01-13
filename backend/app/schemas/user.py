from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional


class FamilyBase(BaseModel):
    name: str


class FamilyCreate(FamilyBase):
    pass


class Family(FamilyBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class UserBase(BaseModel):
    email: EmailStr
    name: str
    role: str  # 'parent' or 'child'


class UserCreate(UserBase):
    password: str
    family_id: Optional[int] = None
    family_name: Optional[str] = None


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class User(UserBase):
    id: int
    family_id: int
    created_at: datetime

    class Config:
        from_attributes = True


class UserWithFamily(User):
    family: Family

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    email: Optional[str] = None

