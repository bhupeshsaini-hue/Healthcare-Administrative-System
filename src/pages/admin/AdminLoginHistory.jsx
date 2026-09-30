import React, { useState, useEffect } from 'react';
import GlassCard from '../../components/GlassCard';
import { useAuth } from '../../context/AuthContext';
import { auth } from '../../firebase';

const AdminLoginHistory = () => {
  const { currentUser } = useAuth();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = await auth.currentUser?.getIdToken();
        const res = await fetch('http://localhost:5000/api/login-history', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) setHistory(await res.json());
      } catch (err) {
        console.error(err);
      }
    };
    fetchHistory();
  }, [currentUser]);

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ color: 'var(--color-primary-dark)', marginBottom: '2rem' }}>Login History</h1>
      <GlassCard style={{ padding: '2rem', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--color-primary-light)' }}>
              <th style={{ padding: '1rem' }}>Name</th>
              <th style={{ padding: '1rem' }}>Email</th>
              <th style={{ padding: '1rem' }}>Role</th>
              <th style={{ padding: '1rem' }}>Login Time</th>
            </tr>
          </thead>
          <tbody>
            {history.map(h => (
              <tr key={h._id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                <td style={{ padding: '1rem' }}>{h.name}</td>
                <td style={{ padding: '1rem' }}>{h.email}</td>
                <td style={{ padding: '1rem' }}>{h.role}</td>
                <td style={{ padding: '1rem' }}>{new Date(h.loginDate).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </div>
  );
};

export default AdminLoginHistory;
