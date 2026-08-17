import re
from collections import defaultdict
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

    def _is_overview_question(self, query: str) -> bool:
        keywords = [
            r"\boverview\b", r"\bsummary\b", r"\bsummarize\b",
            r"\bexplain .*project\b", r"\bdescribe .*project\b",
            r"\bwhat is .*project about\b", r"\babout this project\b",
            r"\btell me about .*project\b", r"\bmain features of .*project\b"
        ]
        query_lower = query.lower()
        return any(re.search(kw, query_lower) for kw in keywords)

    def search(self, query: str, top_k: int = 3, document_id: str = None) -> RetrievalResult:
        """
        Embed the query and retrieve candidate chunks, then group by document to determine
        document-level relevance and select the best chunks.
        """
        if not query or not query.strip():
            raise ValueError("Query cannot be empty.")
        if top_k <= 0:
            raise ValueError("top_k must be greater than 0.")
            
        is_overview = self._is_overview_question(query)
        candidate_k = max(15, top_k * 5)
            
        # Embed the single question
        query_embedding = self.embedding_service.embed_text(query)
        
        # Prepare query parameters
        query_params = {
            "query_embeddings": [query_embedding],
            "n_results": candidate_k
        }
        
        # Apply document_id filter if provided
        if document_id:
            query_params["where"] = {"document_id": document_id}
        
        # Perform similarity search in ChromaDB
        results = self.collection.query(**query_params)
        
        if not results.get('documents') or not results['documents'][0]:
            return RetrievalResult([], 0.0, "LOW")
            
        documents = results['documents'][0]
        metadatas = results['metadatas'][0]
        distances = results['distances'][0]
        
        # Group chunks by document
        doc_clusters = defaultdict(list)
        
        for doc, meta, dist in zip(documents, metadatas, distances):
            result = {
                "text": doc,
                "page": meta.get("page"),
                "chunk_index": meta.get("chunk_index"),
                "distance": float(dist)
            }
            doc_id = meta.get("document_id")
            doc_name = meta.get("document_name")
            if doc_id:
                result["document_id"] = doc_id
            if doc_name:
                result["document_name"] = doc_name
                
            cluster_key = doc_id if doc_id else (doc_name if doc_name else "unknown")
            doc_clusters[cluster_key].append(result)
            
        if not doc_clusters:
            return RetrievalResult([], 0.0, "LOW")

        # Evaluate document clusters to find the best one
        best_cluster_key = None
        best_doc_score = float('inf') # lower is better
        
        for cluster_key, chunks in doc_clusters.items():
            if cluster_key == "unknown":
                # Treat unknowns individually
                continue
                
            chunks_sorted = sorted(chunks, key=lambda x: x["distance"])
            best_dist = chunks_sorted[0]["distance"]
            avg_dist = sum(x["distance"] for x in chunks_sorted[:top_k]) / min(len(chunks_sorted), top_k)
            num_chunks = len(chunks)
            
            # Base metric: 80% best distance, 20% average distance of top chunks
            base_metric = 0.8 * best_dist + 0.2 * avg_dist
            
            # Density bonus: multiple reasonably close chunks indicate document-level relevance
            max_bonus = 0.35 if is_overview else 0.15
            density_bonus = min(max_bonus, (num_chunks - 1) * 0.05)
            
            # Do NOT apply density bonus if chunks are too distant (unrelated)
            if avg_dist > 1.4:
                density_bonus = 0.0
                
            doc_score = base_metric - density_bonus
            
            if doc_score < best_doc_score:
                best_doc_score = doc_score
                best_cluster_key = cluster_key
                
        # Return LOW if no valid cluster found
        if not best_cluster_key:
            return RetrievalResult([], 0.0, "LOW")

        best_chunks = doc_clusters[best_cluster_key]
        
        # Chunk Selection for the chosen document
        if is_overview and document_id:
            # We use all chunks belonging to the selected document
            good_chunks = sorted(best_chunks, key=lambda x: x.get("chunk_index", 0))
            
            if len(good_chunks) > top_k:
                step = len(good_chunks) / top_k
                final_chunks = [good_chunks[int(i * step)] for i in range(top_k)]
            else:
                final_chunks = good_chunks
                
            if not final_chunks:
                return RetrievalResult([], 0.0, "LOW")
                
            # For document-specific overviews, finding the chunks means the context quality is HIGH.
            # However, we do not expose '100.0' as model accuracy. We calculate an internal score.
            avg_dist = sum(c["distance"] for c in final_chunks) / len(final_chunks)
            raw_score = 100.0 - (avg_dist ** 2) * 35.0
            confidence = max(0.0, min(100.0, raw_score))
            level = "HIGH"
            
            return RetrievalResult(final_chunks, round(confidence, 2), level)
            
        elif is_overview:
            # Filter out poorly relevant chunks to avoid noise for global overviews
            good_chunks = [c for c in best_chunks if c["distance"] < 1.45]
            if not good_chunks:
                return RetrievalResult([], 0.0, "LOW")
            
            # Sort by chunk_index to get a broad overview and select evenly spaced chunks for diversity
            good_chunks = sorted(good_chunks, key=lambda x: x.get("chunk_index", 0))
            
            if len(good_chunks) > top_k:
                step = len(good_chunks) / top_k
                final_chunks = [good_chunks[int(i * step)] for i in range(top_k)]
            else:
                final_chunks = good_chunks
        else:
            # For specific queries, just take the top-k most semantically relevant chunks
            final_chunks = sorted(best_chunks, key=lambda x: x["distance"])[:top_k]

        # Final Confidence Calculation based on the bounded best document score
        metric_dist = best_doc_score
        
        # Quadratic mapping: 
        # A distance of ~0.4-0.5 yields ~90-95
        # A distance > 1.1 yields < 50 (MEDIUM to LOW boundary)
        raw_score = 100.0 - (metric_dist ** 2) * 35.0
        
        if raw_score >= 100.0 and metric_dist > 0.05:
            raw_score = 99.9
            
        confidence = max(0.0, min(100.0, raw_score))
        
        # Determine retrieval level
        if confidence >= 80:
            level = "HIGH"
        elif confidence >= 50:
            level = "MEDIUM"
        else:
            level = "LOW"
            
        # Add strict relevance guard
        if confidence < 50:
            return RetrievalResult([], round(confidence, 2), "LOW")
            
        return RetrievalResult(final_chunks, round(confidence, 2), level)
