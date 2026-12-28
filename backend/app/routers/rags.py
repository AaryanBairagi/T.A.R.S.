from fastapi import APIRouter, HTTPException

from app.schemas import RagCreate, RagOut

router = APIRouter(prefix="/rags", tags=["rags"])

NOT_BUILT = "Not built yet: comes with Issue 6 (ingestion)."


@router.post("", response_model=RagOut, status_code=201)
async def create_rag(body: RagCreate) -> RagOut:
    """Create a RAG. Its files are then sent to POST /documents."""
    raise HTTPException(status_code=501, detail=NOT_BUILT)


@router.get("", response_model=list[RagOut])
async def list_rags() -> list[RagOut]:
    """Every RAG of the signed-in user, for the left sidebar."""
    raise HTTPException(status_code=501, detail=NOT_BUILT)


@router.get("/{rag_id}", response_model=RagOut)
async def get_rag(rag_id: str) -> RagOut:
    """One RAG, for the artifact panel."""
    raise HTTPException(status_code=501, detail=NOT_BUILT)