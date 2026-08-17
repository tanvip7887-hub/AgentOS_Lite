import sys
import os

sys.path.append(os.path.abspath('d:/AgentOS_Lite/backend'))

from app.rag.rag_service import RAGService
import reportlab.pdfgen.canvas as canvas
import docx
import pptx

text_content = "Byzantine Generals Problem\n\nConsensus in distributed systems"

pdf_path = "test_doc.pdf"
docx_path = "test_doc.docx"
pptx_path = "test_doc.pptx"
other_pdf_path = "other_doc.pdf"

# Create PDF
c = canvas.Canvas(pdf_path)
c.drawString(100, 700, "Byzantine Generals Problem")
c.drawString(100, 680, "Consensus in distributed systems")
c.save()

# Create DOCX
doc = docx.Document()
doc.add_paragraph("Byzantine Generals Problem")
doc.add_paragraph("Consensus in distributed systems")
doc.save(docx_path)

# Create PPTX
prs = pptx.Presentation()
slide = prs.slides.add_slide(prs.slide_layouts[0])
slide.shapes.title.text = "Byzantine Generals Problem\nConsensus in distributed systems"
prs.save(pptx_path)

# Create Another PDF
c2 = canvas.Canvas(other_pdf_path)
c2.drawString(100, 700, "Completely different content about rockets.")
c2.save()

rag = RAGService()
initial_count = rag.vector_store.get_collection_count()
print(f"Initial count: {initial_count}")

print("\nTEST 1: Upload PDF")
res1 = rag.ingest_document(pdf_path, ".pdf", "doc_pdf", "test_doc.pdf")
print(res1)
count1 = rag.vector_store.get_collection_count()
print(f"Count after Test 1: {count1}")

print("\nTEST 2: Upload same PDF")
res2 = rag.ingest_document(pdf_path, ".pdf", "doc_pdf_2", "test_doc.pdf")
print(res2)
count2 = rag.vector_store.get_collection_count()
print(f"Count after Test 2: {count2}")

print("\nTEST 3: Upload same DOCX")
res3 = rag.ingest_document(docx_path, ".docx", "doc_docx", "test_doc.docx")
print(res3)
count3 = rag.vector_store.get_collection_count()
print(f"Count after Test 3: {count3}")

print("\nTEST 4: Upload same PPTX")
res4 = rag.ingest_document(pptx_path, ".pptx", "doc_pptx", "test_doc.pptx")
print(res4)
count4 = rag.vector_store.get_collection_count()
print(f"Count after Test 4: {count4}")

print("\nTEST 5: Upload different PDF")
res5 = rag.ingest_document(other_pdf_path, ".pdf", "doc_other", "other_doc.pdf")
print(res5)
count5 = rag.vector_store.get_collection_count()
print(f"Count after Test 5: {count5}")

print("\nTEST 6: Query HIGH relevance")
res6 = rag.query("What is the Byzantine Generals Problem?", top_k=2)
print({k: v for k, v in res6.items() if k != "sources" and k != "answer"})
print(f"Level: {res6.get('level')}")

print("\nTEST 7: Query MEDIUM relevance")
res7 = rag.query("How do distributed systems achieve consensus with history?", top_k=2)
print({k: v for k, v in res7.items() if k != "sources" and k != "answer"})
print(f"Level: {res7.get('level')}")

print("\nTEST 8: Query LOW relevance")
res8 = rag.query("How does photosynthesis work in plants?", top_k=2)
print({k: v for k, v in res8.items() if k != "sources" and k != "answer"})
print(f"Level: {res8.get('level')}")

os.remove(pdf_path)
os.remove(docx_path)
os.remove(pptx_path)
os.remove(other_pdf_path)
