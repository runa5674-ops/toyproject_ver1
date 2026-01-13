from sqlalchemy import Column, Integer, Numeric, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from ..database import Base


class Allowance(Base):
    __tablename__ = "allowances"

    id = Column(Integer, primary_key=True, index=True)
    from_user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    to_user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    amount = Column(Numeric(10, 2), nullable=False)
    memo = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    from_user = relationship(
        "User", 
        back_populates="allowances_given",
        foreign_keys=[from_user_id]
    )
    to_user = relationship(
        "User", 
        back_populates="allowances_received",
        foreign_keys=[to_user_id]
    )

