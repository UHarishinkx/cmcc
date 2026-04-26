# Hospital Patient Assessment System

A full-stack web application for doctors to assess patients using a structured scoring model (Sensory, Cognition, Motor Access, Language) with human-readable interpretation of results.

## 🎯 Features

✅ **Doctor Authentication** - Simple login system for doctors  
✅ **Patient Management** - Create and view patients  
✅ **Assessment Form** - Structured form with 4 assessment categories  
✅ **Live Calculation** - Real-time score totals while filling form  
✅ **Human-Readable Interpretation** - Automatic conversion of raw values to clinical summaries  
✅ **Color-Coded Dashboard** - Green (Normal), Yellow (Moderate), Red (Severe)  
✅ **Assessment History** - View previous assessments and timelines  
✅ **Edit Assessments** - Create new versions or update existing assessments  
✅ **Sample Data** - Pre-loaded with 2 doctors, 2 patients, and 2 assessments  

## 📊 Assessment Categories

### 1. **Sensory** (Total: 3)
- Vision (Intact/Impaired)
- Tactile (Intact/Impaired)
- Audition (Intact/Impaired)

### 2. **Cognition** (Total: 4)
- Orientation: Place, Person, Time
- Attention (Intact/Impaired)
- Memory: Short-term, Long-term

### 3. **Motor Access** (Total: 8)
- Mobility: Ambulant/Wheelchair/Bed (2/1/0 points)
- Upper Limb (Functional/Limited)
- Lower Limb (Functional/Limited)
- Fine Motor (Functional/Limited)

### 4. **Language** (Total: 35)
- Comprehension (0-10)
- Verbal (0-2)
- Non-verbal (0-12)

**Final Score: 50 points**
- 40+ = Normal
- 25-40 = Moderate Impairment
- <25 = Severe Impairment

## 🏗️ Tech Stack

- **Backend**: FastAPI (Python)
- **Frontend**: React + Vite
- **Database**: SQLite
- **API**: RESTful with JSON
- **Styling**: Custom CSS (clean, minimal UI)

## 📁 Project Structure

```
Cmmcc/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── models.py            # SQLAlchemy database models
│   ├── schemas.py           # Pydantic request/response schemas
│   ├── assessment_logic.py  # Core calculation & interpretation logic
│   ├── database.py          # Database configuration
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx          # Main component
│   │   ├── Login.jsx        # Doctor login
│   │   ├── PatientList.jsx  # List & create patients
│   │   ├── PatientDetail.jsx    # View patient & assessments
│   │   ├── AssessmentForm.jsx   # Create/edit assessments
│   │   ├── AssessmentView.jsx   # View assessment with summary
│   │   ├── api.js           # API client
│   │   ├── styles/          # Component CSS
│   │   └── index.css        # Global styles
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Create virtual environment** (optional but recommended)
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. **Install dependencies**
```bash
pip install -r requirements.txt
```

4. **Run the server**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The backend will start at `http://localhost:8000`  
API documentation available at `http://localhost:8000/docs`

### Frontend Setup

1. **Open new terminal, navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The frontend will start at `http://localhost:5173`

## 📝 Using the Application

### 1. **Login**
- Use demo credentials:
  - Doctor ID: `DOC001` (Dr. Sarah Johnson)
  - Doctor ID: `DOC002` (Dr. Michael Chen)

### 2. **View Patients**
- Dashboard shows all available patients
- Two sample patients pre-loaded: John Doe and Emily Williams

### 3. **Create New Patient**
- Click "+ New Patient" button
- Enter name and age
- Patient appears in list immediately

### 4. **Create Assessment**
- Click patient → "View Assessments"
- Click "+ New Assessment"
- Fill in the 4-category form:
  - Sensory (3 fields)
  - Cognition (6 fields)
  - Motor (4 fields)
  - Language (3 fields)
- **Live totals** update as you fill the form
- Final score badge appears instantly: Green/Yellow/Red
- Click "Create Assessment"

### 5. **View Assessment Results**
- Assessment opens with **human-readable summary**:
  - ✅ Raw values are hidden
  - ✅ Each item shows clinical interpretation
  - ✅ Color-coded status badges
  - ✅ Final score with severity badge
- **Expandable sections** for detailed breakdown

### 6. **Assessment History**
- Click on previous assessment dates to view
- Compare scores across time
- Edit assessments if needed

### 7. **Edit Assessment**
- View any assessment → "Edit Assessment"
- Modify values and save
- Creates a new version, keeps history intact

## 🔌 API Endpoints

### Authentication
- `POST /api/login` - Doctor login
- `POST /api/logout` - Doctor logout

### Patients
- `POST /api/patients` - Create patient
- `GET /api/patients` - List all patients
- `GET /api/patients/{patient_id}` - Get patient details

### Assessments
- `POST /api/assessment` - Create assessment
- `GET /api/assessment/{patient_id}` - Get patient's assessments
- `GET /api/assessment/{assessment_id}/summary` - Get human-readable summary
- `PUT /api/assessment/{assessment_id}` - Update assessment

### Data
- `POST /api/init-data` - Initialize sample data

## 💡 Key Features Explained

### Live Score Calculation
While filling the assessment form, totals update in real-time:
```
Sensory: 2/3 → Cognition: 3/4 → Motor: 5/8 → Language: 20/35
Final Score: 30/50 → Badge: "Moderate Impairment" (Yellow)
```

### Human-Readable Interpretation
Raw assessment values are automatically converted:
```
Input: vision=1, tactile=0, audition=1
Output: 
  - "Vision: Intact" (Green)
  - "Tactile: Impaired" (Red)
  - "Audition: Intact" (Green)
```

### Smart Language Scoring
Language total calculation based on comprehension level:
- Comprehension = 0 → Language total = 0 (severe impairment)
- Comprehension ≤ 3 → Scaled scoring (5 + verbal + non-verbal reduction)
- Comprehension ≤ 6 → Mild impairment scoring
- Comprehension > 6 → Normal scoring

### Color-Coded Status
- **Green** (Intact / Normal / Ambulant) → No impairment
- **Yellow** (Mild / Moderate) → Some assistance needed
- **Red** (Impaired / Severe / Bed-bound) → Significant impairment

## 🗄️ Database Schema

### Doctor Table
```sql
id (PK), doctor_id (unique), name, email
```

### Patient Table
```sql
id (PK), name, age, created_at
```

### Assessment Table
```sql
id (PK), patient_id (FK), doctor_id (FK), date,
vision, tactile, audition, sensory_total,
place, person, time, attention, short_term, long_term, cognition_total,
mobility, upper_limb, lower_limb, fine_motor, motor_total,
comprehension, verbal, non_verbal, language_total,
final_score
```

## 📋 Sample Data

The app auto-initializes with:

**Doctors:**
- DOC001: Dr. Sarah Johnson (sarah@hospital.com)
- DOC002: Dr. Michael Chen (michael@hospital.com)

**Patients:**
- John Doe (65 years old) - Moderate impairment assessment
- Emily Williams (72 years old) - Severe impairment assessment

**Assessments:**
- 2 pre-made assessments demonstrating different impairment levels

## 🔧 Troubleshooting

### Backend won't start
```bash
# Make sure port 8000 is not in use
lsof -i :8000  # Check what's using port 8000

# Or use different port:
uvicorn main:app --reload --port 8001
```

### Frontend won't connect to backend
```bash
# Check vite.config.js proxy settings
# Should point to backend: http://localhost:8000

# Or manually change API_BASE_URL in src/api.js
```

### Database errors
```bash
# Delete the SQLite database and restart
rm hospital_assessment.db
# Backend will recreate on next run
```

### Port already in use
```bash
# Frontend (change port)
npm run dev -- --port 3000

# Backend (change port)
uvicorn main:app --reload --port 8001
```

## 📚 Development Notes

### Assessment Logic Flow
1. **Input**: Doctor enters raw values (0/1 or numeric)
2. **Calculate**: Totals computed via `calculate_*_total()` functions
3. **Interpret**: Raw values converted to human text via `interpret_*()` functions
4. **Display**: Summary shown to other doctors view without raw values

### Validation Rules
- Sensory: Simple 0/1 sum (max 3)
- Cognition: Orientation capped at 1, total max 4
- Motor: Mobility scored 0-2, limbs 0-3, total max 8
- Language: Dynamic scoring based on comprehension level
- Final: Sum of all 4 categories (max 50)

### Extending the System
To add new assessment fields:
1. Add column to `Assessment` model in `models.py`
2. Add to `AssessmentBase` schema in `schemas.py`
3. Add calculation logic in `assessment_logic.py`
4. Add form field in `AssessmentForm.jsx`
5. Add interpretation in `interpret_*()` function

## 🎓 Clinical Notes

This is a **prototype** designed for demonstration. For production use:
- Add proper user authentication & authorization
- Implement audit logging for compliance (HIPAA)
- Add encryption for patient data at rest & in transit
- Implement data backup strategy
- Add performance metrics & monitoring
- Consider multi-hospital support with role-based access

## 📄 License

This is a prototype application for educational purposes.

## 👨‍⚕️ Support

For issues or questions:
1. Check the troubleshooting section above
2. Review backend logs: `uvicorn` console output
3. Check browser console (F12) for frontend errors
4. Verify both servers are running (port 8000 & 5173)

---

**Happy assessing! 🏥**
