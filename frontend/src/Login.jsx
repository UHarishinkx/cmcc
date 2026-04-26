import React, { useState } from 'react';
import { login as apiLogin } from './api';
import './styles/Login.css';

function Login({ onLoginSuccess }) {
  const [doctor_id, setDoctorId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await apiLogin(doctor_id);
      localStorage.setItem('doctor', JSON.stringify(response.data));
      onLoginSuccess(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Hospital Patient Assessment</h1>
        <p className="subtitle">Doctor Login</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="doctor_id">Doctor ID</label>
            <input
              id="doctor_id"
              type="text"
              value={doctor_id}
              onChange={(e) => setDoctorId(e.target.value)}
              placeholder="e.g., DOC001"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="hint">
          <p>Demo credentials: DOC001 or DOC002</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
