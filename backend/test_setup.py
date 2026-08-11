import sys
import os
import urllib.request
import json

print("==========================================")
print(" AgentOS Lite Environment Verification")
print("==========================================")

# 1. Test Python Libraries Import
modules = [
    "fastapi", "uvicorn", "pydantic", "pydantic_settings", 
    "dotenv", "requests", "httpx", "langchain", 
    "langgraph", "chromadb", "ollama", "pymupdf", 
    "docx", "pptx", "sqlalchemy", "prometheus_client", 
    "psutil", "numpy", "pandas"
]

print("\n1. Verifying Python Core Dependencies:")
passed = 0
for m in modules:
    try:
        __import__(m)
        print(f"  [OK] {m}")
        passed += 1
    except ImportError as e:
        print(f"  [FAIL] {m}: {e}")

print(f"-> Dependencies verified: {passed}/{len(modules)}")

# 2. Test Ollama Host Endpoint
print("\n2. Verifying Ollama Host Connection (http://localhost:11434):")
try:
    req = urllib.request.Request("http://localhost:11434/api/tags")
    with urllib.request.urlopen(req, timeout=3) as resp:
        if resp.status == 200:
            data = json.loads(resp.read().decode())
            print("  [OK] Successfully connected to Ollama!")
            models = [m.get("name") for m in data.get("models", [])]
            print(f"  Available models in Ollama: {models}")
        else:
            print(f"  [WARNING] Ollama returned status code {resp.status}")
except Exception as e:
    print(f"  [INFO] Ollama host ping at http://localhost:11434 result: {e}")
    print("  (Ollama setup was excluded per instructions; configure/start Ollama on host when ready)")

# 3. Test Local FastAPI App Imports
print("\n3. Verifying AgentOS Lite FastAPI App Structure:")
try:
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from app.core.config import settings
    from app.main import app
    print("  [OK] Successfully loaded FastAPI app and settings!")
    print(f"  Project Name: {settings.PROJECT_NAME}")
    print(f"  Version: {settings.VERSION}")
except Exception as e:
    print(f"  [FAIL] FastAPI app load error: {e}")

print("==========================================")
