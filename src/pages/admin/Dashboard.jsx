import React, { useState, useEffect } from 'react';
import GlassCard from '../../components/GlassCard';
import { getDoctors, getServices, getDoctorAppointments, getServiceAppointments } from '../../data/mockData';

const Dashboard = () => {
  const [docCount, setDocCount] = useState(0);
  const [srvCount, setSrvCount] = useState(0);
  const [appCount, setAppCount] = useState(0);

  useEffect(() => {
    setDocCount(getDoctors().length);
    setSrvCount(getServices().length);
    setAppCount(getDoctorAppointments().length + getServiceAppointments().length);
  }, []);

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ color: 'var(--color-primary-dark)', marginBottom: '2rem' }}>Admin Dashboard</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        <GlassCard>
          <h3 style={{ color: 'var(--color-text-light)' }}>Total Doctors</h3>
          <p style={{ fontSize: '2.5rem', color: 'var(--color-primary)', margin: 0 }}>{docCount}</p>
        </GlassCard>
        <GlassCard>
          <h3 style={{ color: 'var(--color-text-light)' }}>Total Services</h3>
          <p style={{ fontSize: '2.5rem', color: 'var(--color-primary)', margin: 0 }}>{srvCount}</p>
        </GlassCard>
        <GlassCard>
          <h3 style={{ color: 'var(--color-text-light)' }}>Appointments Today</h3>
          <p style={{ fontSize: '2.5rem', color: 'var(--color-primary)', margin: 0 }}>{appCount}</p>
        </GlassCard>
        <GlassCard>
          <h3 style={{ color: 'var(--color-text-light)' }}>Pending Requests</h3>
          <p style={{ fontSize: '2.5rem', color: '#ef4444', margin: 0 }}>5</p>
        </GlassCard>
      </div>

      <GlassCard>
        <h2>Recent Activity</h2>
        <p style={{ color: 'var(--color-text-light)' }}>System overview and recent logs will appear here.</p>
      </GlassCard>
    </div>
  );
};

export default Dashboard;
