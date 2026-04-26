# PROJECT_STRUCTURE.md

## Hospital Patient Assessment System - Complete Architecture

```
Cmmcc/                                    # Project Root
│
├── 📄 README.md                          # Main documentation
├── 📄 FEATURES.md                        # Complete feature list
├── 📄 API_REFERENCE.md                   # API documentation
├── 📄 DEPLOYMENT_GUIDE.md                # Deployment instructions
├── 📄 PROJECT_STRUCTURE.md               # This file
├── 🚀 start.sh                           # Auto-start script (macOS/Linux)
├── 🚀 start.bat                          # Auto-start script (Windows)
└── 🐳 .gitignore                         # Git ignore rules
│
│
├── 📂 backend/                           # FastAPI Backend
│   ├── 🐍 main.py                        # Main FastAPI application
│   │   ├── Authentication endpoints (login, logout)
│   │   ├── Patient management endpoints
│   │   ├── Assessment CRUD endpoints
│   │   ├── Summary/interpretation endpoint
│   │   └── Sample data initialization
│   │
│   ├── 🐍 models.py                      # SQLAlchemy ORM Models
│   │   ├── Doctor model (id, doctor_id, name, email)
│   │   ├── Patient model (id, name, age, created_at)
│   │   └── Assessment model (id, patient_id, doctor_id, date, all_fields, totals, final_score)
│   │
│   ├── 🐍 schemas.py                     # Pydantic Request/Response Schemas
│   │   ├── DoctorCreate, DoctorLogin, DoctorResponse
│   │   ├── PatientCreate, PatientResponse, PatientDetailResponse
│   │   ├── AssessmentCreate, AssessmentUpdate, AssessmentResponse
│   │   ├── AssessmentSummary (human-readable)
│   │   └── Various response schemas
│   │
│   ├── 🐍 assessment_logic.py            # Core Business Logic
│   │   ├── calculate_sensory_total()      # Sensory score
│   │   ├── calculate_cognition_total()    # Cognition score (smart)
│   │   ├── calculate_motor_total()        # Motor score (dynamic)
│   │   ├── calculate_language_total()     # Language score (scaled)
│   │   ├── calculate_final_score()        # Final score
│   │   ├── interpret_sensory()            # Convert to human text
│   │   ├── interpret_cognition()          # Convert to human text
│   │   ├── interpret_motor()              # Convert to human text
│   │   ├── interpret_language()           # Convert to human text
│   │   ├── get_badge_info()               # Green/Yellow/Red classification
│   │   └── generate_summary()             # Complete summary generation
│   │
│   ├── 🐍 database.py                    # Database Connection
│   │   ├── SQLite configuration
│   │   ├── Engine setup
│   │   └── Session factory
│   │
│   ├── 📦 requirements.txt                # Python Dependencies
│   │   ├── fastapi==0.104.1
│   │   ├── uvicorn==0.24.0
│   │   ├── sqlalchemy==2.0.23
│   │   ├── pydantic==2.5.0
│   │   └── python-multipart==0.0.6
│   │
│   └── 🗄️ hospital_assessment.db         # SQLite Database (created on first run)
│
│
├── 📂 frontend/                          # React + Vite Frontend
│   │
│   ├── 🎨 src/                           # Source Code
│   │   ├── components/ (optional) → components in .jsx files
│   │   │
│   │   ├── ⚛️ App.jsx                     # Main App Component
│   │   │   ├── Router logic (Login vs PatientList view)
│   │   │   ├── Session management
│   │   │   └── Navbar with logout
│   │   │
│   │   ├── ⚛️ Login.jsx                   # Login Component
│   │   │   ├── Doctor ID input
│   │   │   ├── API integration
│   │   │   └── Demo credentials hint
│   │   │
│   │   ├── ⚛️ PatientList.jsx             # Patient List Component
│   │   │   ├── Display all patients
│   │   │   ├── Create new patient form
│   │   │   ├── Click to view patient
│   │   │   └── Grid layout
│   │   │
│   │   ├── ⚛️ PatientDetail.jsx           # Patient Detail Component
│   │   │   ├── Assessment timeline
│   │   │   ├── Navigation to form
│   │   │   ├── Assessment history
│   │   │   └── Click to view assessment
│   │   │
│   │   ├── ⚛️ AssessmentForm.jsx          # Assessment Form Component
│   │   │   ├── 4-category form layout
│   │   │   ├── Live calculation display
│   │   │   ├── Real-time totals
│   │   │   ├── Badge assignment
│   │   │   ├── Section-by-section inputs
│   │   │   └── Submit/Cancel buttons
│   │   │
│   │   ├── ⚛️ AssessmentView.jsx          # Assessment View Component
│   │   │   ├── Human-readable summary display
│   │   │   ├── Color-coded badges
│   │   │   ├── Expandable sections
│   │   │   ├── Assessment history links
│   │   │   ├── Edit button
│   │   │   └── Raw values (debugging)
│   │   │
│   │   ├── 📡 api.js                     # API Client
│   │   │   ├── Axios instance configuration
│   │   │   ├── Authentication functions
│   │   │   ├── Patient management functions
│   │   │   ├── Assessment functions
│   │   │   └── Error handling
│   │   │
│   │   ├── ⚛️ main.jsx                    # Entry Point
│   │   │   └── React DOM render
│   │   │
│   │   ├── 🎨 index.css                  # Global Styles
│   │   │   ├── Reset styles
│   │   │   ├── Button styles
│   │   │   ├── Error messages
│   │   │   ├── Badge colors
│   │   │   └── Responsive design
│   │   │
│   │   └── 📁 styles/                    # Component Styles
│   │       ├── App.css                   # Navbar, layout
│   │       ├── Login.css                 # Login form styling
│   │       ├── PatientList.css           # Patient cards, grid
│   │       ├── PatientDetail.css         # Timeline, assessment list
│   │       ├── AssessmentForm.css        # Form sections, totals display
│   │       └── AssessmentView.css        # Summary view, expandables
│   │
│   ├── 📄 package.json                   # NPM Dependencies
│   │   ├── react@18.2.0
│   │   ├── react-dom@18.2.0
│   │   ├── axios@1.6.2
│   │   └── dev dependencies
│   │
│   ├── ⚙️ vite.config.js                 # Vite Configuration
│   │   ├── React plugin
│   │   ├── Dev server settings
│   │   └── Backend proxy config
│   │
│   ├── 🌐 index.html                     # HTML Entry Point
│   │   └── React root div
│   │
│   └── 📁 node_modules/                  # Dependencies (created on npm install)
│
│
└── 📄 .github/                           # GitHub Configuration
    └── copilot-instructions.md           # Copilot customization
```

---

## Database Schema

### Doctor Table
```sql
CREATE TABLE doctors (
  id INTEGER PRIMARY KEY,
  doctor_id VARCHAR UNIQUE NOT NULL,
  name VARCHAR NOT NULL,
  email VARCHAR UNIQUE NOT NULL
);
```

### Patient Table
```sql
CREATE TABLE patients (
  id INTEGER PRIMARY KEY,
  name VARCHAR NOT NULL,
  age INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Assessment Table
```sql
CREATE TABLE assessments (
  id INTEGER PRIMARY KEY,
  patient_id INTEGER FOREIGN KEY,
  doctor_id INTEGER FOREIGN KEY,
  date DATETIME DEFAULT CURRENT_TIMESTAMP,
  
  -- SENSORY (total 3)
  vision INTEGER,
  tactile INTEGER,
  audition INTEGER,
  sensory_total INTEGER,
  
  -- COGNITION (total 4)
  place INTEGER,
  person INTEGER,
  time INTEGER,
  attention INTEGER,
  short_term INTEGER,
  long_term INTEGER,
  cognition_total INTEGER,
  
  -- MOTOR (total 8)
  mobility VARCHAR,
  upper_limb INTEGER,
  lower_limb INTEGER,
  fine_motor INTEGER,
  motor_total INTEGER,
  
  -- LANGUAGE (total 35)
  comprehension INTEGER,
  verbal INTEGER,
  non_verbal INTEGER,
  language_total INTEGER,
  
  -- FINAL
  final_score INTEGER
);
```

---

## Application Flow

### 1. Authentication Flow
```
User opens app
  ↓
App checks localStorage for doctor session
  ↓
No session? → Show Login page
Session exists? → Show Dashboard
  ↓
User enters doctor_id
  ↓
POST /api/login
  ↓
Backend verifies doctor exists
  ↓
Return doctor details
  ↓
Frontend stores in localStorage
  ↓
Show Dashboard (PatientList)
```

### 2. Patient Management Flow
```
Dashboard shows all patients
  ↓
Click patient → View assessments
  ↓
Show assessment history timeline
  ↓
Click assessment → View details (with summary)
  ↓
OR click "New Assessment" → Show form
```

### 3. Assessment Creation Flow
```
Doctor fills form (4 sections)
  ↓
As they type → Live calculation
  ↓
Backend logic calculates: Sensory, Cognition, Motor, Language
  ↓
Final score = sum of all sections
  ↓
Badge = Green/Yellow/Red based on score
  ↓
Submit button
  ↓
POST /api/assessment
  ↓
Backend saves to database
  ↓
Return created assessment
  ↓
Navigate to view assessment
```

### 4. Assessment Viewing Flow
```
Click to view assessment
  ↓
GET /api/assessment/{id}/summary
  ↓
Backend interprets raw values
  ↓
Returns human-readable summary
  ↓
Frontend displays with color codes
  ↓
All raw values hidden
  ↓
Only clinical interpretation visible
```

---

## Key Features by File

### Calculation Logic (`assessment_logic.py`)
- Sensory: Simple sum (0-3)
- Cognition: Smart scoring with capped orientation (0-4)
- Motor: Dynamic mobility scoring (0-8)
- Language: Scaled based on comprehension (0-35)
- Final: Total sum (0-50)
- Badge: Green (40+), Yellow (25-40), Red (<25)

### Interpretation Logic (`assessment_logic.py`)
- Each raw value converted to human text
- Symbol-based clinical descriptions
- Status classifications (intact, mild, moderate, severe, impaired)
- Color-coded display in frontend

### UI Components (`frontend/src/`)
- **App.jsx**: Main orchestrator, session management
- **Login.jsx**: Demo login screen
- **PatientList.jsx**: CRUD for patients
- **PatientDetail.jsx**: Assessment timeline
- **AssessmentForm.jsx**: Data input with live calculation
- **AssessmentView.jsx**: Human-readable display

### Styling Strategy (`frontend/src/styles/`)
- Card-based layout
- Color-coded status (Green/Yellow/Red)
- Expandable sections
- Responsive grid
- Clean, minimal aesthetic

---

## Deployment Targets

| Environment | Frontend | Backend | Database |
|-------------|----------|---------|----------|
| Development | http://localhost:5173 | http://localhost:8000 | SQLite (local) |
| Production | CDN/Static hosting | Cloud server | PostgreSQL |

---

## File Dependencies

### Backend Dependencies
```
models.py ← base classes for database
  ↓
main.py ← uses models for CRUD
  ↓
assessment_logic.py ← uses models for interpretation
  ↓
database.py ← provides session for all above
```

### Frontend Dependencies
```
api.js ← calls backend endpoints
  ↓
Components ← use api.js functions
  ↓
App.jsx ← orchestrates all components
  ↓
main.jsx ← renders App
```

---

## Data Flow Example

### Creating Assessment
```
User Form (AssessmentForm.jsx)
  ↓
Values entered: {vision: 1, tactile: 0, ...}
  ↓
calculateTotals() in component
  ↓ (live update)
Live totals: {sensory: 1, cognition: 2, motor: 5, language: 20, final: 28}
  ↓
Submit → POST /api/assessment
  ↓
Backend (main.py)
  ↓
calculate_sensory_total() from assessment_logic.py
calculate_cognition_total() from assessment_logic.py
calculate_motor_total() from assessment_logic.py
calculate_language_total() from assessment_logic.py
calculate_final_score() from assessment_logic.py
  ↓
Save to database via SQLAlchemy (models.py)
  ↓
Return AssessmentResponse
  ↓
Frontend shows success
  ↓
Navigate to AssessmentView
```

### Viewing Assessment (with interpretation)
```
Click existing assessment from timeline
  ↓
AssessmentView.jsx loads
  ↓
GET /api/assessment/{id}/summary
  ↓
Backend:
  ├── interpret_sensory(assessment) → "Vision: Intact, Tactile: Impaired, ..."
  ├── interpret_cognition(assessment) → "Orientation: Impaired, Attention: Intact, ..."
  ├── interpret_motor(assessment) → "Mobility: Wheelchair, Motor: Functional"
  ├── interpret_language(assessment) → "Comprehension: Moderate, Verbal: Limited, ..."
  ├── get_badge_info(score) → "Moderate Impairment", "yellow"
  └── generate_summary() → AssessmentSummary object
  ↓
Return to frontend
  ↓
AssessmentView displays summary with color coding
  ↓ (NO raw values shown to other doctors)
```

---

## Configuration Files

### vite.config.js
- Port: 5173
- Backend proxy: http://localhost:8000
- React plugin enabled
- Fast HMR

### main.py CORS
- Allow all origins (development)
- Methods: GET, POST, PUT, DELETE
- Credentials: enabled

### database.py
- SQLite file: `hospital_assessment.db`
- Connection string: `sqlite:///./hospital_assessment.db`
- Check same thread: disabled

---

## Scalability Notes

To handle more data:

1. **Database**: Replace SQLite with PostgreSQL
2. **API**: Deploy FastAPI with Gunicorn + Uvicorn
3. **Frontend**: Build and serve static files
4. **Search**: Add pagination, filtering
5. **Caching**: Implement Redis for assessments
6. **Monitoring**: Add APM (Application Performance Monitoring)

---

## Future Extensions

- Multi-hospital support
- Role-based access control (Admin, Doctor, Viewer)
- Patient data export (PDF)
- Score history charts
- Advanced analytics
- Mobile app
- Integration with EHR systems

---

**Project Structure Complete!** ✅
