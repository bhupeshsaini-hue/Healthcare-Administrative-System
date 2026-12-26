import React, { useState, useEffect } from 'react';
import GlassCard from '../../components/GlassCard';
import { useAuth } from '../../context/AuthContext';
import { getAdminStats } from '../../data/mockData';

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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const data = await getAdminStats();
        if (data) {
          setStats(data);
        }
      } catch (error) {
        console.error('Failed to fetch dashboard stats from Firebase', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [currentUser]);

  return (
    <div className="container" style={{ padding: '1.75rem 0' }}>
      <h1 style={{ color: 'var(--color-primary-dark)', marginBottom: '1.25rem', fontSize: '1.75rem' }}>Admin Dashboard</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.75rem' }}>
        <GlassCard style={{ padding: '1rem' }}>
          <h3 style={{ color: 'var(--color-text-light)', fontSize: '0.95rem', margin: '0 0 0.25rem 0' }}>Total Users</h3>
          <p style={{ fontSize: '1.8rem', color: 'var(--color-primary)', fontWeight: 'bold', margin: '0 0 0.25rem 0' }}>
            {loading ? '...' : stats.totalUsers}
          </p>
          <small style={{ color: 'var(--color-text-light)' }}>{stats.totalAdmins} Admin(s)</small>
        </GlassCard>
        <GlassCard style={{ padding: '1rem' }}>
          <h3 style={{ color: 'var(--color-text-light)', fontSize: '0.95rem', margin: '0 0 0.25rem 0' }}>Total Doctors</h3>
          <p style={{ fontSize: '1.8rem', color: 'var(--color-primary)', fontWeight: 'bold', margin: '0 0 0.25rem 0' }}>
            {loading ? '...' : stats.totalDoctors}
          </p>
          <small style={{ color: 'var(--color-text-light)' }}>Stored in Firebase</small>
        </GlassCard>
        <GlassCard style={{ padding: '1rem' }}>
          <h3 style={{ color: 'var(--color-text-light)', fontSize: '0.95rem', margin: '0 0 0.25rem 0' }}>Total Services</h3>
          <p style={{ fontSize: '1.8rem', color: 'var(--color-primary)', fontWeight: 'bold', margin: '0 0 0.25rem 0' }}>
            {loading ? '...' : stats.totalServices}
          </p>
          <small style={{ color: 'var(--color-text-light)' }}>Stored in Firebase</small>
        </GlassCard>
        <GlassCard style={{ padding: '1rem' }}>
          <h3 style={{ color: 'var(--color-text-light)', fontSize: '0.95rem', margin: '0 0 0.25rem 0' }}>Total Appointments</h3>
          <p style={{ fontSize: '1.8rem', color: 'var(--color-primary)', fontWeight: 'bold', margin: '0 0 0.25rem 0' }}>
            {loading ? '...' : stats.totalAppointments}
          </p>
          <small style={{ color: 'var(--color-text-light)' }}>Live Bookings</small>
        </GlassCard>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
        <GlassCard style={{ padding: '1.25rem' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Recent Appointments</h2>
          {stats.recentAppointments.length === 0 ? (
            <p style={{ color: 'var(--color-text-light)', fontSize: '14px', margin: 0 }}>No recent appointments.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {stats.recentAppointments.map((appt, idx) => (
                <li key={appt.id || appt._id || idx} style={{ borderBottom: '1px solid #e2e8f0', padding: '0.4rem 0', fontSize: '14.5px' }}>
                  <strong>{appt.patientName}</strong> - {appt.serviceName || appt.department} with {appt.doctorName || 'Any'}
                  <br/>
                  <small style={{ color: 'var(--color-text-light)' }}>{appt.date} at {appt.time} - <span style={{ color: 'var(--color-primary)', fontWeight: '600' }}>{appt.status}</span></small>
                </li>
              ))}
            </ul>
          )}
        </GlassCard>

        <GlassCard style={{ padding: '1.25rem' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Registered Users</h2>
          {stats.recentLogins.length === 0 ? (
            <p style={{ color: 'var(--color-text-light)', fontSize: '14px', margin: 0 }}>No users registered yet.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {stats.recentLogins.map((user, idx) => (
                <li key={user.id || user._id || idx} style={{ borderBottom: '1px solid #e2e8f0', padding: '0.4rem 0', fontSize: '14.5px' }}>
                  <strong>{user.name || user.email}</strong> ({user.role || 'user'})
                  <br/>
                  <small style={{ color: 'var(--color-text-light)' }}>{user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Recently joined'}</small>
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
