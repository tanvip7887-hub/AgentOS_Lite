import sys
import os

# Add the backend directory to the sys path
sys.path.append(os.path.abspath('d:/AgentOS_Lite/backend'))

from app.rag.rag_service import RAGService
import json

rag = RAGService()

tests = [
    {"name": "Test A", "question": "What is the Byzantine Generals Problem?"},
    {"name": "Test B", "question": "How do historical communication problems relate to modern digital currency?"},
    {"name": "Test C", "question": "How does photosynthesis work?"}
]

for test in tests:
    print(f"--- {test['name']} ---")
    print(f"Question: {test['question']}")
    res = rag.query(test['question'])
    print(json.dumps({
        "answer": res["answer"][:100] + "...", 
        "sources_count": len(res.get("sources", [])), 
        "confidence": res.get("confidence"), 
        "level": res.get("level"),
        "has_mode": "mode" in res
    }, indent=2))
    print()
