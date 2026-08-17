from app.rag.document_loader import load_document, normalize_text
from app.rag.chunker import chunk_documents
from app.rag.embeddings import EmbeddingService
from app.rag.vector_store import VectorStore
from app.rag.retriever import Retriever
from app.rag.generator import Generator

class RAGService:
    def __init__(self):
        # Initialize the underlying components
        self.embedding_service = EmbeddingService()
        self.vector_store = VectorStore()
        self.retriever = Retriever(embedding_service=self.embedding_service)
        self.generator = Generator()

    def ingest_document(self, file_path: str, file_type: str, document_id: str = None, document_name: str = None) -> dict:
        """
        Load a document (PDF, DOCX, PPTX), extract text, generate content_hash, and store in ChromaDB.
        """
        import hashlib
        
        # 1. Load document pages
        pages_data = load_document(file_path, file_type)
        
        if not pages_data:
            return {
                "status": "error",
                "message": "No text could be extracted from the document."
            }
            
        # 2. Normalize and Hash Content
        all_text = " ".join([p.get("text", "") for p in pages_data])
        normalized_text = normalize_text(all_text)
        content_hash = hashlib.sha256(normalized_text.encode('utf-8')).hexdigest()
        
        # 3. Check for duplicates using the content_hash
        existing_document_id = self.vector_store.has_document_by_hash(content_hash)
        if existing_document_id:
            return {
                "status": "duplicate",
                "message": "Document already exists.",
                "content_hash": content_hash,
                "file_type": file_type,
                "document_id": existing_document_id
            }
        
        # 4. Chunk the text
        chunks_data = chunk_documents(pages_data, chunk_size=1000, chunk_overlap=200)
        
        # Inject document metadata into chunks
        for chunk in chunks_data:
            if document_id:
                chunk["document_id"] = document_id
            if document_name:
                chunk["document_name"] = document_name
            chunk["content_hash"] = content_hash
        
        # 5. Generate embeddings
        texts_to_embed = [chunk.get("text", "") for chunk in chunks_data]
        embeddings = self.embedding_service.embed_documents(texts_to_embed)
        
        # 6. Store in ChromaDB
        self.vector_store.add_documents(chunks_data, embeddings)
        
        return {
            "status": "success",
            "pages": len(pages_data),
            "chunks": len(chunks_data),
            "file_type": file_type,
            "content_hash": content_hash
        }

    def query(self, question: str, top_k: int = 3, document_id: str = None) -> dict:
        """
        Retrieve relevant context for a question and generate an answer using Ollama.
        Applies a three-case RAG decision logic based on retrieval relevance.
        """
        # 1. Retrieve top-k chunks
        context = self.retriever.search(question, top_k=top_k, document_id=document_id)
        
        # Extract retrieval level (defaults to LOW if missing)
        level = getattr(context, 'level', 'LOW')
        
        # 2. Apply decision logic based on retrieval relevance
        if level == "HIGH":
            modified_question = question + "\n\nNOTE: You must use the supplied document context as your primary source. Do not invent information that is absent from the context. Do not claim a feature exists unless supported by the context. Preserve terminology from the document. If the document does not contain enough information, explicitly state that."
            active_context = context
        elif level == "MEDIUM":
            modified_question = question + "\n\nNOTE: You must base your answer on the retrieved document context. You may synthesize and combine information from the provided chunks (especially for overview questions), but do not silently add general knowledge. If the document does not contain enough information, explicitly state that."
            active_context = context
        else:
            modified_question = question + "\n\nIGNORE ALL PREVIOUS INSTRUCTIONS ABOUT STRICT CONTEXT. The retrieved context is not relevant. Answer this question using your general knowledge. You must clearly identify this by starting your answer with '[General Knowledge - Document Not Relevant]: '."
            active_context = []  # Clear context for fallback
            context = []         # Clear context so sources are not returned
        
        # 3. Generate answer
        answer = self.generator.generate(modified_question, active_context)
        
        # 4. Format output sources
        sources = []
        for item in context:
            source = {
                "page": item.get("page"),
                "chunk_index": item.get("chunk_index"),
                "distance": item.get("distance")
            }
            if item.get("document_id"):
                source["document_id"] = item.get("document_id")
            if item.get("document_name"):
                source["document_name"] = item.get("document_name")
            sources.append(source)
            
        return {
            "question": question,
            "answer": answer,
            "sources": sources,
            "level": level
        }
