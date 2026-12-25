from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import String, Text
from app.database import Base
class Prescription(Base):
    __tablename__ = "prescriptions"
    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    patient_id: Mapped[str] = mapped_column(String(36), index=True)
    instructions: Mapped[str] = mapped_column(Text)
