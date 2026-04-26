"""Pydantic schemas for request/response validation"""
from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional


class DoctorBase(BaseModel):
    doctor_id: str
    name: str
    email: str


class DoctorCreate(DoctorBase):
    password: str = "default_password"  # Simple for prototype


class DoctorLogin(BaseModel):
    doctor_id: str


class DoctorResponse(DoctorBase):
    id: int
    
    class Config:
        from_attributes = True


class PatientBase(BaseModel):
    name: str
    age: int


class PatientCreate(PatientBase):
    pass


class PatientResponse(PatientBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True


class AssessmentBase(BaseModel):
    # Sensory
    vision: int
    tactile: int
    audition: int
    
    # Cognition
    place: int
    person: int
    time: int
    attention: int
    short_term: int
    long_term: int
    
    # Motor
    mobility: str
    upper_limb: int
    lower_limb: int
    fine_motor: int
    
    # Language
    comprehension: int
    verbal: int
    non_verbal: int


class AssessmentCreate(AssessmentBase):
    patient_id: int
    doctor_id: int


class AssessmentUpdate(AssessmentBase):
    pass


class AssessmentResponse(AssessmentBase):
    id: int
    patient_id: int
    doctor_id: int
    date: datetime
    
    # Totals
    sensory_total: int
    cognition_total: int
    motor_total: int
    language_total: int
    final_score: int
    
    class Config:
        from_attributes = True


class PatientDetailResponse(PatientResponse):
    assessments: List[AssessmentResponse] = []


class SummarySection(BaseModel):
    label: str
    value: str
    status: str  # "intact", "impaired", "mild", "moderate", "severe"


class AssessmentSummary(BaseModel):
    sensory: List[SummarySection]
    cognition: List[SummarySection]
    motor: List[SummarySection]
    language: List[SummarySection]
    final_score: int
    badge: str  # "Normal", "Moderate", "Severe"
    badge_color: str  # "green", "yellow", "red"


class LoginResponse(BaseModel):
    doctor_id: int
    name: str
    email: str
    message: str
