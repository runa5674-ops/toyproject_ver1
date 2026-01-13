from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from ..database import Base


class Family(Base):
    __tablename__ = "families"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    users = relationship("User", back_populates="family")


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    name = Column(String, nullable=False)
    role = Column(String, nullable=False)  # 'parent' or 'child'
    family_id = Column(Integer, ForeignKey("families.id"), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    family = relationship("Family", back_populates="users")
    transactions = relationship("Transaction", back_populates="user")
    allowances_given = relationship(
        "Allowance", 
        back_populates="from_user",
        foreign_keys="Allowance.from_user_id"
    )
    allowances_received = relationship(
        "Allowance", 
        back_populates="to_user",
        foreign_keys="Allowance.to_user_id"
    )

