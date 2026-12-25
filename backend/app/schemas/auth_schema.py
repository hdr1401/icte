from pydantic import BaseModel, Field
class OtpRequest(BaseModel):
    phone: str = Field(min_length=8, max_length=20)
class OtpVerify(OtpRequest):
    otp: str = Field(min_length=4, max_length=8)
