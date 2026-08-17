import json
import logging
import uuid
from app.rag.rag_service import RAGService

logging.basicConfig(level=logging.WARNING)

def run_tests():
    service = RAGService()
    # Mock LLM generation to avoid delays
    service.generator.generate = lambda q, ctx: "Mocked LLM Answer based on context."
    retriever = service.retriever
    
    # Insert a dummy document directly into vector_store
    dummy_doc_id = str(uuid.uuid4())
    dummy_texts = [
        "This is a document about the AgentOS Lite project.",
        "The architecture of the marketplace uses FastAPI, Next.js, and Redis.",
        "Redis helps this marketplace by caching user sessions and seller approval state.",
        "Seller approval works by verifying the seller's email and activating their account in PostgreSQL."
    ]
    dummy_embeddings = service.embedding_service.embed_documents(dummy_texts)
    dummy_chunks = [
        {"text": dummy_texts[0], "chunk_index": 0, "document_id": dummy_doc_id, "document_name": "dummy.pdf"},
        {"text": dummy_texts[1], "chunk_index": 1, "document_id": dummy_doc_id, "document_name": "dummy.pdf"},
        {"text": dummy_texts[2], "chunk_index": 2, "document_id": dummy_doc_id, "document_name": "dummy.pdf"},
        {"text": dummy_texts[3], "chunk_index": 3, "document_id": dummy_doc_id, "document_name": "dummy.pdf"},
    ]
    service.vector_store.add_documents(dummy_chunks, dummy_embeddings)
    print(f"Ingested dummy document: {dummy_doc_id}")
    
    queries = [
        ("A. Valid doc + overview", "Give an overview of this document.", dummy_doc_id),
        ("B. Valid doc + factual", "How does Redis help this marketplace?", dummy_doc_id),
        ("B. Valid doc + factual", "How does seller approval work?", dummy_doc_id),
        ("B. Valid doc + factual", "What architecture does the marketplace use?", dummy_doc_id),
        ("C. Unrelated query", "What is the capital of France?", None),
        ("D. Fake document_id", "Give an overview of this document.", "fake-id-12345"),
        ("E. Overview without doc_id", "Give an overview of the project.", None),
        ("F. False-positive overview", "What architecture does Redis use?", None),
        ("F. False-positive overview", "What technologies does the seller module use?", None),
        ("F. False-positive overview", "What are the main features of Redis?", None),
        ("F. False-positive overview", "Explain the Redis caching architecture.", None),
    ]
    
    for desc, q, doc_id in queries:
        print(f"\n[{desc}] Query: '{q}' (doc_id: {doc_id})")
        is_ov = retriever._is_overview_question(q)
        res = service.query(q, document_id=doc_id)
        
        conf = res.get('confidence', 'N/A (removed from API)')
        lvl = res.get('level', 'N/A')
        srcs = len(res.get('sources', []))
        
        print(f"  _is_overview: {is_ov}")
        print(f"  Level: {lvl}")
        print(f"  Confidence exposed in API: {conf}")
        print(f"  Sources: {srcs}")

if __name__ == '__main__':
    run_tests()
