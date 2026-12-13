from fastapi import FastAPI, UploadFile
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI(title="T.A.R.S. API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_methods=["POST"],
)

@app.post("/documents")
async def receive_document(file: UploadFile):
    return {
        "filename": file.filename,
        "size_bytes": file.size,
    }