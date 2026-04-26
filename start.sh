#!/bin/bash

# Hospital Patient Assessment System - Quick Start

echo "🏥 Hospital Patient Assessment System - Starting..."
echo ""

# Check if backend exists
if [ ! -d "backend" ]; then
  echo "❌ backend directory not found!"
  exit 1
fi

# Check if frontend exists
if [ ! -d "frontend" ]; then
  echo "❌ frontend directory not found!"
  exit 1
fi

# Start backend
echo "📦 Starting backend server..."
cd backend

# Check Python
if ! command -v python3 &> /dev/null; then
  echo "❌ Python 3 is not installed!"
  exit 1
fi

# Install/check dependencies
if [ ! -d "venv" ]; then
  echo "Creating virtual environment..."
  python3 -m venv venv
fi

# Activate venv
source venv/bin/activate

# Install requirements
pip install -q -r requirements.txt

# Start backend in background
uvicorn main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!
echo "✅ Backend running on http://localhost:8000 (PID: $BACKEND_PID)"
echo "   API docs: http://localhost:8000/docs"

# Give backend time to start
sleep 2

# Start frontend
echo ""
echo "📱 Starting frontend server..."
cd ../frontend

# Check Node
if ! command -v node &> /dev/null; then
  echo "❌ Node.js is not installed!"
  kill $BACKEND_PID
  exit 1
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
  echo "Installing frontend dependencies..."
  npm install -q
fi

# Start frontend
npm run dev &
FRONTEND_PID=$!
echo "✅ Frontend running on http://localhost:5173 (PID: $FRONTEND_PID)"

echo ""
echo "=========================================="
echo "✅ Both servers are running!"
echo "=========================================="
echo ""
echo "🌐 Access the app at: http://localhost:5173"
echo "📚 API docs at: http://localhost:8000/docs"
echo ""
echo "Demo Credentials:"
echo "  • Doctor ID: DOC001"
echo "  • Doctor ID: DOC002"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Wait for both processes
wait
