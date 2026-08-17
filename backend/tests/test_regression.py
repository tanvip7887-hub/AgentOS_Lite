import sys
import os

sys.path.append(os.path.abspath('d:/AgentOS_Lite/backend'))
from app.rag.rag_service import RAGService

rag = RAGService()

collection = rag.vector_store.collection
res = collection.get(limit=100)
meesho_doc_id = None
blockchain_doc_id = None

for m in res['metadatas']:
    if m.get('document_name') == 'meesho_clone.docx' and meesho_doc_id is None:
        meesho_doc_id = m.get('document_id')
    if m.get('document_name') == 'blockchain.pdf' and blockchain_doc_id is None:
        blockchain_doc_id = m.get('document_id')

if not meesho_doc_id:
    print("Warning: meesho_doc_id not found in metadata.")
if not blockchain_doc_id:
    print("Warning: blockchain_doc_id not found in metadata.")

def run_test(name, question, doc_id=None):
    print(f"\n--- {name} ---")
    print(f"Question: {question}")
    if doc_id:
        print(f"Filter: document_id={doc_id}")
    
    try:
        rag.generator.generate = lambda q, ctx: "[MOCK ANSWER GENERATED]"
        result = rag.query(question, top_k=3, document_id=doc_id)
        print(f"Level: {result['level']}")
        print(f"Confidence: {result['confidence']}")
        print(f"Sources: {[s.get('document_name') for s in result.get('sources', [])]}")
    except Exception as e:
        print(f"Error: {e}")

run_test("Test A: Overview Meesho", "Explain the project overview of Meesho")
run_test("Test B: Vague WITH Meesho doc_id", "What technologies are used in this project?", doc_id=meesho_doc_id)
run_test("Test C: Specific Meesho", "How does Redis help this marketplace handle high traffic?")
run_test("Test D: Blockchain Consensus", "Explain blockchain consensus", doc_id=blockchain_doc_id)
run_test("Test E: Photosynthesis", "How does photosynthesis work?")
run_test("Test F: Capital of France", "What is the capital of France?")
run_test("Test G: Invalid doc_id", "Explain the project overview", doc_id="invalid_12345")
