"""Database models for Hospital Patient Assessment System"""
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
from datetime import datetime

Base = declarative_base()


class Doctor(Base):
    __tablename__ = "doctors"
    
    id = Column(Integer, primary_key=True, index=True)
    doctor_id = Column(String, unique=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    
    # Relationships
    assessments = relationship("Assessment", back_populates="doctor")


class Patient(Base):
    __tablename__ = "patients"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    age = Column(Integer)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    assessments = relationship("Assessment", back_populates="patient")


class Assessment(Base):
    __tablename__ = "assessments"
    
    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"), index=True)
    doctor_id = Column(Integer, ForeignKey("doctors.id"), index=True)
    date = Column(DateTime, default=datetime.utcnow)
    
    # SENSORY - total out of 3
    vision = Column(Integer)  # 0=Impaired, 1=Intact
    tactile = Column(Integer)  # 0=Impaired, 1=Intact
    audition = Column(Integer)  # 0=Impaired, 1=Intact
    sensory_total = Column(Integer)
    
    # COGNITION - total out of 4
    place = Column(Integer)  # 0 or 1
    person = Column(Integer)  # 0 or 1
    time = Column(Integer)  # 0 or 1
    attention = Column(Integer)  # 0=Impaired, 1=Intact
    short_term = Column(Integer)  # 0 or 1
    long_term = Column(Integer)  # 0 or 1
    cognition_total = Column(Integer)
    
    # MOTOR ACCESS - total out of 8
    mobility = Column(String)  # "Ambulant", "Bed", "Wheelchair"
    upper_limb = Column(Integer)  # 0 or 1
    lower_limb = Column(Integer)  # 0 or 1
    fine_motor = Column(Integer)  # 0 or 1
    motor_total = Column(Integer)
    
    # LANGUAGE - total out of 35
    comprehension = Column(Integer)  # 0-10 or whatever range
    verbal = Column(Integer)  # 0-2
    non_verbal = Column(Integer)  # 0-12
    language_total = Column(Integer)
    
    # FINAL SCORE
    final_score = Column(Integer)  # out of 50
    
    # Relationships
    patient = relationship("Patient", back_populates="assessments")
    doctor = relationship("Doctor", back_populates="assessments")
