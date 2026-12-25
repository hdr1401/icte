from fastapi import APIRouter
router=APIRouter(prefix="/admin", tags=["administration"])
@router.get("/hospitals/pending")
def pending_hospitals():
    return {"items": []}
