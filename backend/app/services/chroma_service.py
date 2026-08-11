import chromadb
from chromadb.config import Settings as ChromaSettings
from app.core.config import settings

class ChromaService:
    def __init__(self):
        try:
            self.client = chromadb.HttpClient(
                host=settings.CHROMA_HOST,
                port=int(settings.CHROMA_PORT),
                settings=ChromaSettings(
                    allow_reset=True,
                    anonymized_telemetry=False
                )
            )
            self.client.heartbeat()
            print(f"ChromaDB: Connected to Docker at {settings.CHROMA_HOST}:{settings.CHROMA_PORT}")
            self.using_fallback = False
        except Exception as e:
            print(e)
            self.client = chromadb.PersistentClient(path="./chroma_db_data")
            print("ChromaDB: Using local PersistentClient fallback")
            self.using_fallback = True

    def get_or_create_collection(self, name: str = "agentos_memory"):
        return self.client.get_or_create_collection(name=name)

    def heartbeat(self) -> bool:
        try:
            return self.client.heartbeat() > 0
        except Exception:
            return False

chroma_service = ChromaService()
