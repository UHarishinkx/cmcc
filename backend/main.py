"""FastAPI main application"""
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime

from models import Base, Doctor, Patient, Assessment
from schemas import (
    DoctorCreate, DoctorLogin, DoctorResponse, 
    PatientCreate, PatientResponse, PatientDetailResponse,
    AssessmentCreate, AssessmentResponse, AssessmentUpdate,
    AssessmentSummary, LoginResponse
)
from database import engine, get_db
from assessment_logic import (
    calculate_sensory_total, calculate_cognition_total,
    calculate_motor_total, calculate_language_total,
    calculate_final_score, generate_summary
)

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Hospital Patient Assessment System")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simple in-memory session storage (for prototype)
logged_in_doctors = {}


# ==================== AUTHENTICATION ====================

@app.post("/api/login", response_model=LoginResponse)
def login(credentials: DoctorLogin, db: Session = Depends(get_db)):
    """Login a doctor"""
    doctor = db.query(Doctor).filter(Doctor.doctor_id == credentials.doctor_id).first()
    
    if not doctor:
        raise HTTPException(status_code=401, detail="Doctor not found")
    
    # Store session
    logged_in_doctors[doctor.id] = doctor
    
    return LoginResponse(
        doctor_id=doctor.id,
        name=doctor.name,
        email=doctor.email,
        message="Login successful"
    )


@app.post("/api/logout")
def logout(doctor_id: int):
    """Logout a doctor"""
    if doctor_id in logged_in_doctors:
        del logged_in_doctors[doctor_id]
    return {"message": "Logged out successfully"}


# ==================== PATIENT MANAGEMENT ====================

@app.post("/api/patients", response_model=PatientResponse)
def create_patient(patient: PatientCreate, db: Session = Depends(get_db)):
    """Create a new patient"""
    db_patient = Patient(**patient.model_dump())
    db.add(db_patient)
    db.commit()
    db.refresh(db_patient)
    return db_patient


@app.get("/api/patients", response_model=List[PatientResponse])
def list_patients(db: Session = Depends(get_db)):
    """Get all patients"""
    patients = db.query(Patient).all()
    return patients


@app.get("/api/patients/{patient_id}", response_model=PatientDetailResponse)
def get_patient(patient_id: int, db: Session = Depends(get_db)):
    """Get patient with all assessments"""
    patient = db.query(Patient).filter(Patient.id == patient_id).first()
    
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    
    return patient


# ==================== ASSESSMENT MANAGEMENT ====================

@app.post("/api/assessment", response_model=AssessmentResponse)
def create_assessment(assessment: AssessmentCreate, db: Session = Depends(get_db)):
    """Create a new assessment"""
    
    # Calculate all totals
    sensory_total = calculate_sensory_total(
        assessment.vision, assessment.tactile, assessment.audition
    )
    cognition_total = calculate_cognition_total(
        assessment.place, assessment.person, assessment.time,
        assessment.attention, assessment.short_term, assessment.long_term
    )
    motor_total = calculate_motor_total(
        assessment.mobility, assessment.upper_limb, assessment.lower_limb, assessment.fine_motor
    )
    language_total = calculate_language_total(
        assessment.comprehension, assessment.verbal, assessment.non_verbal
    )
    final_score = calculate_final_score(sensory_total, cognition_total, motor_total, language_total)
    
    # Create assessment with all fields
    db_assessment = Assessment(
        patient_id=assessment.patient_id,
        doctor_id=assessment.doctor_id,
        vision=assessment.vision,
        tactile=assessment.tactile,
        audition=assessment.audition,
        sensory_total=sensory_total,
        place=assessment.place,
        person=assessment.person,
        time=assessment.time,
        attention=assessment.attention,
        short_term=assessment.short_term,
        long_term=assessment.long_term,
        cognition_total=cognition_total,
        mobility=assessment.mobility,
        upper_limb=assessment.upper_limb,
        lower_limb=assessment.lower_limb,
        fine_motor=assessment.fine_motor,
        motor_total=motor_total,
        comprehension=assessment.comprehension,
        verbal=assessment.verbal,
        non_verbal=assessment.non_verbal,
        language_total=language_total,
        final_score=final_score,
        date=datetime.utcnow()
    )
    
    db.add(db_assessment)
    db.commit()
    db.refresh(db_assessment)
    return db_assessment


@app.get("/api/assessment/{patient_id}", response_model=List[AssessmentResponse])
def get_assessments(patient_id: int, db: Session = Depends(get_db)):
    """Get all assessments for a patient"""
    assessments = db.query(Assessment).filter(
        Assessment.patient_id == patient_id
    ).order_by(Assessment.date.desc()).all()
    return assessments


@app.get("/api/assessment/{assessment_id}/summary", response_model=AssessmentSummary)
def get_assessment_summary(assessment_id: int, db: Session = Depends(get_db)):
    """Get human-readable summary of an assessment"""
    assessment = db.query(Assessment).filter(Assessment.id == assessment_id).first()
    
    if not assessment:
        raise HTTPException(status_code=404, detail="Assessment not found")
    
    return generate_summary(assessment)


@app.put("/api/assessment/{assessment_id}", response_model=AssessmentResponse)
def update_assessment(assessment_id: int, assessment: AssessmentUpdate, db: Session = Depends(get_db)):
    """Update an assessment"""
    db_assessment = db.query(Assessment).filter(Assessment.id == assessment_id).first()
    
    if not db_assessment:
        raise HTTPException(status_code=404, detail="Assessment not found")
    
    # Recalculate totals
    sensory_total = calculate_sensory_total(
        assessment.vision, assessment.tactile, assessment.audition
    )
    cognition_total = calculate_cognition_total(
        assessment.place, assessment.person, assessment.time,
        assessment.attention, assessment.short_term, assessment.long_term
    )
    motor_total = calculate_motor_total(
        assessment.mobility, assessment.upper_limb, assessment.lower_limb, assessment.fine_motor
    )
    language_total = calculate_language_total(
        assessment.comprehension, assessment.verbal, assessment.non_verbal
    )
    final_score = calculate_final_score(sensory_total, cognition_total, motor_total, language_total)
    
    # Update fields
    update_data = assessment.model_dump()
    update_data['sensory_total'] = sensory_total
    update_data['cognition_total'] = cognition_total
    update_data['motor_total'] = motor_total
    update_data['language_total'] = language_total
    update_data['final_score'] = final_score
    
    for key, value in update_data.items():
        setattr(db_assessment, key, value)
    
    db.commit()
    db.refresh(db_assessment)
    return db_assessment


# ==================== DATA INITIALIZATION ====================

@app.post("/api/init-data")
def init_sample_data(db: Session = Depends(get_db)):
    """Initialize sample data"""
    
    # Clear existing data
    db.query(Assessment).delete()
    db.query(Patient).delete()
    db.query(Doctor).delete()
    db.commit()
    
    # Create doctors
    doctor1 = Doctor(doctor_id="DOC001", name="Dr. Sarah Johnson", email="sarah@hospital.com")
    doctor2 = Doctor(doctor_id="DOC002", name="Dr. Michael Chen", email="michael@hospital.com")
    
    db.add(doctor1)
    db.add(doctor2)
    db.commit()
    db.refresh(doctor1)
    db.refresh(doctor2)
    
    # Create patients
    patient1 = Patient(name="John Doe", age=65)
    patient2 = Patient(name="Emily Williams", age=72)
    
    db.add(patient1)
    db.add(patient2)
    db.commit()
    db.refresh(patient1)
    db.refresh(patient2)
    
    # Create assessments
    # Patient 1 - Moderate impairment
    sensory_total_1 = 2  # Vision + Tactile intact, Audition impaired
    cognition_total_1 = 2  # Partial orientation + attention intact
    motor_total_1 = 3  # Wheelchair + upper limb intact
    language_total_1 = 18  # Moderate comprehension issue
    final_score_1 = sensory_total_1 + cognition_total_1 + motor_total_1 + language_total_1
    
    assessment1 = Assessment(
        patient_id=patient1.id,
        doctor_id=doctor1.id,
        vision=1, tactile=1, audition=0,
        sensory_total=sensory_total_1,
        place=1, person=1, time=0, attention=1, short_term=1, long_term=0,
        cognition_total=cognition_total_1,
        mobility="Wheelchair", upper_limb=1, lower_limb=0, fine_motor=1,
        motor_total=motor_total_1,
        comprehension=4, verbal=1, non_verbal=7,
        language_total=language_total_1,
        final_score=final_score_1
    )
    
    # Patient 2 - Severe impairment
    sensory_total_2 = 1  # Only Vision intact
    cognition_total_2 = 1  # Severely impaired
    motor_total_2 = 0  # Bed bound, no motor control
    language_total_2 = 5  # Severely impaired communication
    final_score_2 = sensory_total_2 + cognition_total_2 + motor_total_2 + language_total_2
    
    assessment2 = Assessment(
        patient_id=patient2.id,
        doctor_id=doctor2.id,
        vision=1, tactile=0, audition=0,
        sensory_total=sensory_total_2,
        place=0, person=0, time=0, attention=0, short_term=0, long_term=0,
        cognition_total=cognition_total_2,
        mobility="Bed", upper_limb=0, lower_limb=0, fine_motor=0,
        motor_total=motor_total_2,
        comprehension=1, verbal=0, non_verbal=3,
        language_total=language_total_2,
        final_score=final_score_2
    )
    
    db.add(assessment1)
    db.add(assessment2)
    db.commit()
    
    return {
        "message": "Sample data initialized",
        "doctors": 2,
        "patients": 2,
        "assessments": 2
    }


@app.get("/")
def root():
    return {"message": "Hospital Patient Assessment System API"}
