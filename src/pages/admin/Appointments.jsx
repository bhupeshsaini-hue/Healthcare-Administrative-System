import React, { useState, useEffect } from 'react';
import GlassCard from '../../components/GlassCard';
import { getDoctorAppointments, getServiceAppointments } from '../../data/mockData';

const AdminAppointments = () => {
  const [activeTab, setActiveTab] = useState('doctor');
  const [docApps, setDocApps] = useState([]);
  const [srvApps, setSrvApps] = useState([]);

  useEffect(() => {
    setDocApps(getDoctorAppointments());
    setSrvApps(getServiceAppointments());
  }, []);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Completed': return '#10b981';
      case 'Scheduled': return '#3b82f6';
      case 'Pending': return '#f59e0b';
      case 'Cancelled': return '#ef4444';
      default: return 'var(--color-text)';
    }
  };

  const renderTable = (apps, type) => (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid var(--color-primary-light)' }}>
            <th style={{ padding: '1rem', color: 'var(--color-primary-dark)' }}>Patient Name</th>
            <th style={{ padding: '1rem', color: 'var(--color-primary-dark)' }}>{type === 'doctor' ? 'Doctor' : 'Service'}</th>
            <th style={{ padding: '1rem', color: 'var(--color-primary-dark)' }}>Date</th>
            <th style={{ padding: '1rem', color: 'var(--color-primary-dark)' }}>Time</th>
            <th style={{ padding: '1rem', color: 'var(--color-primary-dark)' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {apps.map((app, idx) => (
            <tr key={idx} style={{ borderBottom: '1px solid #e2e8f0' }}>
              <td style={{ padding: '1rem', fontWeight: '500' }}>{app.patientName}</td>
              <td style={{ padding: '1rem', color: 'var(--color-text)' }}>{app.assignedTo}</td>
              <td style={{ padding: '1rem', color: 'var(--color-text)' }}>{app.date}</td>
              <td style={{ padding: '1rem', color: 'var(--color-text)' }}>{app.time}</td>
              <td style={{ padding: '1rem', fontWeight: '500', color: getStatusColor(app.status) }}>{app.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ color: 'var(--color-primary-dark)', marginBottom: '2rem' }}>All Appointments</h1>
      
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <button 
          onClick={() => setActiveTab('doctor')} 
          className={activeTab === 'doctor' ? "btn btn-primary" : "btn btn-outline"}
        >
          Doctor Appointments ({docApps.length})
        </button>
        <button 
          onClick={() => setActiveTab('service')} 
          className={activeTab === 'service' ? "btn btn-primary" : "btn btn-outline"}
        >
          Service Appointments ({srvApps.length})
        </button>
      </div>

      <GlassCard style={{ padding: '2rem' }}>
        {activeTab === 'doctor' ? renderTable(docApps, 'doctor') : renderTable(srvApps, 'service')}
      </GlassCard>
    </div>
  );
};

export default AdminAppointments;
