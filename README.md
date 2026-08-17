<div align="center">
  <img src="assets/hero-banner.svg" alt="AgentOS Lite Hero Banner" width="100%" />
  
  <br/>
  
  <a href="https://github.com/tanvip7887-hub/AgentOS_Lite">
    <img src="https://readme-typing-svg.demolab.com?font=Inter&weight=600&size=22&duration=3000&pause=1000&color=A78BFA&center=true&vCenter=true&width=600&lines=Intelligent+Workspace+for+Research;Dynamic+Multi-Agent+System;Powered+by+LangChain+%26+Next.js+15" alt="Typing SVG" />
  </a>
</div>

<br />

## 🌟 Overview
**AgentOS Lite** is a powerful multi-agent AI workspace designed to transform dense literature and documents into interactive study sessions. It leverages modern web technologies and state-of-the-art AI routing to orchestrate Research, Quiz, and Review agents seamlessly.

### ✨ Key Features
- **Intelligent Workspace**: Chat with documents, extract citations, and visualize your research journey.
- **Dynamic AI Agents**: Dedicated agents for specialized tasks (Research, Document Parsing, Quizzes).
- **Premium User Interface**: Built with Next.js 15, Tailwind CSS, and Framer Motion for a high-performance, polished SaaS experience.
- **Robust Backend**: Powered by FastAPI, LangChain, and LangGraph for complex AI workflows.
- **Vector Database**: Integrated with ChromaDB for fast, context-aware semantic search.

---

## 🧠 Retrieval-Augmented Generation (RAG) Engine

AgentOS Lite features an advanced, multi-format RAG pipeline designed for robust document intelligence and context-aware retrieval.

### Document Ingestion & Deduplication
- **Supported Formats**: `PDF`, `DOCX`, and `PPTX`.
- **Text Processing**: Documents undergo rigorous text extraction and normalization (e.g., whitespace stripping, lowercase conversion) before processing.
- **Smart Deduplication**: Employs deterministic SHA-256 content-based hashing on the normalized text. This prevents duplicate data ingestion, even across different file formats (e.g., a PDF and DOCX with the exact same text are identified as cross-format duplicates and skipped).
- **Vector Storage**: Processed chunks are embedded and stored in ChromaDB for low-latency semantic search.

### Multi-Tiered Semantic Relevance Logic
The system implements a three-tiered semantic relevance matrix based on ChromaDB vector distance, completely decoupling true context relevance from misleading "model accuracy" metrics:
- **HIGH Relevance**: Direct, strictly context-grounded response using the highly-correlated retrieved document chunks.
- **MEDIUM Relevance**: Synthesized response acknowledging the context but leveraging the LLM's broader knowledge base for better context bridging.
- **LOW Relevance (Fallback)**: If document relevance is poor or an unrelated query is asked, the system autonomously routes the query to a local **Ollama** fallback agent for a general-knowledge response, strictly preventing context hallucinations.

### API Endpoints
The FastAPI backend exposes the following core endpoints for the RAG pipeline:
- `POST /api/rag/upload`: Upload and index documents (`multipart/form-data` with `file`).
- `POST /api/rag/query`: Ask questions against the indexed knowledge base.

**Example Usage (Querying):**
```json
// POST /api/rag/query
{
  "question": "What are the core features of AgentOS Lite?",
  "top_k": 3
}
```

**Example Response:**
```json
{
  "question": "What are the core features of AgentOS Lite?",
  "answer": "AgentOS Lite features an intelligent workspace, dynamic AI agents, a premium Next.js UI, and a robust RAG backend...",
  "sources": [
    {
      "page": 1,
      "chunk_index": 2,
      "distance": 0.35,
      "document_id": "uuid-here",
      "document_name": "overview.pdf"
    }
  ],
  "level": "HIGH"
}
```

---

## 🛠️ Technology Stack
- **Frontend**: Next.js 15, React, Tailwind CSS, Framer Motion
- **Backend**: FastAPI, Python 3.11+, LangChain, LangGraph
- **Databases**: PostgreSQL (Relational), ChromaDB (Vector)
- **AI Models**: Google Gemini / Groq (Cloud APIs) or **Ollama** (Local Models)
- **Infrastructure**: Docker & Docker Compose

---

## 🚀 Getting Started

To run AgentOS Lite on your local machine, follow these steps. For a more detailed step-by-step guide, see [setup.md](setup.md).

### Prerequisites
- Node.js (v20+) & npm
- Python 3.11+
- Docker Desktop
- [Google AI Studio API Key](https://aistudio.google.com/)

### 1. Start the Databases
Ensure Docker Desktop is running, then initialize the database containers from the root directory:
```bash
docker-compose up -d
```

### 2. Run the Frontend (Next.js Application)
Navigate to the frontend directory and start the Next.js development server:
```bash
cd frontend
npm install
npm run dev
```
> The web application will be available at [http://localhost:3000](http://localhost:3000).

### 3. Run the Backend API (FastAPI)
Navigate to the backend directory, set up your Python environment, and start FastAPI:
```bash
cd backend
python -m venv venv

# Activate on Windows:
.\venv\Scripts\activate
# Activate on Mac/Linux:
# source venv/bin/activate

# Install dependencies
pip install fastapi uvicorn python-multipart pydantic python-dotenv langchain langgraph langchain-google-genai chromadb psycopg2-binary sqlalchemy alembic

# Start the server
# (Recommended: Use the start script to avoid port conflicts with ChromaDB)
start.bat

# Or manually:
uvicorn app.main:app --port 8080 --reload
```
> The API will be available at [http://localhost:8080](http://localhost:8080).
swagger - http://localhost:8080/docs
health - http://localhost:8080/health
---

## 🔐 Environment Variables
In the `backend/` directory, create a `.env` file with the following configuration:
```env
# --- Database Config (Matches docker-compose.yml) ---
POSTGRES_USER="admin"
POSTGRES_PASSWORD="password"
POSTGRES_DB="agentos_db"
POSTGRES_HOST="localhost"
POSTGRES_PORT="5432"

# --- ChromaDB Config ---
CHROMA_HOST="localhost"
CHROMA_PORT="8000"

# --- AI Model Config (Choose One) ---
# OPTION A: Google Gemini (Cloud API)
GOOGLE_API_KEY="your_google_gemini_api_key_here"

# OPTION B: Local Ollama (Local, Offline)
OLLAMA_BASE_URL="http://localhost:11434"
OLLAMA_MODEL="llama3"
```

---

## 🤖 Local AI Setup (Ollama)
If you prefer 100% private, local inference instead of using a Cloud API like Gemini, the backend is fully wired for Ollama.
1. Download and install [Ollama](https://ollama.com/).
2. Run `ollama run llama3` in your terminal to download and start the model.
3. Keep it running on port `11434` and configure your `.env` (Option B).

---

## ✅ Current Status
- **Frontend UI (`/frontend`)**: Fully implemented, featuring a highly responsive, production-ready SaaS design.
- **Backend API (`/backend`)**: Core RAG pipeline implemented (Multi-format Ingestion, SHA-256 Deduplication, Multi-Tiered Retrieval with Ollama Fallback). Endpoints are fully operational.
- **Databases (`/docker-compose.yml`)**: PostgreSQL and ChromaDB fully configured and containerized.

---
<div align="center">
  <p>Built for AI Researchers, Students & Power Users.</p>
</div>
