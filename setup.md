# AgentOS Lite - Project Setup Guide

Welcome! This guide will walk you through setting up the AgentOS Lite project on your local machine.

## 🛠️ Prerequisites
Before starting, ensure you have the following installed:
1. **Node.js (v20+) & npm** (For the frontend landing page)
2. **Python 3.11+** (For the AI backend)
3. **Docker Desktop** (For running PostgreSQL and ChromaDB)
4. **Git**
5. **AI Choice:** You can either use a free Cloud API (Google Gemini) or run models locally (Ollama).

---

## 🚀 1. Start the Frontend (Landing Page)
The frontend landing page is a polished Next.js 15 application.

1. Open a terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to [http://localhost:3000](http://localhost:3000) to view the landing page!

---

## 🗄️ 2. Start the Databases (Docker)
We use Docker to run our databases (PostgreSQL and ChromaDB) locally.

1. **Ensure Docker Desktop is open and running.**
2. Open a new terminal in the root directory of the project (`a:\AI`).
3. Run the following command to start the databases in the background:
   ```bash
   docker-compose up -d
   ```

---

## 🧠 3. Backend Setup
The backend handles the LangChain agents and FastAPI routes.

1. Open a **new** terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment:
   ```bash
   # Windows
   python -m venv venv
   .\venv\Scripts\activate
   
   # Mac/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```
3. Install the required Python packages:
   ```bash
   pip install fastapi uvicorn python-multipart pydantic python-dotenv langchain langgraph langchain-google-genai chromadb psycopg2-binary sqlalchemy alembic httpx
   ```
4. Configure Environment Variables:
   Create a `.env` file inside the `backend` folder and add your configuration:
   ```env
   # backend/.env
   
   # --- Database Config ---
   POSTGRES_USER="admin"
   POSTGRES_PASSWORD="password"
   POSTGRES_DB="agentos_db"
   POSTGRES_HOST="localhost"
   POSTGRES_PORT="5432"
   CHROMA_HOST="localhost"
   CHROMA_PORT="8000"

   # --- AI Model Config (Choose One) ---
   # OPTION A: Google Gemini (Cloud - Easiest Setup)
   GOOGLE_API_KEY="your_google_gemini_api_key_here"

   # OPTION B: Local Ollama (Offline & Private)
   OLLAMA_BASE_URL="http://localhost:11434"
   OLLAMA_MODEL="llama3"
   ```
5. Start the FastAPI development server:
   (Recommended: Use the start script to avoid port conflicts with ChromaDB)
   ```bash
   start.bat
   ```
   Or manually:
   ```bash
   uvicorn app.main:app --port 8080 --reload
   ```
   *The API will be accessible at `http://localhost:8080`*

---

## 🤖 4. Local AI Setup: Ollama (Optional)
The backend is already wired to support **Ollama** (`backend/app/services/ollama_service.py`) for 100% private, local AI inference.

If you choose to use Ollama instead of Google Gemini:
1. Download and install [Ollama](https://ollama.com/).
2. Open a terminal and download your preferred model. For example:
   ```bash
   ollama run llama3
   ```
3. Keep Ollama running in the background. It serves an API by default on port `11434`.
4. Ensure your `.env` file has the `OLLAMA_BASE_URL` and `OLLAMA_MODEL` variables set (as shown in Step 3).

---

## ✅ Current Status
- **Landing Page (`/frontend`)**: Fully built and designed.
- **Backend API (`/backend`)**: Core RAG pipeline implemented (PDF/DOCX/PPTX ingestion, SHA-256 content deduplication, multi-tiered retrieval with Ollama fallback). API endpoints (`/api/v1/rag/ingest` and `/api/v1/rag/query`) are fully operational.
- **Databases**: Configured via `docker-compose.yml`.
