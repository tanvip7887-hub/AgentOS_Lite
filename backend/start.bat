@echo off
:: Navigate to the directory where this script is located
cd /d "%~dp0"

:: Check if the virtual environment exists and activate it
if exist venv\Scripts\activate (
    echo Activating virtual environment...
    call venv\Scripts\activate
) else (
    echo Warning: Virtual environment 'venv' not found. Using global python.
)

echo Starting AgentOS Lite FastAPI Backend on Port 8080...
uvicorn app.main:app --reload --port 8080
pause
