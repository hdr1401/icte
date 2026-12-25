from fastapi import APIRouter
router=APIRouter(prefix="/auth", tags=["authentication"])
@router.post("/patient/otp")
def request_otp():
    return {"message":"OTP provider integration pending"}
