# QUICK_START_GUIDE.md - Get Running in 5 Minutes

## 🚀 Fastest Way to Start

### macOS / Linux Users
```bash
cd /path/to/Cmmcc
chmod +x start.sh
./start.sh
```

### Windows Users
```cmd
cd C:\path\to\Cmmcc
start.bat
```

Then open browser: **http://localhost:5173**

✅ Done! Skip to "Using the App" below.

---

## 📋 Manual Setup (if auto-start doesn't work)

### Step 1: Backend Server (Terminal 1)

```bash
# Navigate to backend
cd backend

# Create virtual environment
python3 -m venv venv

# Activate it
source venv/bin/activate          # macOS/Linux
# venv\Scripts\activate           # Windows (use this)

# Install dependencies
pip install -r requirements.txt

# Start the server
uvicorn main:app --reload --port 8000
```

**Expected output:**
```
Uvicorn running on http://127.0.0.1:8000
Press CTRL+C to quit
```

✅ Backend is running at **http://localhost:8000**

---

### Step 2: Frontend Server (Terminal 2)

```bash
# Navigate to frontend (from project root)
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Expected output:**
```
Local:   http://localhost:5173/
```

✅ Frontend is running at **http://localhost:5173**

---

## 🌐 Access the Application

1. **Open Browser:** http://localhost:5173
2. **You should see:** Hospital Patient Assessment login page

---

## 👨‍⚕️ Using the Application

### Step 1: Login
- Enter Doctor ID: `DOC001`
- Click Login
- ✅ You're in! See patient list and sample data

### Step 2: View Patients
- **John Doe** (65 years old) - Has assessments
- **Emily Williams** (72 years old) - Has assessments

Click any patient to see assessment history.

### Step 3: View Assessment
- Click patient → View assessment timeline
- Click any assessment date → See detailed results with human-readable summary
- ✅ Notice: Raw values (0/1) are NOT shown
- ✅ Instead: Clinical descriptions like "Vision: Intact", "Mobility: Wheelchair dependent"

### Step 4: Create New Assessment
1. Click "View Assessments" for any patient
2. Click "+ New Assessment"
3. Fill in the form:
   - **Sensory**: Choose Intact/Impaired for Vision, Tactile, Audition
   - **Cognition**: Choose oriented/impaired for orientation questions + Attention + Memory
   - **Motor**: Choose mobility type + limb functionality
   - **Language**: Enter numbers for comprehension (0-10), verbal (0-2), non-verbal (0-12)
4. Watch totals update LIVE as you fill it
5. Click "Create Assessment"
6. ✅ Assessment saved! View the human-readable summary

### Step 5: Try Different Values
Create another assessment with different values to see how:
- Scores change in real-time
- Final badge changes (Green/Yellow/Red)
- Severity changes in summary

---

## 🎯 Demo Scenarios

### Scenario 1: Fully Intact Patient
```
Fill form with all "Intact" / all 1s
Final Score → 50/50
Badge → Green "Normal"
```

### Scenario 2: Severely Impaired Patient
```
All "Impaired" / all 0s
Comprehension = 0
Final Score → 0/50
Badge → Red "Severe Impairment"
```

### Scenario 3: Moderate Impairment
```
Mix of intact and impaired
Comprehension = 4-6
Final Score → 20-40
Badge → Yellow "Moderate Impairment"
```

---

## 📊 Assessment Scoring Reference

| Category | Max Points | Calculation |
|----------|-----------|------------|
| Sensory | 3 | Sum of Vision + Tactile + Audition |
| Cognition | 4 | Orientation (capped 1) + Attention + Memory (capped 1) |
| Motor | 8 | Mobility (0-2) + 3 limbs (0-3) |
| Language | 35 | Smart calculation based on comprehension |
| **FINAL** | **50** | Sum of all four categories |

### Badge Assignment
- 🟢 **Green**: 40-50 points = "Normal"
- 🟡 **Yellow**: 25-40 points = "Moderate Impairment"
- 🔴 **Red**: <25 points = "Severe Impairment"

---

## 🔍 What You Should See

### Login Page
```
[Hospital Patient Assessment]
[Doctor Login]
Doctor ID: [DOC001]
[Login Button]
"Demo credentials: DOC001 or DOC002"
```

### Dashboard
```
Dr. Sarah Johnson | Logout

PATIENTS
┌─────────────────────────┐
│ John Doe               │ ← Click to see assessments
│ Age: 65               │
│ View Assessments Button│
└─────────────────────────┘

┌─────────────────────────┐
│ Emily Williams        │
│ Age: 72               │
│ View Assessments Button│
└─────────────────────────┘
```

### Assessment View
```
← Back

John Doe
Jan 15, 2024 - 9:00 AM

🟢 FINAL SCORE
   25
   / 50
   Moderate Impairment
   Assessed by: Dr. Sarah Johnson

📋 SENSORY ASSESSMENT (Total: 2/3)
   Vision: Intact ✓
   Tactile: Impaired ✗
   Audition: Intact ✓

📋 COGNITION ASSESSMENT (Total: 2/4)
   Orientation: Impaired (missing: time)
   Attention: Intact ✓
   Memory: Impaired (long-term)

📋 MOTOR ACCESS (Total: 3/8)
   Mobility: Wheelchair dependent
   Motor Control: Functional (Upper, Fine motor)

📋 LANGUAGE (Total: 18/35)
   Comprehension: Moderate impairment
   Verbal: Limited verbal
   Non-verbal: Limited (gestures, expressions)
```

---

## 🆘 Troubleshooting

### "Cannot connect to backend"
```
✅ Make sure backend is running on port 8000
✅ Check: http://localhost:8000/docs
✅ If not working, try: uvicorn main:app --reload --port 8001
```

### "Port 8000 already in use"
```bash
# Find what's using it
lsof -i :8000

# Use different port
uvicorn main:app --reload --port 8001
# Then update frontend vite.config.js proxy
```

### "Port 5173 already in use"
```bash
npm run dev -- --port 3000
# Frontend will auto-use next available port
```

### "npm not found"
```
Download from nodejs.org
Install Node.js (includes npm)
Check: node --version
```

### "python3 not found"
```
Download from python.org
Install Python 3.8+
Check: python3 --version
```

### "Database error"
```bash
# Delete database and restart
rm hospital_assessment.db   # macOS/Linux
del hospital_assessment.db  # Windows
# Backend will auto-recreate on startup
```

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| README.md | Main documentation |
| QUICK_START_GUIDE.md | This file - Get started fast |
| FEATURES.md | Complete feature list |
| API_REFERENCE.md | API documentation |
| PROJECT_STRUCTURE.md | Architecture & code organization |
| DEPLOYMENT_GUIDE.md | Production deployment |

---

## 🎓 Key Concepts

### Raw Values vs Interpretation
**Raw values** (what the form saves):
- 0 or 1 (for most fields)
- 0-10, 0-2, 0-12 (for language)

**Interpretation** (what other doctors see):
- "Intact" / "Impaired"
- "Wheelchair dependent"
- "Moderate impairment in verbal communication"
- **Raw values hidden from other doctors** ✅

### Live Calculation
- Form updates totals in real-time
- No need to submit and reload
- Badge updates as you type
- All calculations done in frontend

### Auto-Init Sample Data
App automatically creates on first run:
- 2 doctors
- 2 patients
- 2 sample assessments

---

## 🚨 Important Notes

### For Demo Purposes
- No password required (just doctor_id)
- All data stored in SQLite (not production)
- Data lost if you delete database file
- No encryption or HIPAA compliance

### For Production
- Add proper authentication (JWT/OAuth)
- Use PostgreSQL instead of SQLite
- Implement encryption
- Add HIPAA compliance
- Set up backups
- Add audit logging

---

## ✅ Quick Checklist

- [ ] Backend running on http://localhost:8000
- [ ] Frontend running on http://localhost:5173
- [ ] Can login with DOC001
- [ ] Can see patient list
- [ ] Can view assessments
- [ ] Can see human-readable summary
- [ ] Can create new assessment
- [ ] Live calculation working
- [ ] Badge colors correct
- [ ] Raw values NOT visible in summary

---

## 🎉 You're Ready!

**Everything is working!** 🎊

### Next Steps
1. Create a new patient
2. Create an assessment for them
3. See the human-readable summary
4. Edit the assessment
5. Compare different severity levels

---

## 📞 Need Help?

1. Check main **README.md**
2. Check **API_REFERENCE.md** for endpoints
3. Check **FEATURES.md** for complete feature list
4. Check **PROJECT_STRUCTURE.md** for architecture
5. Check browser console (F12) for frontend errors
6. Check backend terminal for server errors

---

**Happy assessing! 🏥**

**Questions?** Check the documentation files in the root directory.
