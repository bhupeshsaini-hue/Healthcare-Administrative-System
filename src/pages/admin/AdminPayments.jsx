import React, { useState, useEffect } from 'react';
import GlassCard from '../../components/GlassCard';
import { useAuth } from '../../context/AuthContext';
import { auth } from '../../firebase';

const AdminPayments = () => {
  const { currentUser } = useAuth();
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const token = await auth.currentUser?.getIdToken();
        const res = await fetch('http://localhost:5000/api/payments', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) setPayments(await res.json());
      } catch (err) {
        console.error(err);
      }
    };
    fetchPayments();
  }, [currentUser]);

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ color: 'var(--color-primary-dark)', marginBottom: '2rem' }}>Payments / Registration Fees</h1>
      <GlassCard style={{ padding: '2rem', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--color-primary-light)' }}>
              <th style={{ padding: '1rem' }}>User Name</th>
              <th style={{ padding: '1rem' }}>Email</th>
              <th style={{ padding: '1rem' }}>Amount</th>
              <th style={{ padding: '1rem' }}>Purpose</th>
              <th style={{ padding: '1rem' }}>Status</th>
              <th style={{ padding: '1rem' }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.map(p => (
              <tr key={p._id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                <td style={{ padding: '1rem' }}>{p.userId ? p.userId.name : 'N/A'}</td>
                <td style={{ padding: '1rem' }}>{p.userId ? p.userId.email : 'N/A'}</td>
                <td style={{ padding: '1rem' }}>{p.amount} INR</td>
                <td style={{ padding: '1rem' }}>{p.purpose}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ 
                    background: p.status === 'paid' ? '#dcfce7' : '#fee2e2', 
                    color: p.status === 'paid' ? '#166534' : '#991b1b',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '4px',
                    fontSize: '0.85rem'
                  }}>
                    {p.status}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>{new Date(p.paymentDate).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </div>
  );
};

export default AdminPayments;
