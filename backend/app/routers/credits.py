from fastapi import APIRouter, HTTPException

from app.schemas import Balance, Price

router = APIRouter(prefix="/credits", tags=["credits"])

NOT_BUILT = "Not built yet: comes with Issue 5 (credits)."


@router.get("", response_model=Balance)
async def get_balance() -> Balance:
    """The signed-in user's credit balance, for the navbar."""
    raise HTTPException(status_code=501, detail=NOT_BUILT)


@router.get("/prices", response_model=list[Price])
async def get_prices() -> list[Price]:
    """What each parser, chunker and retriever costs, for the + menu."""
    raise HTTPException(status_code=501, detail=NOT_BUILT)


@router.post("/top-up", response_model=Balance)
async def top_up() -> Balance:
    """Demo "Add credits" button: grants a fixed pack, no payment."""
    raise HTTPException(status_code=501, detail=NOT_BUILT)