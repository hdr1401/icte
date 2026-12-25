from pydantic import BaseModel, Field
class MedicalRecordCreate(BaseModel):
    patient_number: str
    summary: str = Field(min_length=1, max_length=10000)
