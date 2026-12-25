from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import String
from app.database import Base
class LabReport(Base):
    __tablename__ = "lab_reports"
    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    patient_id: Mapped[str] = mapped_column(String(36), index=True)
    file_key: Mapped[str] = mapped_column(String(500))
