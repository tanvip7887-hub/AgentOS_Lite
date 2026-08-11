def chunk_documents(
    documents: list[dict],
    chunk_size: int = 1000,
    chunk_overlap: int = 200
) -> list[dict]:
    """
    Split long text into smaller chunks with overlap.
    Maintains the page number and adds a chunk index.
    """
    if chunk_size <= 0:
        raise ValueError("chunk_size must be greater than 0")
    if chunk_overlap < 0:
        raise ValueError("chunk_overlap must be greater than or equal to 0")
    if chunk_overlap >= chunk_size:
        raise ValueError("chunk_overlap must be less than chunk_size")
        
    chunked_documents = []
    
    for doc in documents:
        text = doc.get("text", "")
        page = doc.get("page")
        
        if not text.strip():
            continue
            
        step = chunk_size - chunk_overlap
        chunk_index = 0
        
        # Iterate over text in steps of (chunk_size - chunk_overlap)
        for i in range(0, len(text), step):
            chunk_text = text[i:i + chunk_size].strip()
            
            if chunk_text:
                chunked_documents.append({
                    "text": chunk_text,
                    "page": page,
                    "chunk_index": chunk_index
                })
                chunk_index += 1
                
            # Stop if this chunk reaches or passes the end of the text
            if i + chunk_size >= len(text):
                break
                
    return chunked_documents
