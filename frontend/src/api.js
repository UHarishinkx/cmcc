import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Authentication
export const login = (doctor_id) => api.post('/login', { doctor_id });
export const logout = (doctor_id) => api.post('/logout', { doctor_id });

// Patients
export const createPatient = (name, age) => 
  api.post('/patients', { name, age });
export const listPatients = () => api.get('/patients');
export const getPatient = (patient_id) => 
  api.get(`/patients/${patient_id}`);

// Assessments
export const createAssessment = (assessmentData) => 
  api.post('/assessment', assessmentData);
export const getAssessments = (patient_id) => 
  api.get(`/assessment/${patient_id}`);
export const getAssessmentSummary = (assessment_id) => 
  api.get(`/assessment/${assessment_id}/summary`);
export const updateAssessment = (assessment_id, assessmentData) => 
  api.put(`/assessment/${assessment_id}`, assessmentData);

// Init data
export const initSampleData = () => 
  api.post('/init-data');

export default api;
