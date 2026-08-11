import httpx
from app.core.config import settings

class Generator:
    def __init__(self):
        # Fallback strings in case the settings object is missing these
        self.base_url = getattr(settings, 'OLLAMA_BASE_URL', 'http://localhost:11434')
        self.model = getattr(settings, 'OLLAMA_MODEL', 'qwen2.5:3b')

    def generate(self, question: str, context: list[dict]) -> str:
        """
        Generate an answer to a question using the provided context and the local Ollama model.
        """
        if not question or not question.strip():
            raise ValueError("Question cannot be empty.")

        # Format context strings to include page references
        if not context:
            context_str = "No relevant context was retrieved."
        else:
            context_str = ""
            for item in context:
                text = item.get("text", "")
                page = item.get("page", "Unknown")
                context_str += f"[Page {page}]: {text}\n"

        # Build the final prompt with strict instructions
        prompt = (
            "You are a helpful AI assistant. Answer the user's question based strictly on the provided context.\n"
            "Instructions:\n"
            "1. Do not invent facts or hallucinate.\n"
            "2. If the answer is not present in the context, explicitly say that the information is not available in the provided documents.\n"
            "3. Give a concise answer.\n"
            "4. Use the supplied context as the source, and mention the page number if applicable.\n\n"
            "CONTEXT:\n"
            f"{context_str}\n\n"
            "QUESTION:\n"
            f"{question}\n\n"
            "ANSWER:\n"
        )

        payload = {
            "model": self.model,
            "prompt": prompt,
            "stream": False
        }

        # Make synchronous HTTP request to Ollama
        try:
            with httpx.Client(timeout=120.0) as client:
                response = client.post(f"{self.base_url}/api/generate", json=payload)
                response.raise_for_status()
                return response.json().get("response", "").strip()
        except httpx.RequestError as e:
            raise Exception(f"Connection error to Ollama API: {e}")
        except Exception as e:
            raise Exception(f"Ollama generation failed: {e}")
