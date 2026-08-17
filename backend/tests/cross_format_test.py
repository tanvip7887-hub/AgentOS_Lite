import sys
import os
import hashlib
from docx import Document
from pptx import Presentation
from pptx.util import Inches
from reportlab.pdfgen import canvas

sys.path.append(os.path.abspath('d:/AgentOS_Lite/backend'))
from app.rag.document_loader import load_document, normalize_text
from app.rag.rag_service import RAGService

# Create test documents
text_content = "Hello World\nProject Overview\nRedis Cache"

# Create PDF
pdf_path = "test_doc.pdf"
c = canvas.Canvas(pdf_path)
c.drawString(100, 800, "Hello World")
c.drawString(100, 780, "Project Overview")
c.drawString(100, 760, "Redis Cache")
c.save()

# Create DOCX
docx_path = "test_doc.docx"
doc = Document()
doc.add_paragraph("Hello World")
doc.add_paragraph("Project Overview")
doc.add_paragraph("Redis Cache")
doc.save(docx_path)

# Create PPTX
pptx_path = "test_doc.pptx"
prs = Presentation()
blank_slide_layout = prs.slide_layouts[6]
slide = prs.slides.add_slide(blank_slide_layout)
txBox = slide.shapes.add_textbox(Inches(1), Inches(1), Inches(3), Inches(1))
tf = txBox.text_frame
tf.text = "Hello World"
p = tf.add_paragraph()
p.text = "Project Overview"
p = tf.add_paragraph()
p.text = "Redis Cache"
prs.save(pptx_path)

print("--- CROSS FORMAT EXTRACTION & HASHING ---")

def process_file(path, ext):
    pages = load_document(path, ext)
    all_text = " ".join([p.get("text", "") for p in pages])
    norm_text = normalize_text(all_text)
    content_hash = hashlib.sha256(norm_text.encode('utf-8')).hexdigest()
    return norm_text, content_hash

pdf_norm, pdf_hash = process_file(pdf_path, ".pdf")
docx_norm, docx_hash = process_file(docx_path, ".docx")
pptx_norm, pptx_hash = process_file(pptx_path, ".pptx")

print(f"PDF Norm: '{pdf_norm}' | Hash: {pdf_hash}")
print(f"DOCX Norm: '{docx_norm}' | Hash: {docx_hash}")
print(f"PPTX Norm: '{pptx_norm}' | Hash: {pptx_hash}")

print("\nDo they match?")
print(f"PDF == DOCX: {pdf_hash == docx_hash}")
print(f"PDF == PPTX: {pdf_hash == pptx_hash}")
print(f"DOCX == PPTX: {docx_hash == pptx_hash}")

print("\n--- RAG PIPELINE TESTS ---")
rag = RAGService()

# Mock UUID to prevent cluttering ChromaDB unnecessarily if we can, but we are testing real ingestion.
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

print("\nTEST 1: New PDF")
res1 = emulate_router_upload(pdf_path)
doc_id_1 = res1.get('document_id')
print(f"Status: {res1.get('status')}")
print(f"Document ID: {doc_id_1}")

print("\nTEST 2: Same PDF again")
res2 = emulate_router_upload(pdf_path)
doc_id_2 = res2.get('document_id')
print(f"Status: {res2.get('status')}")
print(f"Document ID: {doc_id_2}")
print(f"ID Matches Test 1? {doc_id_1 == doc_id_2}")

print("\nTEST 3: DOCX with same text")
res3 = emulate_router_upload(docx_path)
doc_id_3 = res3.get('document_id')
print(f"Status: {res3.get('status')}")
print(f"Document ID: {doc_id_3}")
print(f"ID Matches Test 1? {doc_id_1 == doc_id_3}")

print("\nTEST 4: PPTX with same text")
res4 = emulate_router_upload(pptx_path)
doc_id_4 = res4.get('document_id')
print(f"Status: {res4.get('status')}")
print(f"Document ID: {doc_id_4}")
print(f"ID Matches Test 1? {doc_id_1 == doc_id_4}")

print("\nTEST 5: Different document")
with open("diff_doc.txt", "w") as f:
    f.write("This is completely different.")
# Note: upload_document only accepts pdf/docx/pptx in route, but rag_service accepts anything if load_document is bypassed.
# Let's create a different PDF.
diff_pdf = "diff.pdf"
c2 = canvas.Canvas(diff_pdf)
c2.drawString(100, 800, "Different text")
c2.save()
res5 = emulate_router_upload(diff_pdf)
print(f"Status: {res5.get('status')}")
print(f"Document ID: {res5.get('document_id')}")

print("\n--- QUERIES USING ORIGINAL MEESHO DOCUMENT ---")
meesho_id = "50af840a-a5c3-4c8c-ae5d-137cfb6bfcfe"
rag.generator.generate = lambda q, ctx: "[MOCKED OLLAMA ANSWER]"

def test_q(label, q, expected_level):
    res = rag.query(q, document_id=meesho_id)
    print(f"\nTEST: {label}")
    print(f"Query: {q}")
    print(f"Level: {res['level']} | Expected: {expected_level}")
    print(f"Sources count: {len(res['sources'])}")

test_q("TEST 6: HIGH relevance", "What architecture does the marketplace use?", "HIGH")
test_q("TEST 7: MEDIUM relevance", "How does Redis help this marketplace?", "MEDIUM")
test_q("TEST 8: Unrelated", "What is the capital of France?", "LOW")
test_q("TEST 10: Overview query", "give overview of this meesho clone project?", "LOW")

print("\nTEST 9: Query duplicate-uploaded document")
# Let's query using doc_id_2 (from the duplicate PDF upload)
q_dup = "What is the project overview?"
res_dup = rag.query(q_dup, document_id=doc_id_2)
print(f"Sources count: {len(res_dup['sources'])}")

# Cleanup
os.remove(pdf_path)
os.remove(docx_path)
os.remove(pptx_path)
os.remove(diff_pdf)
