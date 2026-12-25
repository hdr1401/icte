from pydantic import BaseModel, Field
class PrescriptionCreate(BaseModel):
    patient_number: str
    instructions: str = Field(min_length=1, max_length=10000)
