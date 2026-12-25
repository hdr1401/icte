from pydantic import BaseModel, Field
class PatientCreate(BaseModel):
    full_name: str = Field(min_length=1, max_length=200)
    phone_e164: str = Field(min_length=8, max_length=20)
class PatientPublic(BaseModel):
    patient_number: str
    full_name: str
