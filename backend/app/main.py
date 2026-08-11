import time
import psutil
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from prometheus_client import Counter, Histogram, Gauge, generate_latest, CONTENT_TYPE_LATEST
from starlette.responses import Response

from app.core.config import settings
from app.services.ollama_service import ollama_service
from app.services.chroma_service import chroma_service
from app.api.routes.rag import router as rag_router
from app.db.session import engine, Base

# Create database tables if not created
try:
    Base.metadata.create_all(bind=engine)
except Exception:
    pass

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="AgentOS Lite: Operating-System-Inspired Multi-Agent Runtime API Gateway"
)

# Enable CORS for Frontend UI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(rag_router)

# Prometheus Metrics Definition
REQUEST_COUNT = Counter("agentos_http_requests_total", "Total HTTP requests", ["method", "endpoint", "status"])
REQUEST_LATENCY = Histogram("agentos_http_request_duration_seconds", "HTTP request latency", ["endpoint"])
CPU_USAGE_GAUGE = Gauge("agentos_cpu_usage_percent", "Current CPU Usage Percent")
MEMORY_USAGE_GAUGE = Gauge("agentos_memory_usage_percent", "Current Memory Usage Percent")

@app.middleware("http")
async def monitor_requests(request, call_next):
    start_time = time.time()
    response = await call_next(request)
    duration = time.time() - start_time
    
    REQUEST_COUNT.labels(method=request.method, endpoint=request.url.path, status=response.status_code).inc()
    REQUEST_LATENCY.labels(endpoint=request.url.path).observe(duration)
    return response

@app.get("/")
def read_root():
    return {
        "name": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "status": "running",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    ollama_health = await ollama_service.check_health()
    chroma_health = chroma_service.heartbeat()
    
    # Update CPU and Memory metrics
    CPU_USAGE_GAUGE.set(psutil.cpu_percent())
    MEMORY_USAGE_GAUGE.set(psutil.virtual_memory().percent)

    return {
        "status": "healthy",
        "services": {
            "backend": "online",
            "ollama": ollama_health,
            "chromadb": "online" if chroma_health else "offline (local fallback ready)",
            "postgres": "configured"
        },
        "system_metrics": {
            "cpu_usage_percent": psutil.cpu_percent(),
            "memory_usage_percent": psutil.virtual_memory().percent
        }
    }

@app.get("/metrics")
def metrics():
    CPU_USAGE_GAUGE.set(psutil.cpu_percent())
    MEMORY_USAGE_GAUGE.set(psutil.virtual_memory().percent)
    return Response(content=generate_latest(), media_type=CONTENT_TYPE_LATEST)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
