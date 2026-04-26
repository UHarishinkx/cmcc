# INSTALLATION.md - Complete Setup Instructions

## ✅ Pre-Installation Checklist

Before starting, make sure you have:

- [ ] Python 3.8 or higher installed
- [ ] Node.js 16+ and npm installed
- [ ] Git (optional)
- [ ] Text editor or IDE (VS Code recommended)
- [ ] ~500MB free disk space
- [ ] Internet connection (for package downloads)

### Verify Prerequisites

```bash
# Check Python
python3 --version
# Should output: Python 3.8.0 or higher

# Check Node.js
node --version
# Should output: v16.0.0 or higher

# Check npm
npm --version
# Should output: 8.0.0 or higher
```

**Not installed?** Download from:
- Python: https://www.python.org/downloads/
- Node.js: https://nodejs.org/

---

## 🚀 Automatic Installation (Recommended)

### macOS / Linux

```bash
cd /path/to/Cmmcc
chmod +x start.sh
./start.sh
```

The script will:
1. ✅ Check prerequisites
2. ✅ Create Python virtual environment
3. ✅ Install backend dependencies
4. ✅ Install frontend dependencies
5. ✅ Start backend server (port 8000)
6. ✅ Start frontend server (port 5173)

### Windows

```cmd
cd C:\path\to\Cmmcc
start.bat
```

Same as above, but for Windows command prompt.

---

## 📋 Manual Installation (Advanced)

### Step 1: Install Backend

#### 1a. Create Virtual Environment

```bash
cd backend
python3 -m venv venv
```

#### 1b. Activate Virtual Environment

**macOS / Linux:**
```bash
source venv/bin/activate
```

**Windows:**
```cmd
venv\Scripts\activate
```

You should see `(venv)` prefix in your terminal.

#### 1c. Install Python Dependencies

```bash
pip install --upgrade pip
pip install -r requirements.txt
```

Packages installed:
- `fastapi==0.104.1` - Web framework
- `uvicorn==0.24.0` - ASGI server
- `sqlalchemy==2.0.23` - ORM
- `pydantic==2.5.0` - Data validation
- `python-multipart==0.0.6` - Form handling

**Installation time:** ~2-3 minutes

#### 1d. Verify Backend Installation

```bash
python -c "import fastapi; print(f'FastAPI {fastapi.__version__} installed')"
```

Expected output: `FastAPI 0.104.1 installed`

---

### Step 2: Install Frontend

#### 2a. Navigate to Frontend

```bash
cd frontend
```

(Make sure you're in `frontend` directory, not `backend`)

#### 2b. Install npm Dependencies

```bash
npm install
```

Packages installed:
- `react@18.2.0` - UI library
- `react-dom@18.2.0` - DOM rendering
- `axios@1.6.2` - HTTP client
- `@vitejs/plugin-react@4.2.1` - Vite plugin
- `vite@5.0.8` - Build tool

**Installation time:** ~3-5 minutes

#### 2c. Verify Frontend Installation

```bash
npm list react react-dom axios
```

Expected output:
```
├── react@18.2.0
├── react-dom@18.2.0
└── axios@1.6.2
```

---

## ▶️ Running the Application

### Option 1: Automatic (Recommended)

**From project root:**

```bash
# macOS/Linux
./start.sh

# Windows
start.bat
```

This opens two command windows:
1. Backend window (port 8000)
2. Frontend window (port 5173)

**Expected output:**

Backend window:
```
Uvicorn running on http://127.0.0.1:8000
Application startup complete
```

Frontend window:
```
Local:   http://localhost:5173/
```

---

### Option 2: Manual - Terminal 1 (Backend)

```bash
cd backend
source venv/bin/activate    # macOS/Linux
# venv\Scripts\activate     # Windows

uvicorn main:app --reload --port 8000
```

Expected output:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete
```

---

### Option 3: Manual - Terminal 2 (Frontend)

```bash
cd frontend
npm run dev
```

Expected output:
```
  VITE v5.0.8  ready in 256 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

---

## 🌐 First Access

### 1. Open Browser
```
http://localhost:5173
```

### 2. You Should See
- **Hospital Patient Assessment** title
- **Doctor Login** form
- Doctor ID input field
- "Demo credentials: DOC001 or DOC002" hint

### 3. Login
- Enter: `DOC001`
- Click: Login button

### 4. Dashboard
- Patient list appears
- Sample patients visible (John Doe, Emily Williams)
- Patient cards show name, age, "View Assessments" button

✅ **Installation successful!**

---

## 🔍 Verification Checklist

### Backend Verification

```bash
# Check API is running
curl http://localhost:8000/

# Expected response:
# {"message":"Hospital Patient Assessment System API"}

# Check API documentation
curl http://localhost:8000/docs
# Should return HTML for Swagger UI
```

**Or open in browser:**
- API Docs: http://localhost:8000/docs
- Alternative Docs: http://localhost:8000/redoc

### Frontend Verification

```bash
# Check frontend is running
curl http://localhost:5173/

# Should return index.html content
```

**Or open in browser:**
- App: http://localhost:5173

### Database Verification

Backend automatically creates database on first run:

```bash
cd backend
ls -la hospital_assessment.db    # macOS/Linux
# dir hospital_assessment.db    # Windows
```

Should see: `hospital_assessment.db` file (~5 KB)

### Sample Data Verification

App auto-initializes with sample data on first run.

**Check via API:**
```bash
curl http://localhost:8000/api/patients
```

Should return:
```json
[
  {"id": 1, "name": "John Doe", "age": 65, ...},
  {"id": 2, "name": "Emily Williams", "age": 72, ...}
]
```

---

## 🆘 Troubleshooting Installation

### "Command not found: python3"

**Solution:** Python not installed or not in PATH

```bash
# Check installation
python3 --version

# If not found:
# 1. Download from https://www.python.org/
# 2. Install with "Add to PATH" option checked
# 3. Restart terminal
# 4. Test again
```

### "ModuleNotFoundError: No module named 'fastapi'"

**Solution:** Dependencies not installed

```bash
cd backend
source venv/bin/activate    # macOS/Linux
pip install -r requirements.txt
```

### "npm: command not found"

**Solution:** Node.js not installed or not in PATH

```bash
node --version

# If not found:
# 1. Download from https://nodejs.org/
# 2. Install LTS version
# 3. Restart terminal
# 4. Test again: npm --version
```

### "Port 8000 already in use"

**Solution A:** Kill existing process
```bash
# macOS/Linux
lsof -i :8000
kill -9 <PID>

# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

**Solution B:** Use different port
```bash
uvicorn main:app --reload --port 8001
```

### "Port 5173 already in use"

**Solution A:** Kill existing process (see above)

**Solution B:** Use different port
```bash
npm run dev -- --port 3000
```

### "pip install fails"

**Solution:** Upgrade pip and retry

```bash
python3 -m pip install --upgrade pip
pip install -r requirements.txt
```

### "npm install fails"

**Solution:** Clear npm cache

```bash
npm cache clean --force
npm install
```

### "Virtual environment won't activate"

**Solution:** Check directory and path

```bash
# Make sure you're in backend directory
cd backend

# Activate correct path
source venv/bin/activate    # macOS/Linux
# venv\Scripts\activate.bat # Windows

# Verify - should see (venv) in prompt
```

### Database file missing/error

**Solution:** Delete and recreate

```bash
cd backend

# Delete database
rm hospital_assessment.db          # macOS/Linux
# del hospital_assessment.db       # Windows

# Restart backend - will recreate automatically
```

---

## 📊 Installation Flowchart

```
Start
  ↓
Check Python 3.8+ ──NO→ Install Python ──→ ┐
  │ YES                                    │
  ↓                                         │
Check Node.js 16+ ──NO→ Install Node.js ──→ ┤
  │ YES                                    │
  ↓                                       ↓
Check npm 8+ ────────────→ OK             │
  │ YES                     ↓             │
  ↓                         ← ← ← ← ← ← ←┘
cd backend
Create virtual env
Activate venv
pip install -r requirements.txt
  ├─ SUCCESS → ✅
  └─ FAIL → Troubleshoot
      ↓
cd frontend
npm install
  ├─ SUCCESS → ✅
  └─ FAIL → Troubleshoot
      ↓
./start.sh (or start.bat on Windows)
  ├─ Backend starts: http://localhost:8000 ✅
  ├─ Frontend starts: http://localhost:5173 ✅
  └─ Open browser to http://localhost:5173
      ↓
    Login with DOC001
      ↓
  Dashboard opens ✅
      ↓
   COMPLETE ✓
```

---

## 🎯 What to Check After Installation

| Item | Check | Expected |
|------|-------|----------|
| Backend API | http://localhost:8000 | JSON response |
| Backend Docs | http://localhost:8000/docs | Swagger UI |
| Frontend | http://localhost:5173 | Login page |
| Sample Data | Click login → see patients | 2 patients visible |
| Assessment | Click patient → see assessments | 1-2 assessments |
| Summary | Click assessment → see details | Human-readable text |

---

## 🔄 Reinstalling

If something goes wrong and you want to start fresh:

```bash
# Remove backend venv
cd backend
rm -rf venv                    # macOS/Linux
# rmdir /s venv               # Windows

# Remove frontend node_modules
cd ../frontend
rm -rf node_modules           # macOS/Linux
# rmdir /s node_modules       # Windows

# Remove database
cd ../backend
rm hospital_assessment.db     # macOS/Linux
# del hospital_assessment.db  # Windows

# Then run installation again from Step 1
```

---

## 📚 Next Steps After Installation

1. **Read README.md** - Understand features
2. **Read QUICK_START_GUIDE.md** - Learn how to use
3. **Create patient** - Test patient creation
4. **Create assessment** - Test assessment form
5. **View summary** - Test interpretation logic
6. **Check API docs** - http://localhost:8000/docs

---

## 🆘 Still Having Issues?

### Check Log Files

**Backend logs:** Terminal running backend server
**Frontend logs:** Terminal running frontend, or browser console (F12)

### Common Issues File

See troubleshooting section above for common solutions.

### Get More Help

1. Check main README.md
2. Check QUICK_START_GUIDE.md
3. Check API_REFERENCE.md
4. Check PROJECT_STRUCTURE.md

---

## ✅ Installation Complete!

When you see:

**Backend:**
```
Application startup complete
```

**Frontend:**
```
Press h to show help
```

**And you can login with DOC001** ✅

## 🎉 You're done! Start using the app!

---

## 📝 Installation Tips

### Tip 1: Keep Terminals Open
Don't close the backend/frontend terminal windows while working.

### Tip 2: Check Terminal for Errors
If something doesn't work, check the terminal window first.

### Tip 3: Browser Cache
If frontend looks wrong, clear cache (Ctrl+Shift+Delete or Cmd+Shift+Delete).

### Tip 4: Port Conflicts
If ports are in use, use different ports (8001, 3000, etc).

### Tip 5: Virtual Environment
Always activate `venv` before running backend.

---

**Installation Guide Complete!** ✅

Happy coding! 🎊
