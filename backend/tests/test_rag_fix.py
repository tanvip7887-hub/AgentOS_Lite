import sys
import os
import requests
import time

sys.path.append(os.path.abspath('d:/AgentOS_Lite/backend'))
from app.services.chroma_service import chroma_service

collection = chroma_service.get_or_create_collection("agentos_rag")

def get_chunk_count(doc_id):
    res = collection.get(where={"document_id": doc_id})
    return len(res.get('ids', []))

# Known existing document: 50af840a-a5c3-4c8c-ae5d-137cfb6bfcfe
known_doc_id = "50af840a-a5c3-4c8c-ae5d-137cfb6bfcfe"
print(f"Chunks for existing doc before test: {get_chunk_count(known_doc_id)}")

# Test 1 & 2: Duplicate Upload
print("\n--- TEST 1 & 2: DUPLICATE UPLOAD ---")
url = "http://localhost:8080/api/rag/upload"
file_path = "d:/AgentOS_Lite/backend/MEESHO_CLONE_DOC.docx"

# Make sure backend is running. We might need to call ingest_document directly if the server is not up.
# Let's check if the file exists. If it doesn't, we'll try to find it.
if not os.path.exists(file_path):
    # Try one dir up
    file_path = "d:/AgentOS_Lite/MEESHO_CLONE_DOC.docx"
    if not os.path.exists(file_path):
        print(f"File {file_path} not found.")

# Since we don't want to rely on the server being up, we'll test via the RAGService directly first to be absolutely sure.
from app.rag.rag_service import RAGService
rag = RAGService()

# Emulate router
import uuid
import tempfile
import shutil

def emulate_router_upload(file_path):
    ext = os.path.splitext(file_path)[1].lower()
    document_id = str(uuid.uuid4())
    document_name = os.path.basename(file_path)
    
    with tempfile.NamedTemporaryFile(delete=False, suffix=ext) as tmp:
        shutil.copyfile(file_path, tmp.name)
        tmp_path = tmp.name
        
    result = rag.ingest_document(
        tmp_path, 
        file_type=ext,
        document_id=document_id, 
        document_name=document_name
    )
    
    if "document_id" not in result:
        result["document_id"] = document_id
    if "document_name" not in result:
        result["document_name"] = document_name
        
    os.remove(tmp_path)
    return result

print(f"Uploading {file_path}...")
upload_res = emulate_router_upload(file_path)
print(f"Upload result: {upload_res}")

dup_doc_id = upload_res.get('document_id')
print(f"Returned document_id: {dup_doc_id}")
print(f"Match known doc id? {dup_doc_id == known_doc_id}")

print(f"Chunks for existing doc after test: {get_chunk_count(known_doc_id)}")

print("\n--- TEST 3: QUERY USING RETURNED ID (REDIS) ---")
q1 = "How does Redis help this marketplace?"
rag.generator.generate = lambda q, ctx: "[MOCKED OLLAMA ANSWER]"
res1 = rag.query(q1, document_id=dup_doc_id)
print(f"Level: {res1['level']}")
print(f"Confidence: {res1['confidence']}")
print(f"Sources count: {len(res1['sources'])}")

print("\n--- TEST 4: QUERY USING RETURNED ID (ARCHITECTURE) ---")
q2 = "What architecture does the marketplace use?"
res2 = rag.query(q2, document_id=dup_doc_id)
print(f"Level: {res2['level']}")
print(f"Confidence: {res2['confidence']}")
print(f"Sources count: {len(res2['sources'])}")

print("\n--- TEST 5: NEW DOCUMENT BEHAVIOR ---")
with open("test_new_doc.txt", "w") as f:
    f.write("This is a completely new test document about quantum computing.")
new_upload_res = emulate_router_upload("test_new_doc.txt")
print(f"Upload result: {new_upload_res}")
new_doc_id = new_upload_res.get('document_id')
print(f"New doc chunks: {get_chunk_count(new_doc_id)}")
os.remove("test_new_doc.txt")
