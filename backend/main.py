from fastapi import FastAPI, UploadFile

app = FastAPI(title="T.A.R.S. API")


@app.post("/documents")
async def receive_document(file: UploadFile):
    return {
        "filename": file.filename,
        "size_bytes": file.size,
    }
