import sys
import os
import hashlib
sys.path.append(r'd:\AgentOS_Lite\backend')
import codecs
sys.stdout = codecs.getwriter('utf-8')(sys.stdout.detach())

import fitz  # PyMuPDF
from app.rag.rag_service import RAGService
from app.rag.vector_store import VectorStore

def create_dummy_pdf(filename):
    doc = fitz.open()
    page = doc.new_page()
    page.insert_text((50, 50), "This is a dummy document for testing duplicate prevention. " * 10)
    page.insert_text((50, 150), "Byzantine Generals Problem is interesting. " * 10)
    doc.save(filename)
    doc.close()

def run_tests():
    rs = RAGService()
    vs = VectorStore()
    
    pdf_path = "test_duplicate.pdf"
    create_dummy_pdf(pdf_path)
    
    with open(pdf_path, 'rb') as f:
        content = f.read()
    file_hash = hashlib.sha256(content).hexdigest()
    
    print(f"Test PDF Hash: {file_hash}")
    initial_count = vs.get_collection_count()
    print(f"Initial Collection Count: {initial_count}")
    
    print("\n--- FIRST UPLOAD ---")
    res1 = rs.ingest_pdf(pdf_path, document_id="doc1", document_name="test_duplicate.pdf", file_hash=file_hash)
    print("Result 1:", res1)
    
    count_after_first = vs.get_collection_count()
    print(f"Collection Count after 1st upload: {count_after_first}")
    
    print("\n--- SECOND UPLOAD (Duplicate) ---")
    res2 = rs.ingest_pdf(pdf_path, document_id="doc2", document_name="test_duplicate.pdf", file_hash=file_hash)
    print("Result 2:", res2)
    
    count_after_second = vs.get_collection_count()
    print(f"Collection Count after 2nd upload: {count_after_second}")
    
    print("\n--- QUERY TEST ---")
    query_res = rs.query("What is interesting about the Byzantine Generals?")
    print(f"Query level: {query_res.get('level')}")
    print("Query sources:")
    for idx, item in enumerate(query_res.get('sources', [])):
        print(f"  Source {idx + 1} (Doc: {item.get('document_name')}): Distance {item.get('distance')}")

    if os.path.exists(pdf_path):
        os.remove(pdf_path)

if __name__ == '__main__':
    run_tests()
