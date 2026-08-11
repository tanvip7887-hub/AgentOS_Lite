from app.services.chroma_service import chroma_service
from app.rag.embeddings import EmbeddingService

class RetrievalResult(list):
    """
    A list subclass that holds the retrieved chunks while also
    providing confidence and level attributes to maintain backwards compatibility.
    """
    def __init__(self, chunks, confidence, level):
        super().__init__(chunks)
        self.confidence = confidence
        self.level = level

class Retriever:
    def __init__(self, embedding_service: EmbeddingService = None):
        # Uses the existing global chroma_service and collection
        self.collection = chroma_service.get_or_create_collection("agentos_rag")
        self.embedding_service = embedding_service or EmbeddingService()

    def search(self, query: str, top_k: int = 3) -> RetrievalResult:
        """
        Embed the query and retrieve the top_k most similar chunks from ChromaDB.
        Includes deterministic confidence scoring based on retrieval distances.
        """
        if not query or not query.strip():
            raise ValueError("Query cannot be empty.")
        if top_k <= 0:
            raise ValueError("top_k must be greater than 0.")
            
        # Embed the single question
        query_embedding = self.embedding_service.embed_text(query)
        
        # Perform similarity search in ChromaDB
        results = self.collection.query(
            query_embeddings=[query_embedding],
            n_results=top_k
        )
        
        formatted_results = []
        
        # Check if we got results (Chroma returns lists of lists since it supports batch queries)
        if not results.get('documents') or not results['documents'][0]:
            return RetrievalResult(formatted_results, 0.0, "LOW")
            
        documents = results['documents'][0]
        metadatas = results['metadatas'][0]
        distances = results['distances'][0]
        
        # Format the output as requested
        for doc, meta, dist in zip(documents, metadatas, distances):
            result = {
                "text": doc,
                "page": meta.get("page"),
                "chunk_index": meta.get("chunk_index"),
                "distance": float(dist)
            }
            if meta.get("document_id"):
                result["document_id"] = meta.get("document_id")
            if meta.get("document_name"):
                result["document_name"] = meta.get("document_name")
            formatted_results.append(result)
            
        # Calculate confidence score based on the retrieved distances
        if formatted_results:
            best_dist = formatted_results[0]["distance"]
            avg_dist = sum(x["distance"] for x in formatted_results) / len(formatted_results)
            
            # Use best distance as strongest signal (80%), average as 20%
            metric_dist = 0.8 * best_dist + 0.2 * avg_dist
            
            # Quadratic mapping from distance to score
            # A distance of ~0.4-0.5 yields ~90-95, avoiding automatic 100%
            # A distance > 1.1 yields < 50 (MEDIUM to LOW boundary)
            raw_score = 100.0 - (metric_dist ** 2) * 35.0
            
            # Prevent 100% unless it's an exact match (metric_dist ~ 0)
            if raw_score >= 100.0 and metric_dist > 0.05:
                raw_score = 99.9
                
            confidence = max(0.0, min(100.0, raw_score))
        else:
            confidence = 0.0
            
        # Determine retrieval level
        if confidence >= 80:
            level = "HIGH"
        elif confidence >= 50:
            level = "MEDIUM"
        else:
            level = "LOW"
            
        return RetrievalResult(formatted_results, round(confidence, 2), level)
