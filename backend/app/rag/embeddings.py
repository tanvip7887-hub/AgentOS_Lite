from sentence_transformers import SentenceTransformer

class EmbeddingService:
    def __init__(self):
        # Load the local model explicitly
        self.model = SentenceTransformer('sentence-transformers/all-MiniLM-L6-v2')

    def embed_text(self, text: str) -> list[float]:
        """
        Embed a single text string into a vector.
        """
        if not text or not text.strip():
            raise ValueError("Input text cannot be empty.")
            
        # encode() returns a numpy array. Use normalize_embeddings=True for normalized vectors.
        embedding = self.model.encode(text, normalize_embeddings=True)
        return embedding.tolist()

    def embed_documents(self, texts: list[str]) -> list[list[float]]:
        """
        Embed a list of text strings into a list of vectors.
        """
        if not texts:
            return []
            
        for text in texts:
            if not text or not text.strip():
                raise ValueError("Input texts list cannot contain empty strings.")
                
        embeddings = self.model.encode(texts, normalize_embeddings=True)
        return [embedding.tolist() for embedding in embeddings]
