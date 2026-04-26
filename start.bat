@echo off
REM Hospital Patient Assessment System - Quick Start (Windows)

echo 🏥 Hospital Patient Assessment System - Starting...
echo.

REM Check if backend exists
if not exist "backend" (
  echo ❌ backend directory not found!
  exit /b 1
)

REM Check if frontend exists
if not exist "frontend" (
  echo ❌ frontend directory not found!
  exit /b 1
)

echo 📦 Starting backend server...
cd backend

REM Check Python
python --version >nul 2>&1
if errorlevel 1 (
  echo ❌ Python is not installed or not in PATH!
  exit /b 1
)

REM Create venv if needed
if not exist "venv" (
  echo Creating virtual environment...
  python -m venv venv
)

REM Activate venv
call venv\Scripts\activate.bat

REM Install requirements
pip install -q -r requirements.txt

REM Start backend
echo.
echo ✅ Starting backend...
start cmd /k "uvicorn main:app --reload --host 0.0.0.0 --port 8000"

timeout /t 2 /nobreak

REM Start frontend
echo.
echo 📱 Starting frontend server...
cd ..\frontend

REM Check Node
node --version >nul 2>&1
if errorlevel 1 (
  echo ❌ Node.js is not installed or not in PATH!
  exit /b 1
)

REM Install dependencies if needed
if not exist "node_modules" (
  echo Installing frontend dependencies...
  call npm install
)

REM Start frontend
echo.
echo ✅ Starting frontend...
start cmd /k "npm run dev"

REM Info
echo.
echo ==========================================
echo ✅ Both servers are starting!
echo ==========================================
echo.
echo 🌐 Access the app at: http://localhost:5173
echo 📚 API docs at: http://localhost:8000/docs
echo.
echo Demo Credentials:
echo   • Doctor ID: DOC001
echo   • Doctor ID: DOC002
echo.
echo Close the command windows to stop the servers
echo.

pause
