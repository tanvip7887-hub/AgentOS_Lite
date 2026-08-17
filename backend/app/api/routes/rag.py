import os
import tempfile
from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel
from app.rag.rag_service import RAGService

router = APIRouter(prefix="/api/rag", tags=["RAG"])
rag_service = RAGService()

class QueryRequest(BaseModel):
    question: str
    top_k: int = 3
    document_id: str | None = None

@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    """
    Accept a document file, save it temporarily, and ingest it into the RAG system.
    """
    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in [".pdf", ".docx", ".pptx"]:
        raise HTTPException(status_code=400, detail="Only PDF, DOCX, and PPTX files are supported.")
        
    # Save the file temporarily
    try:
        import uuid
        
        document_id = str(uuid.uuid4())
        document_name = file.filename
        
        content = await file.read()
        
        fd, tmp_path = tempfile.mkstemp(suffix=ext)
        with os.fdopen(fd, "wb") as f:
            f.write(content)
            
        # Ingest into RAG system
        result = rag_service.ingest_document(
            tmp_path, 
            file_type=ext,
            document_id=document_id, 
            document_name=document_name
        )
        
        if result.get("status") == "error":
            raise HTTPException(status_code=400, detail=result.get("message"))
            
        # If it's a duplicate, result already has the correct existing document_id.
        # Otherwise, we append the newly generated ones.
        if "document_id" not in result:
            result["document_id"] = document_id
        if "document_name" not in result:
            result["document_name"] = document_name
            
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process document: {e}")
    finally:
        # Ensure temporary file is cleaned up
        if 'tmp_path' in locals() and os.path.exists(tmp_path):
            try:
                os.remove(tmp_path)
            except Exception:
                pass

@router.post("/query")
async def query_rag(request: QueryRequest):
    """
    Query the RAG system with a question and retrieve an answer based on the stored context.
    """
    if not request.question or not request.question.strip():
        raise HTTPException(status_code=400, detail="Question cannot be empty.")
        
    if request.top_k <= 0:
        raise HTTPException(status_code=400, detail="top_k must be greater than 0.")
        
    try:
        result = rag_service.query(request.question, top_k=request.top_k, document_id=request.document_id)
        return result
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to execute query: {e}")
