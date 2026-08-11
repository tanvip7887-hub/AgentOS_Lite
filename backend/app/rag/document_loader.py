import os
import pymupdf
import docx
import pptx
import unicodedata
import re

def normalize_text(text: str) -> str:
    """
    Deterministic normalization of text for semantic content hashing.
    """
    # Normalize unicode (e.g. smart quotes to regular, combined chars)
    text = unicodedata.normalize('NFKC', text)
    # Convert to lowercase (optional, but good for true semantic deduplication)
    text = text.lower()
    # Replace any sequence of whitespace (newlines, tabs, spaces) with a single space
    text = re.sub(r'\s+', ' ', text)
    # Remove non-alphanumeric chars (excluding spaces) to avoid punctuation tricking the hash?
    # User said: "Do NOT aggressively remove punctuation or rewrite the document because that could cause genuinely different documents to become duplicates."
    # So we just do whitespace normalization and unicode normalization.
    return text.strip()

def load_pdf(file_path: str) -> list[dict]:
    """
    Load a PDF and extract text from each page.
    """
    try:
        doc = pymupdf.open(file_path)
    except Exception as e:
        raise ValueError(f"Failed to open '{file_path}' as a PDF. Error: {e}")
        
    extracted_pages = []
    for i in range(len(doc)):
        page = doc[i]
        text = page.get_text()
        if text.strip():
            extracted_pages.append({"text": text, "page": i + 1})
            
    doc.close()
    return extracted_pages

def load_docx(file_path: str) -> list[dict]:
    """
    Load a DOCX and extract text from paragraphs and tables.
    Returns it as a single 'page' since DOCX lacks strict page boundaries in python-docx.
    """
    try:
        doc = docx.Document(file_path)
    except Exception as e:
        raise ValueError(f"Failed to open '{file_path}' as a DOCX. Error: {e}")
        
    full_text = []
    for para in doc.paragraphs:
        if para.text.strip():
            full_text.append(para.text.strip())
            
    for table in doc.tables:
        for row in table.rows:
            row_text = [cell.text.strip() for cell in row.cells if cell.text.strip()]
            if row_text:
                full_text.append(" | ".join(row_text))
                
    combined_text = "\n".join(full_text)
    if combined_text.strip():
        return [{"text": combined_text, "page": 1}]
    return []

def load_pptx(file_path: str) -> list[dict]:
    """
    Load a PPTX and extract text from slides.
    Each slide acts as a page.
    """
    try:
        prs = pptx.Presentation(file_path)
    except Exception as e:
        raise ValueError(f"Failed to open '{file_path}' as a PPTX. Error: {e}")
        
    extracted_pages = []
    for i, slide in enumerate(prs.slides):
        slide_text = []
        for shape in slide.shapes:
            if hasattr(shape, "text") and shape.text.strip():
                slide_text.append(shape.text.strip())
                
        combined = "\n".join(slide_text)
        if combined.strip():
            extracted_pages.append({"text": combined, "page": i + 1})
            
    return extracted_pages

def load_document(file_path: str, ext: str) -> list[dict]:
    """
    Generic loader that delegates to the appropriate format.
    """
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"The file at '{file_path}' does not exist.")
        
    ext = ext.lower()
    if ext == ".pdf":
        return load_pdf(file_path)
    elif ext == ".docx":
        return load_docx(file_path)
    elif ext == ".pptx":
        return load_pptx(file_path)
    else:
        raise ValueError(f"Unsupported extension: {ext}")
