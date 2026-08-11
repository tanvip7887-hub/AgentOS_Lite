import httpx
from app.core.config import settings

class OllamaService:
    def __init__(self, base_url: str = None):
        self.base_url = base_url or settings.OLLAMA_BASE_URL

    async def check_health(self) -> dict:
        """Ping Ollama API endpoint at base_url/api/tags"""
        async with httpx.AsyncClient(timeout=3.0) as client:
            try:
                response = await client.get(f"{self.base_url}/api/tags")
                if response.status_code == 200:
                    return {"status": "connected", "data": response.json()}
                return {"status": "unhealthy", "code": response.status_code}
            except Exception as e:
                return {"status": "disconnected", "error": str(e)}

    async def generate_response(self, prompt: str, model: str = None) -> str:
        model_name = model or settings.OLLAMA_MODEL
        async with httpx.AsyncClient(timeout=60.0) as client:
            payload = {
                "model": model_name,
                "prompt": prompt,
                "stream": False
            }
            response = await client.post(f"{self.base_url}/api/generate", json=payload)
            if response.status_code == 200:
                return response.json().get("response", "")
            raise Exception(f"Ollama API Error: {response.status_code} - {response.text}")

ollama_service = OllamaService()
