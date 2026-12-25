from fastapi import APIRouter
router=APIRouter(prefix="/patients", tags=["patients"])
@router.get("/search")
def search_patients():
    return {"items": [], "note":"Implement authenticated minimum-data search and consent checks."}
