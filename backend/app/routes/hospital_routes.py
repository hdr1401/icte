from fastapi import APIRouter
router=APIRouter(prefix="/hospitals", tags=["hospitals"])
@router.post("/register")
def register_hospital():
    return {"status":"pending_review"}
