# DEPLOYMENT_GUIDE.md - Hospital Patient Assessment System

## Quick Start Steps

### Option 1: Automated (Linux/Mac)

```bash
cd /path/to/Cmmcc
chmod +x start.sh
./start.sh
```

### Option 2: Automated (Windows)

```cmd
cd C:\path\to\Cmmcc
start.bat
```

### Option 3: Manual Setup

#### Terminal 1 - Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # macOS/Linux
# venv\Scripts\activate  # Windows

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

#### Terminal 2 - Frontend
```bash
cd frontend
npm install
npm run dev
```

## Verification

✅ Backend running: http://localhost:8000/docs  
✅ Frontend running: http://localhost:5173  
✅ Both servers started successfully  

## Demo Login

Use any of these doctor IDs:
- `DOC001` - Dr. Sarah Johnson
- `DOC002` - Dr. Michael Chen

## First Use

1. App auto-initializes with sample data
2. You'll see 2 patients already created
3. Each patient has example assessments
4. Create new patients and assessments to test

## Key URLs

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:5173 | Patient assessment application |
| API | http://localhost:8000/api | Backend API endpoints |
| API Docs | http://localhost:8000/docs | Interactive API documentation (Swagger UI) |
| API Redoc | http://localhost:8000/redoc | Alternative API documentation |

## Troubleshooting

### Port 8000 Already in Use
```bash
# Find process using port 8000
lsof -i :8000

# Kill it or use different port
uvicorn main:app --reload --port 8001
```

### Port 5173 Already in Use
```bash
# Frontend will auto-try next available port
# Check terminal for actual port used
npm run dev -- --port 3000
```

### Python Not Found
```bash
# Install Python 3.8+ from python.org
python3 --version
```

### Node Not Found
```bash
# Install Node.js from nodejs.org
node --version
```

### Dependencies Won't Install
```bash
# Clear pip cache
pip install --no-cache-dir -r requirements.txt

# Or upgrade pip first
pip install --upgrade pip
pip install -r requirements.txt
```

### Database Error
```bash
# Delete database and restart backend
rm hospital_assessment.db  # macOS/Linux
# del hospital_assessment.db  # Windows
# Backend will recreate on startup
```

## Production Deployment (Notes)

For production, you would typically:

1. **Backend:**
   - Use production ASGI server (Gunicorn + Uvicorn)
   - Configure environment variables
   - Use PostgreSQL instead of SQLite
   - Enable HTTPS/SSL
   - Set up proper logging
   - Add authentication tokens (JWT)
   - Implement rate limiting

2. **Frontend:**
   - Build: `npm run build`
   - Serve static files with Nginx/Apache
   - Enable gzip compression
   - Configure CORS properly
   - Add error tracking (Sentry)

3. **Database:**
   - Implement backups
   - Set up replication
   - Configure access controls
   - Add encryption at rest

4. **Security:**
   - Add input validation
   - Implement HIPAA compliance
   - Add audit logging
   - Set up firewall rules
   - Use secrets management

5. **Monitoring:**
   - Set up health checks
   - Monitor API performance
   - Track error rates
   - Log all transactions

---

For questions, check the main README.md file.
