from fastapi import APIRouter, UploadFile

router = APIRouter(prefix="/documents", tags=["documents"])

@router.post("")
async def receive_document(file: UploadFile) -> dict:
    return {
        "filename": file.filename,
        "size_bytes": file.size,
    }
