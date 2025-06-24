from fastapi import APIRouter, UploadFile, File
from fastapi.responses import FileResponse
import mimetypes


import os

router = APIRouter()

UPLOAD_DIR = "uploads"


os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/")
async def upload_file(file: UploadFile = File(...)):
    file_location = f"{UPLOAD_DIR}/{file.filename}"
    with open(file_location, "wb") as f:
        f.write(await file.read())
    return {"filename": file.filename, "status": "uploaded"}


@router.get("/{filename}")
async def get_uploaded_file(filename: str):
    file_path = f"uploads/{filename}"
    media_type, _ = mimetypes.guess_type(file_path)
    return FileResponse(file_path, media_type=media_type or "application/octet-stream")
