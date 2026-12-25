from fastapi import APIRouter
router=APIRouter(prefix="/consents", tags=["consent"])
@router.get("/")
def list_consents():
    return {"items": [], "note":"Require authenticated patient context before implementation."}
