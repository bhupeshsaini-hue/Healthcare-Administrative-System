import React from 'react';
import GlassCard from '../../components/GlassCard';
import { auth } from '../../firebase';

const AdminReports = () => {
  const downloadReport = async (endpoint, filename) => {
    try {
      const token = await auth.currentUser?.getIdToken();
      const res = await fetch(`http://localhost:5000/api/reports/${endpoint}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Failed to download report');
      
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert('Error downloading report.');
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ color: 'var(--color-primary-dark)', marginBottom: '2rem' }}>CSV Reports Export</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        
        <GlassCard style={{ padding: '2rem', textAlign: 'center' }}>
          <h3>Users / Patients</h3>
          <p style={{ color: 'var(--color-text-light)', marginBottom: '1.5rem' }}>List of all registered users and their details.</p>
          <button onClick={() => downloadReport('users', 'users.csv')} className="btn btn-primary">Download CSV</button>
        </GlassCard>

        <GlassCard style={{ padding: '2rem', textAlign: 'center' }}>
          <h3>Appointments</h3>
          <p style={{ color: 'var(--color-text-light)', marginBottom: '1.5rem' }}>Full history of all medical appointments.</p>
          <button onClick={() => downloadReport('appointments', 'appointments.csv')} className="btn btn-primary">Download CSV</button>
        </GlassCard>

        <GlassCard style={{ padding: '2rem', textAlign: 'center' }}>
          <h3>Doctors</h3>
          <p style={{ color: 'var(--color-text-light)', marginBottom: '1.5rem' }}>List of all doctors in the platform.</p>
          <button onClick={() => downloadReport('doctors', 'doctors.csv')} className="btn btn-primary">Download CSV</button>
        </GlassCard>

        <GlassCard style={{ padding: '2rem', textAlign: 'center' }}>
          <h3>Services</h3>
          <p style={{ color: 'var(--color-text-light)', marginBottom: '1.5rem' }}>List of all available medical services.</p>
          <button onClick={() => downloadReport('services', 'services.csv')} className="btn btn-primary">Download CSV</button>
        </GlassCard>

        <GlassCard style={{ padding: '2rem', textAlign: 'center' }}>
          <h3>Login History</h3>
          <p style={{ color: 'var(--color-text-light)', marginBottom: '1.5rem' }}>Export the login history for all users and admins.</p>
          <button onClick={() => downloadReport('login-history', 'login_history.csv')} className="btn btn-primary">Download CSV</button>
        </GlassCard>

        <GlassCard style={{ padding: '2rem', textAlign: 'center' }}>
          <h3>Registration & Payments</h3>
          <p style={{ color: 'var(--color-text-light)', marginBottom: '1.5rem' }}>Export all payment records including registration fees.</p>
          <button onClick={() => downloadReport('payments', 'payments.csv')} className="btn btn-primary">Download CSV</button>
        </GlassCard>

      </div>
    </div>
  );
};

export default AdminReports;
