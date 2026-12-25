from pydantic import BaseModel, Field
class HospitalRegistration(BaseModel):
    name: str = Field(min_length=2, max_length=200)
    registration_number: str = Field(min_length=3, max_length=100)
