import React, { useState, useEffect } from 'react';
import { listPatients, createPatient } from './api';
import PatientDetail from './PatientDetail';
import './styles/PatientList.css';

function PatientList({ doctor }) {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: '', age: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      setLoading(true);
      const response = await listPatients();
      setPatients(response.data);
    } catch (err) {
      setError('Failed to load patients');
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePatient = async (e) => {
    e.preventDefault();
    try {
      await createPatient(formData.name, parseInt(formData.age));
      setFormData({ name: '', age: '' });
      setShowForm(false);
      await loadPatients();
    } catch (err) {
      setError('Failed to create patient');
    }
  };

  if (selectedPatient) {
    return (
      <PatientDetail 
        patient={selectedPatient} 
        doctor={doctor}
        onBack={() => setSelectedPatient(null)}
        onUpdate={loadPatients}
      />
    );
  }

  return (
    <div className="patient-list-container">
      <div className="header">
        <h1>Patients</h1>
        <button 
          className="btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ New Patient'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h3>Create New Patient</h3>
          <form onSubmit={handleCreatePatient}>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Age</label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({...formData, age: e.target.value})}
                required
              />
            </div>
            <button type="submit" className="btn-primary">Create</button>
          </form>
        </div>
      )}

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <p>Loading patients...</p>
      ) : (
        <div className="patients-grid">
          {patients.length === 0 ? (
            <p>No patients yet. Create one to get started.</p>
          ) : (
            patients.map(patient => (
              <div 
                key={patient.id} 
                className="patient-card"
                onClick={() => setSelectedPatient(patient)}
              >
                <h3>{patient.name}</h3>
                <p>Age: {patient.age}</p>
                <p className="details">Created: {new Date(patient.created_at).toLocaleDateString()}</p>
                <button className="btn-secondary">View Assessments</button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default PatientList;
