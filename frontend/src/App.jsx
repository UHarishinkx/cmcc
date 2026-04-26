import React, { useEffect } from 'react';
import PatientList from './PatientList';
import Login from './Login';
import { initSampleData } from './api';
import './styles/App.css';

function App() {
  const [doctor, setDoctor] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    // Check if doctor is already logged in
    const savedDoctor = localStorage.getItem('doctor');
    if (savedDoctor) {
      setDoctor(JSON.parse(savedDoctor));
    }
    
    // Initialize sample data on first load
    initSampleData().catch(err => console.log('Sample data already initialized'));
    
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('doctor');
    setDoctor(null);
  };

  if (loading) {
    return <div className="app">Loading...</div>;
  }

  if (!doctor) {
    return <Login onLoginSuccess={setDoctor} />;
  }

  return (
    <div className="app">
      <div className="navbar">
        <div className="nav-brand">
          <h1>Hospital Patient Assessment</h1>
        </div>
        <div className="nav-user">
          <span>{doctor.name}</span>
          <button className="btn-logout" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <main>
        <PatientList doctor={doctor} />
      </main>
    </div>
  );
}

export default App;
