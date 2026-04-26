import React, { useState, useEffect } from 'react';
import { getAssessments, getAssessmentSummary } from './api';
import AssessmentForm from './AssessmentForm';
import AssessmentView from './AssessmentView';
import './styles/PatientDetail.css';

function PatientDetail({ patient, doctor, onBack, onUpdate }) {
  const [assessments, setAssessments] = useState([]);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadAssessments();
  }, [patient.id]);

  const loadAssessments = async () => {
    try {
      setLoading(true);
      const response = await getAssessments(patient.id);
      setAssessments(response.data);
      
      // Auto-load latest assessment
      if (response.data.length > 0) {
        setSelectedAssessment(response.data[0]);
      }
    } catch (err) {
      setError('Failed to load assessments');
    } finally {
      setLoading(false);
    }
  };

  const handleAssessmentCreated = async () => {
    setShowForm(false);
    await loadAssessments();
    onUpdate?.();
  };

  if (showForm) {
    return (
      <AssessmentForm 
        patient={patient}
        doctor={doctor}
        onBack={() => setShowForm(false)}
        onSuccess={handleAssessmentCreated}
      />
    );
  }

  if (selectedAssessment) {
    return (
      <AssessmentView
        assessment={selectedAssessment}
        patient={patient}
        doctor={doctor}
        assessments={assessments}
        onBack={() => setSelectedAssessment(null)}
        onSelectAssessment={setSelectedAssessment}
      />
    );
  }

  return (
    <div className="patient-detail-container">
      <button className="btn-back" onClick={onBack}>← Back</button>

      <div className="header">
        <h1>{patient.name}</h1>
        <p className="subtitle">Age: {patient.age}</p>
        <button 
          className="btn-primary"
          onClick={() => setShowForm(true)}
        >
          + New Assessment
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <p>Loading assessments...</p>
      ) : (
        <div>
          {assessments.length === 0 ? (
            <div className="empty-state">
              <p>No assessments yet. Create one to get started.</p>
            </div>
          ) : (
            <div>
              <h3>Assessment History</h3>
              <div className="assessments-timeline">
                {assessments.map((assessment) => (
                  <div key={assessment.id} className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <div 
                        className="assessment-card clickable"
                        onClick={() => setSelectedAssessment(assessment)}
                      >
                        <div className="assessment-date">
                          {new Date(assessment.date).toLocaleDateString()} - {new Date(assessment.date).toLocaleTimeString()}
                        </div>
                        <div className="assessment-score">
                          <span className="score-label">Score:</span>
                          <span className="score-value">{assessment.final_score}/50</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default PatientDetail;
