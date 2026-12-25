from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import String
from app.database import Base
class Hospital(Base):
    __tablename__ = "hospitals"
    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    name: Mapped[str] = mapped_column(String(200))
    registration_number: Mapped[str] = mapped_column(String(100), unique=True)
    approval_status: Mapped[str] = mapped_column(String(20), default="pending")
