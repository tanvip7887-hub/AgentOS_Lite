import hashlib
from app.services.chroma_service import chroma_service

class VectorStore:
    def __init__(self):
        # Uses the existing global chroma_service which already handles primary/fallback logic
        self.collection = chroma_service.get_or_create_collection("agentos_rag")
        
    def add_documents(self, documents: list[dict], embeddings: list[list[float]]) -> None:
        """
        Store documents and their corresponding embeddings into ChromaDB.
        """
        if not documents:
            return
            
        if len(documents) != len(embeddings):
            raise ValueError(f"Mismatch: {len(documents)} documents vs {len(embeddings)} embeddings.")
            
        ids = []
        texts = []
        metadatas = []
        
        for doc in documents:
            text = doc.get("text", "")
            page = doc.get("page", 1)
            chunk_index = doc.get("chunk_index", 0)
            document_id = doc.get("document_id")
            document_name = doc.get("document_name")
            content_hash = doc.get("content_hash")
            
            texts.append(text)
            meta = {
                "page": page,
                "chunk_index": chunk_index
            }
            if document_id:
                meta["document_id"] = document_id
            if document_name:
                meta["document_name"] = document_name
            if content_hash:
                meta["content_hash"] = content_hash
            metadatas.append(meta)
            
            # Create a deterministic ID
            doc_hash = hashlib.md5(text.encode('utf-8')).hexdigest()[:8]
            id_prefix = f"doc_{document_id}_" if document_id else ""
            ids.append(f"{id_prefix}page_{page}_chunk_{chunk_index}_{doc_hash}")
            
        # Add to the Chroma collection
        self.collection.add(
            ids=ids,
            embeddings=embeddings,
            metadatas=metadatas,
            documents=texts
        )
        
    def get_collection_count(self) -> int:
        """
        Return the total number of chunks stored in the collection.
        """
        return self.collection.count()

    def has_document_by_hash(self, hash_value: str) -> str | None:
        """
        Check if a document with the given content hash already exists in the collection.
        Checks for `content_hash` first, and falls back to `file_hash` for backwards compatibility.
        Returns the existing document_id if found, otherwise None.
        """
        if not hash_value:
            return None
            
        res_content = self.collection.get(
            where={"content_hash": hash_value},
            limit=1
        )
        if len(res_content.get("ids", [])) > 0:
            return res_content["metadatas"][0].get("document_id")
            
        res_file = self.collection.get(
            where={"file_hash": hash_value},
            limit=1
        )
        if len(res_file.get("ids", [])) > 0:
            return res_file["metadatas"][0].get("document_id")
            
        return None
