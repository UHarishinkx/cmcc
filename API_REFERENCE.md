# API_REFERENCE.md - Hospital Patient Assessment System

## Base URL
```
http://localhost:8000
```

## API Documentation
- **Swagger UI (Interactive)**: http://localhost:8000/docs
- **ReDoc (Alternative)**: http://localhost:8000/redoc

---

## Authentication Endpoints

### Login
Create a login session for a doctor.

```http
POST /api/login
Content-Type: application/json

{
  "doctor_id": "DOC001"
}
```

**Response (200 OK):**
```json
{
  "doctor_id": 1,
  "name": "Dr. Sarah Johnson",
  "email": "sarah@hospital.com",
  "message": "Login successful"
}
```

**Errors:**
- 401 Unauthorized: Doctor not found

---

### Logout
End a doctor's session.

```http
POST /api/logout
Content-Type: application/json

{
  "doctor_id": 1
}
```

**Response (200 OK):**
```json
{
  "message": "Logged out successfully"
}
```

---

## Patient Management Endpoints

### Create Patient
Create a new patient record.

```http
POST /api/patients
Content-Type: application/json

{
  "name": "Jane Smith",
  "age": 68
}
```

**Response (200 OK):**
```json
{
  "id": 3,
  "name": "Jane Smith",
  "age": 68,
  "created_at": "2024-01-15T10:30:45.123Z"
}
```

**Validations:**
- `name`: Required, string
- `age`: Required, positive integer

---

### List Patients
Retrieve all patients.

```http
GET /api/patients
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "age": 65,
    "created_at": "2024-01-10T10:00:00.000Z"
  },
  {
    "id": 2,
    "name": "Emily Williams",
    "age": 72,
    "created_at": "2024-01-11T14:30:00.000Z"
  }
]
```

---

### Get Patient Details
Retrieve a specific patient with all assessments.

```http
GET /api/patients/{patient_id}
```

**Path Parameters:**
- `patient_id`: Patient ID (integer)

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "John Doe",
  "age": 65,
  "created_at": "2024-01-10T10:00:00.000Z",
  "assessments": [
    {
      "id": 1,
      "patient_id": 1,
      "doctor_id": 1,
      "date": "2024-01-15T09:00:00.000Z",
      "vision": 1,
      "tactile": 1,
      "audition": 0,
      "sensory_total": 2,
      "place": 1,
      "person": 1,
      "time": 0,
      "attention": 1,
      "short_term": 1,
      "long_term": 0,
      "cognition_total": 2,
      "mobility": "Wheelchair",
      "upper_limb": 1,
      "lower_limb": 0,
      "fine_motor": 1,
      "motor_total": 3,
      "comprehension": 4,
      "verbal": 1,
      "non_verbal": 7,
      "language_total": 18,
      "final_score": 25
    }
  ]
}
```

**Errors:**
- 404 Not Found: Patient not found

---

## Assessment Endpoints

### Create Assessment
Create a new assessment for a patient.

```http
POST /api/assessment
Content-Type: application/json

{
  "patient_id": 1,
  "doctor_id": 1,
  "vision": 1,
  "tactile": 1,
  "audition": 0,
  "place": 1,
  "person": 1,
  "time": 0,
  "attention": 1,
  "short_term": 1,
  "long_term": 0,
  "mobility": "Wheelchair",
  "upper_limb": 1,
  "lower_limb": 0,
  "fine_motor": 1,
  "comprehension": 4,
  "verbal": 1,
  "non_verbal": 7
}
```

**Request Fields:**

| Field | Type | Valid Range | Description |
|-------|------|-------------|-------------|
| patient_id | integer | > 0 | Patient ID |
| doctor_id | integer | > 0 | Doctor ID |
| vision | integer | 0-1 | 0=Impaired, 1=Intact |
| tactile | integer | 0-1 | 0=Impaired, 1=Intact |
| audition | integer | 0-1 | 0=Impaired, 1=Intact |
| place | integer | 0-1 | 0=Not oriented, 1=Oriented |
| person | integer | 0-1 | 0=Not oriented, 1=Oriented |
| time | integer | 0-1 | 0=Not oriented, 1=Oriented |
| attention | integer | 0-1 | 0=Impaired, 1=Intact |
| short_term | integer | 0-1 | 0=Impaired, 1=Intact |
| long_term | integer | 0-1 | 0=Impaired, 1=Intact |
| mobility | string | "Ambulant"/"Wheelchair"/"Bed" | Mobility status |
| upper_limb | integer | 0-1 | 0=Limited, 1=Functional |
| lower_limb | integer | 0-1 | 0=Limited, 1=Functional |
| fine_motor | integer | 0-1 | 0=Limited, 1=Functional |
| comprehension | integer | 0-10 | Comprehension level |
| verbal | integer | 0-2 | Verbal communication level |
| non_verbal | integer | 0-12 | Non-verbal communication level |

**Response (200 OK):**
```json
{
  "id": 3,
  "patient_id": 1,
  "doctor_id": 1,
  "date": "2024-01-15T10:45:30.123Z",
  "vision": 1,
  "tactile": 1,
  "audition": 0,
  "sensory_total": 2,
  "place": 1,
  "person": 1,
  "time": 0,
  "attention": 1,
  "short_term": 1,
  "long_term": 0,
  "cognition_total": 2,
  "mobility": "Wheelchair",
  "upper_limb": 1,
  "lower_limb": 0,
  "fine_motor": 1,
  "motor_total": 3,
  "comprehension": 4,
  "verbal": 1,
  "non_verbal": 7,
  "language_total": 18,
  "final_score": 25
}
```

**Automatic Calculations:**
- `sensory_total` = vision + tactile + audition (max 3)
- `cognition_total` = min(place+person+time, 1) + attention + min(short_term+long_term, 1) (max 4)
- `motor_total` = mobility_score + upper_limb + lower_limb + fine_motor (max 8)
  - mobility_score: Ambulant=2, Wheelchair=1, Bed=0
- `language_total` = smart_calculated based on comprehension (max 35)
- `final_score` = sensory_total + cognition_total + motor_total + language_total (max 50)

---

### Get Patient Assessments
Retrieve all assessments for a patient (newest first).

```http
GET /api/assessment/{patient_id}
```

**Path Parameters:**
- `patient_id`: Patient ID (integer)

**Response (200 OK):**
```json
[
  {
    "id": 3,
    "patient_id": 1,
    "doctor_id": 1,
    "date": "2024-01-15T10:45:30.123Z",
    "vision": 1,
    "tactile": 1,
    "audition": 0,
    "sensory_total": 2,
    "place": 1,
    "person": 1,
    "time": 0,
    "attention": 1,
    "short_term": 1,
    "long_term": 0,
    "cognition_total": 2,
    "mobility": "Wheelchair",
    "upper_limb": 1,
    "lower_limb": 0,
    "fine_motor": 1,
    "motor_total": 3,
    "comprehension": 4,
    "verbal": 1,
    "non_verbal": 7,
    "language_total": 18,
    "final_score": 25
  },
  {
    "id": 1,
    "patient_id": 1,
    "doctor_id": 1,
    "date": "2024-01-10T09:00:00.000Z",
    "vision": 1,
    "tactile": 1,
    "audition": 1,
    "sensory_total": 3,
    "place": 1,
    "person": 1,
    "time": 1,
    "attention": 1,
    "short_term": 1,
    "long_term": 1,
    "cognition_total": 4,
    "mobility": "Ambulant",
    "upper_limb": 1,
    "lower_limb": 1,
    "fine_motor": 1,
    "motor_total": 8,
    "comprehension": 10,
    "verbal": 2,
    "non_verbal": 12,
    "language_total": 35,
    "final_score": 50
  }
]
```

---

### Get Assessment Summary (Human-Readable)
Retrieve human-readable interpretation of an assessment.

```http
GET /api/assessment/{assessment_id}/summary
```

**Path Parameters:**
- `assessment_id`: Assessment ID (integer)

**Response (200 OK):**
```json
{
  "sensory": [
    {
      "label": "Vision",
      "value": "Intact",
      "status": "intact"
    },
    {
      "label": "Tactile",
      "value": "Impaired",
      "status": "impaired"
    },
    {
      "label": "Audition",
      "value": "Intact",
      "status": "intact"
    }
  ],
  "cognition": [
    {
      "label": "Orientation (Place, Person, Time)",
      "value": "Impaired (missing: time)",
      "status": "impaired"
    },
    {
      "label": "Attention",
      "value": "Intact",
      "status": "intact"
    },
    {
      "label": "Memory (Short & Long-term)",
      "value": "Impaired (long-term)",
      "status": "impaired"
    }
  ],
  "motor": [
    {
      "label": "Mobility",
      "value": "Wheelchair dependent",
      "status": "impaired"
    },
    {
      "label": "Motor Control",
      "value": "Functional: Upper, Fine motor",
      "status": "mild"
    }
  ],
  "language": [
    {
      "label": "Comprehension",
      "value": "Moderate impairment",
      "status": "moderate"
    },
    {
      "label": "Verbal Communication",
      "value": "Limited verbal",
      "status": "mild"
    },
    {
      "label": "Non-verbal Communication",
      "value": "Limited non-verbal (gestures, expressions)",
      "status": "moderate"
    }
  ],
  "final_score": 25,
  "badge": "Moderate Impairment",
  "badge_color": "yellow"
}
```

**Status Values:**
- `intact`: No impairment
- `mild`: Mild impairment
- `moderate`: Moderate impairment
- `severe`: Severe impairment
- `impaired`: General impairment (used for binary fields)

**Badge Values:**
- `green`: score >= 40 ("Normal")
- `yellow`: 25 <= score < 40 ("Moderate Impairment")
- `red`: score < 25 ("Severe Impairment")

---

### Update Assessment
Update an existing assessment.

```http
PUT /api/assessment/{assessment_id}
Content-Type: application/json

{
  "vision": 1,
  "tactile": 0,
  "audition": 1,
  "place": 1,
  "person": 1,
  "time": 1,
  "attention": 1,
  "short_term": 1,
  "long_term": 1,
  "mobility": "Ambulant",
  "upper_limb": 1,
  "lower_limb": 1,
  "fine_motor": 1,
  "comprehension": 8,
  "verbal": 2,
  "non_verbal": 10
}
```

**Path Parameters:**
- `assessment_id`: Assessment ID (integer)

**Request Body:** Same as POST /api/assessment (without patient_id and doctor_id)

**Response (200 OK):**
```json
{
  "id": 1,
  "patient_id": 1,
  "doctor_id": 1,
  "date": "2024-01-10T09:00:00.000Z",
  "vision": 1,
  "tactile": 0,
  "audition": 1,
  "sensory_total": 2,
  "place": 1,
  "person": 1,
  "time": 1,
  "attention": 1,
  "short_term": 1,
  "long_term": 1,
  "cognition_total": 3,
  "mobility": "Ambulant",
  "upper_limb": 1,
  "lower_limb": 1,
  "fine_motor": 1,
  "motor_total": 6,
  "comprehension": 8,
  "verbal": 2,
  "non_verbal": 10,
  "language_total": 33,
  "final_score": 44
}
```

**Errors:**
- 404 Not Found: Assessment not found

---

## System Endpoints

### Initialize Sample Data
Initialize the database with sample data (doctors, patients, assessments).

```http
POST /api/init-data
```

**Response (200 OK):**
```json
{
  "message": "Sample data initialized",
  "doctors": 2,
  "patients": 2,
  "assessments": 2
}
```

**Sample Data Created:**
- **Doctors:**
  - DOC001: Dr. Sarah Johnson (sarah@hospital.com)
  - DOC002: Dr. Michael Chen (michael@hospital.com)
- **Patients:**
  - John Doe (65 years old)
  - Emily Williams (72 years old)
- **Assessments:**
  - Patient 1: Moderate impairment (score ~25)
  - Patient 2: Severe impairment (score ~7)

---

### Root Endpoint
Test API connectivity.

```http
GET /
```

**Response (200 OK):**
```json
{
  "message": "Hospital Patient Assessment System API"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "detail": "Validation error details"
}
```

### 401 Unauthorized
```json
{
  "detail": "Doctor not found"
}
```

### 404 Not Found
```json
{
  "detail": "Patient not found" | "Assessment not found"
}
```

### 500 Internal Server Error
```json
{
  "detail": "Internal server error"
}
```

---

## CORS Headers
All responses include CORS headers for development:
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

---

## Rate Limiting
Currently no rate limiting (development mode).

---

## Authentication
Currently using simple session-based auth via doctor_id.  
For production, implement JWT or OAuth 2.0.

---

## Data Types

### Integer
32-bit signed integer: -2147483648 to 2147483647

### String
UTF-8 encoded text

### DateTime (ISO 8601)
Format: `2024-01-15T10:45:30.123Z`

---

## Pagination
Currently not implemented.  
All endpoints return full results.

---

## Versioning
API is at v1 (implicit).  
All endpoints use `/api` prefix.

---

## Examples

### Complete Assessment Creation Flow
```bash
# 1. Login
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"doctor_id":"DOC001"}'

# 2. Create patient
curl -X POST http://localhost:8000/api/patients \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Patient","age":60}'

# 3. Create assessment
curl -X POST http://localhost:8000/api/assessment \
  -H "Content-Type: application/json" \
  -d '{
    "patient_id":1,
    "doctor_id":1,
    "vision":1,"tactile":1,"audition":1,
    "place":1,"person":1,"time":1,"attention":1,
    "short_term":1,"long_term":1,
    "mobility":"Ambulant","upper_limb":1,"lower_limb":1,"fine_motor":1,
    "comprehension":10,"verbal":2,"non_verbal":12
  }'

# 4. Get assessment summary
curl http://localhost:8000/api/assessment/1/summary
```

---

**API Reference Complete!** ✅
