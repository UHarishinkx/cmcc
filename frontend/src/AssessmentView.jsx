import React, { useState, useEffect } from 'react';
import { getAssessmentSummary } from './api';
import AssessmentForm from './AssessmentForm';
import './styles/AssessmentView.css';

function AssessmentView({ assessment, patient, doctor, assessments, onBack, onSelectAssessment }) {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    sensory: true,
    cognition: true,
    motor: true,
    language: true
  });

  useEffect(() => {
    loadSummary();
  }, [assessment.id]);

  const loadSummary = async () => {
    try {
      setLoading(true);
      const response = await getAssessmentSummary(assessment.id);
      setSummary(response.data);
    } catch (err) {
      console.error('Failed to load summary');
    } finally {
      setLoading(false);
    }
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  if (editMode) {
    return (
      <AssessmentForm
        patient={patient}
        doctor={doctor}
        assessment={assessment}
        onBack={() => setEditMode(false)}
        onSuccess={() => { loadSummary(); setEditMode(false); }}
      />
    );
  }

  const getStatusColor = (status) => {
    const colors = {
      'intact': '#10b981',
      'mild': '#f59e0b',
      'moderate': '#f59e0b',
      'severe': '#ef4444',
      'impaired': '#ef4444'
    };
    return colors[status] || '#6b7280';
  };

  return (
    <div className="assessment-view-container">
      <button className="btn-back" onClick={onBack}>← Back</button>

      <div className="view-header">
        <h1>{patient.name}</h1>
        <p>{new Date(assessment.date).toLocaleDateString()} - {new Date(assessment.date).toLocaleTimeString()}</p>
      </div>

      {/* FINAL SCORE CARD */}
      {summary && (
        <div className={`final-score-card badge-${summary.badge_color}`}>
          <div className="score-display">
            <div className="final-score-value">{summary.final_score}</div>
            <div className="max-score">/ 50</div>
          </div>
          <div className="badge-info">
            <p className="badge-text">{summary.badge}</p>
            <p className="timestamp">Assessed by: {doctor.name}</p>
          </div>
        </div>
      )}

      {loading ? (
        <p>Loading assessment summary...</p>
      ) : summary ? (
        <div className="assessment-details">
          {/* SENSORY SECTION */}
          <div className="detail-section">
            <div className="section-header" onClick={() => toggleSection('sensory')}>
              <h2>Sensory Assessment</h2>
              <span className="score">Total: {assessment.sensory_total}/3</span>
              <span className="toggle">{expandedSections.sensory ? '−' : '+'}</span>
            </div>
            {expandedSections.sensory && (
              <div className="section-content">
                {summary.sensory.map((item, idx) => (
                  <div key={idx} className="detail-item">
                    <span className="label">{item.label}</span>
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(item.status) }}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* COGNITION SECTION */}
          <div className="detail-section">
            <div className="section-header" onClick={() => toggleSection('cognition')}>
              <h2>Cognition Assessment</h2>
              <span className="score">Total: {assessment.cognition_total}/4</span>
              <span className="toggle">{expandedSections.cognition ? '−' : '+'}</span>
            </div>
            {expandedSections.cognition && (
              <div className="section-content">
                {summary.cognition.map((item, idx) => (
                  <div key={idx} className="detail-item">
                    <span className="label">{item.label}</span>
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(item.status) }}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* MOTOR SECTION */}
          <div className="detail-section">
            <div className="section-header" onClick={() => toggleSection('motor')}>
              <h2>Motor Access</h2>
              <span className="score">Total: {assessment.motor_total}/8</span>
              <span className="toggle">{expandedSections.motor ? '−' : '+'}</span>
            </div>
            {expandedSections.motor && (
              <div className="section-content">
                {summary.motor.map((item, idx) => (
                  <div key={idx} className="detail-item">
                    <span className="label">{item.label}</span>
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(item.status) }}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* LANGUAGE SECTION */}
          <div className="detail-section">
            <div className="section-header" onClick={() => toggleSection('language')}>
              <h2>Language</h2>
              <span className="score">Total: {assessment.language_total}/35</span>
              <span className="toggle">{expandedSections.language ? '−' : '+'}</span>
            </div>
            {expandedSections.language && (
              <div className="section-content">
                {summary.language.map((item, idx) => (
                  <div key={idx} className="detail-item">
                    <span className="label">{item.label}</span>
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(item.status) }}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RAW VALUES (for debugging/reference) */}
          <details className="raw-values">
            <summary>Raw Values (debugging)</summary>
            <div className="raw-content">
              <div>Vision: {assessment.vision}</div>
              <div>Comprehension: {assessment.comprehension}</div>
              <div>Mobility: {assessment.mobility}</div>
              <div>Verbal: {assessment.verbal}</div>
              <div>Non-verbal: {assessment.non_verbal}</div>
            </div>
          </details>
        </div>
      ) : null}

      {/* HISTORY */}
      {assessments.length > 1 && (
        <div className="history-section">
          <h3>Assessment History</h3>
          <div className="history-list">
            {assessments.map((a) => (
              <div 
                key={a.id}
                className={`history-item ${a.id === assessment.id ? 'active' : ''}`}
                onClick={() => onSelectAssessment(a)}
              >
                <span>{new Date(a.date).toLocaleDateString()}</span>
                <span className="score">{a.final_score}/50</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ACTIONS */}
      <div className="view-actions">
        <button className="btn-primary" onClick={() => setEditMode(true)}>
          Edit Assessment
        </button>
      </div>
    </div>
  );
}

export default AssessmentView;
