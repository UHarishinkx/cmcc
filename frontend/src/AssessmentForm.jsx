import React, { useState, useEffect } from 'react';
import { createAssessment, updateAssessment } from './api';
import './styles/AssessmentForm.css';

function AssessmentForm({ patient, doctor, onBack, onSuccess, assessment = null }) {
  const [formData, setFormData] = useState({
    // Sensory
    vision: 1,
    tactile: 1,
    audition: 1,
    // Cognition
    place: 1,
    person: 1,
    time: 1,
    attention: 1,
    short_term: 1,
    long_term: 1,
    // Motor
    mobility: 'Ambulant',
    upper_limb: 1,
    lower_limb: 1,
    fine_motor: 1,
    // Language
    comprehension: 10,
    verbal: 2,
    non_verbal: 12,
  });

  const [totals, setTotals] = useState({
    sensory: 0,
    cognition: 0,
    motor: 0,
    language: 0,
    final: 0
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (assessment) {
      setFormData({
        vision: assessment.vision,
        tactile: assessment.tactile,
        audition: assessment.audition,
        place: assessment.place,
        person: assessment.person,
        time: assessment.time,
        attention: assessment.attention,
        short_term: assessment.short_term,
        long_term: assessment.long_term,
        mobility: assessment.mobility,
        upper_limb: assessment.upper_limb,
        lower_limb: assessment.lower_limb,
        fine_motor: assessment.fine_motor,
        comprehension: assessment.comprehension,
        verbal: assessment.verbal,
        non_verbal: assessment.non_verbal,
      });
    }
  }, [assessment]);

  useEffect(() => {
    calculateTotals();
  }, [formData]);

  const calculateTotals = () => {
    // Sensory
    const sensory = formData.vision + formData.tactile + formData.audition;

    // Cognition
    const orientation = Math.min(
      Math.max(formData.place + formData.person + formData.time, 0),
      1
    );
    const memory = Math.min(
      Math.max(formData.short_term + formData.long_term, 0),
      1
    );
    const cognition = orientation + formData.attention + memory;

    // Motor
    const mobilityScore = { 'Ambulant': 2, 'Wheelchair': 1, 'Bed': 0 }[formData.mobility] || 0;
    const motor = mobilityScore + formData.upper_limb + formData.lower_limb + formData.fine_motor;

    // Language
    let language;
    if (formData.comprehension === 0) {
      language = 0;
    } else if (formData.comprehension <= 3) {
      const verbScaled = Math.min(formData.verbal, 1);
      const nvScaled = Math.min(formData.non_verbal, 6);
      language = 5 + verbScaled + nvScaled;
    } else if (formData.comprehension <= 6) {
      language = 15 + formData.verbal + formData.non_verbal;
    } else {
      language = 25 + formData.verbal + formData.non_verbal;
    }

    const final = sensory + cognition + motor + language;

    setTotals({ sensory, cognition, motor, language, final });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;
    
    if (name in formData && typeof formData[name] === 'number') {
      newValue = parseInt(value);
    }

    setFormData(prev => ({ ...prev, [name]: newValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = {
        patient_id: patient.id,
        doctor_id: doctor.doctor_id,
        ...formData
      };

      if (assessment) {
        await updateAssessment(assessment.id, data);
      } else {
        await createAssessment(data);
      }

      onSuccess?.();
    } catch (err) {
      setError('Failed to save assessment');
    } finally {
      setLoading(false);
    }
  };

  const getBadge = () => {
    if (totals.final >= 40) return { text: 'Normal', color: 'green' };
    if (totals.final >= 25) return { text: 'Moderate', color: 'yellow' };
    return { text: 'Severe', color: 'red' };
  };

  const badge = getBadge();

  return (
    <div className="assessment-form-container">
      <button className="btn-back" onClick={onBack}>← Back</button>

      <div className="form-header">
        <h1>{patient.name} - Assessment</h1>
        <p className="subtitle">Doctor: {doctor.name}</p>
      </div>

      <form onSubmit={handleSubmit} className="assessment-form">
        {/* SENSORY SECTION */}
        <div className="form-section">
          <h2>Sensory Assessment</h2>
          <p className="section-total">Total: {totals.sensory}/3</p>

          <div className="form-group">
            <label>Vision</label>
            <select name="vision" value={formData.vision} onChange={handleInputChange}>
              <option value={1}>Intact</option>
              <option value={0}>Impaired</option>
            </select>
          </div>

          <div className="form-group">
            <label>Tactile</label>
            <select name="tactile" value={formData.tactile} onChange={handleInputChange}>
              <option value={1}>Intact</option>
              <option value={0}>Impaired</option>
            </select>
          </div>

          <div className="form-group">
            <label>Audition</label>
            <select name="audition" value={formData.audition} onChange={handleInputChange}>
              <option value={1}>Intact</option>
              <option value={0}>Impaired</option>
            </select>
          </div>
        </div>

        {/* COGNITION SECTION */}
        <div className="form-section">
          <h2>Cognition Assessment</h2>
          <p className="section-total">Total: {totals.cognition}/4</p>

          <h4>Orientation</h4>
          <div className="form-group">
            <label>Place</label>
            <select name="place" value={formData.place} onChange={handleInputChange}>
              <option value={1}>Oriented</option>
              <option value={0}>Not oriented</option>
            </select>
          </div>

          <div className="form-group">
            <label>Person</label>
            <select name="person" value={formData.person} onChange={handleInputChange}>
              <option value={1}>Oriented</option>
              <option value={0}>Not oriented</option>
            </select>
          </div>

          <div className="form-group">
            <label>Time</label>
            <select name="time" value={formData.time} onChange={handleInputChange}>
              <option value={1}>Oriented</option>
              <option value={0}>Not oriented</option>
            </select>
          </div>

          <h4>Other</h4>
          <div className="form-group">
            <label>Attention</label>
            <select name="attention" value={formData.attention} onChange={handleInputChange}>
              <option value={1}>Intact</option>
              <option value={0}>Impaired</option>
            </select>
          </div>

          <h4>Memory</h4>
          <div className="form-group">
            <label>Short-term</label>
            <select name="short_term" value={formData.short_term} onChange={handleInputChange}>
              <option value={1}>Intact</option>
              <option value={0}>Impaired</option>
            </select>
          </div>

          <div className="form-group">
            <label>Long-term</label>
            <select name="long_term" value={formData.long_term} onChange={handleInputChange}>
              <option value={1}>Intact</option>
              <option value={0}>Impaired</option>
            </select>
          </div>
        </div>

        {/* MOTOR SECTION */}
        <div className="form-section">
          <h2>Motor Access</h2>
          <p className="section-total">Total: {totals.motor}/8</p>

          <div className="form-group">
            <label>Mobility</label>
            <select name="mobility" value={formData.mobility} onChange={handleInputChange}>
              <option value="Ambulant">Ambulant (independent)</option>
              <option value="Wheelchair">Wheelchair dependent</option>
              <option value="Bed">Bed bound</option>
            </select>
          </div>

          <div className="form-group">
            <label>Upper Limb</label>
            <select name="upper_limb" value={formData.upper_limb} onChange={handleInputChange}>
              <option value={1}>Functional</option>
              <option value={0}>Limited</option>
            </select>
          </div>

          <div className="form-group">
            <label>Lower Limb</label>
            <select name="lower_limb" value={formData.lower_limb} onChange={handleInputChange}>
              <option value={1}>Functional</option>
              <option value={0}>Limited</option>
            </select>
          </div>

          <div className="form-group">
            <label>Fine Motor</label>
            <select name="fine_motor" value={formData.fine_motor} onChange={handleInputChange}>
              <option value={1}>Functional</option>
              <option value={0}>Limited</option>
            </select>
          </div>
        </div>

        {/* LANGUAGE SECTION */}
        <div className="form-section">
          <h2>Language</h2>
          <p className="section-total">Total: {totals.language}/35</p>

          <div className="form-group">
            <label>Comprehension (0-10)</label>
            <input 
              type="number" 
              name="comprehension" 
              value={formData.comprehension}
              onChange={handleInputChange}
              min="0"
              max="10"
            />
          </div>

          <div className="form-group">
            <label>Verbal (0-2)</label>
            <input 
              type="number" 
              name="verbal" 
              value={formData.verbal}
              onChange={handleInputChange}
              min="0"
              max="2"
            />
          </div>

          <div className="form-group">
            <label>Non-verbal (0-12)</label>
            <input 
              type="number" 
              name="non_verbal" 
              value={formData.non_verbal}
              onChange={handleInputChange}
              min="0"
              max="12"
            />
          </div>
        </div>

        {/* TOTALS SUMMARY */}
        <div className="totals-summary">
          <div className="score-box">
            <h3>Final Score</h3>
            <div className={`final-score badge-${badge.color}`}>
              {totals.final}/50
            </div>
            <p className="badge-text">{badge.text}</p>
          </div>

          <div className="section-breakdown">
            <div className="breakdown-item">Sensory: {totals.sensory}/3</div>
            <div className="breakdown-item">Cognition: {totals.cognition}/4</div>
            <div className="breakdown-item">Motor: {totals.motor}/8</div>
            <div className="breakdown-item">Language: {totals.language}/35</div>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Saving...' : assessment ? 'Update Assessment' : 'Create Assessment'}
          </button>
          <button type="button" className="btn-secondary" onClick={onBack}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AssessmentForm;
