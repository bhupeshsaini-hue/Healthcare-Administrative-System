import React, { useState, useEffect } from 'react';
import GlassCard from '../../components/GlassCard';
import { useAuth } from '../../context/AuthContext';
import { auth } from '../../firebase';

const Dashboard = () => {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAdmins: 0,
    totalDoctors: 0,
    totalServices: 0,
    totalAppointments: 0,
    paidUsers: 0,
    recentAppointments: [],
    recentLogins: []
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = await auth.currentUser?.getIdToken();
        const res = await fetch('http://localhost:5000/api/admin/stats', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (error) {
        console.error('Failed to fetch dashboard stats', error);
      }
    };
    fetchStats();
  }, [currentUser]);

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ color: 'var(--color-primary-dark)', marginBottom: '2rem' }}>Admin Dashboard</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        <GlassCard>
          <h3 style={{ color: 'var(--color-text-light)', fontSize: '1.2rem' }}>Total Users</h3>
          <p style={{ fontSize: '2.5rem', color: 'var(--color-primary)', margin: 0 }}>{stats.totalUsers}</p>
          <small style={{ color: 'var(--color-text-light)' }}>{stats.paidUsers} Paid</small>
        </GlassCard>
        <GlassCard>
          <h3 style={{ color: 'var(--color-text-light)', fontSize: '1.2rem' }}>Total Doctors</h3>
          <p style={{ fontSize: '2.5rem', color: 'var(--color-primary)', margin: 0 }}>{stats.totalDoctors}</p>
        </GlassCard>
        <GlassCard>
          <h3 style={{ color: 'var(--color-text-light)', fontSize: '1.2rem' }}>Total Services</h3>
          <p style={{ fontSize: '2.5rem', color: 'var(--color-primary)', margin: 0 }}>{stats.totalServices}</p>
        </GlassCard>
        <GlassCard>
          <h3 style={{ color: 'var(--color-text-light)', fontSize: '1.2rem' }}>Total Appointments</h3>
          <p style={{ fontSize: '2.5rem', color: 'var(--color-primary)', margin: 0 }}>{stats.totalAppointments}</p>
        </GlassCard>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <GlassCard>
          <h2>Recent Appointments</h2>
          {stats.recentAppointments.length === 0 ? (
            <p style={{ color: 'var(--color-text-light)' }}>No recent appointments.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {stats.recentAppointments.map(appt => (
                <li key={appt._id} style={{ borderBottom: '1px solid #e2e8f0', padding: '0.5rem 0' }}>
                  <strong>{appt.patientName}</strong> - {appt.serviceName || appt.department} with {appt.doctorName || 'Any'}
                  <br/>
                  <small>{appt.date} at {appt.time} - {appt.status}</small>
                </li>
              ))}
            </ul>
          )}
        </GlassCard>

        <GlassCard>
          <h2>Recent Logins</h2>
          {stats.recentLogins.length === 0 ? (
            <p style={{ color: 'var(--color-text-light)' }}>No recent logins.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {stats.recentLogins.map(login => (
                <li key={login._id} style={{ borderBottom: '1px solid #e2e8f0', padding: '0.5rem 0' }}>
                  <strong>{login.name || login.email}</strong> ({login.role})
                  <br/>
                  <small>{new Date(login.loginDate).toLocaleString()}</small>
                </li>
              ))}
            </ul>
          )}
        </GlassCard>
      </div>
    </div>
  );
};

export default Dashboard;
