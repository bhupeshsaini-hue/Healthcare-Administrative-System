import React, { useState, useEffect } from 'react';
import GlassCard from '../components/GlassCard';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom'; 
import { getMyAppointments } from '../data/mockData';

const MyAppointments = () => {
  const { currentUser } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setLoading(true);
        if (currentUser) {
          const list = await getMyAppointments(currentUser.email, currentUser.uid);
          setAppointments(list);
        }
      } catch (err) {
        console.error('Error fetching appointments:', err);
      } finally {
        setLoading(false);
      }
    };
    if (currentUser) {
      fetchAppointments();
    }
  }, [currentUser]);

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ color: 'var(--color-primary-dark)', marginBottom: '2rem' }}>My Appointments</h1>
      
      {loading ? (
        <GlassCard style={{ padding: '2rem', textAlign: 'center' }}>
          <p>Loading appointments...</p>
        </GlassCard>
      ) : appointments.length === 0 ? (
        <GlassCard style={{ padding: '2rem', textAlign: 'center' }}>
          <p>You have no appointments booked.</p>
          <Link to="/appointments" className="btn btn-primary" style={{ marginTop: '1rem' }}>Book Now</Link>
        </GlassCard>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {appointments.map((appt, idx) => (
            <GlassCard key={appt.id || appt._id || idx} style={{ padding: '1.5rem' }}>
              <h3 style={{ margin: '0 0 1rem 0', color: 'var(--color-primary-dark)' }}>{appt.serviceName || appt.department}</h3>
              <p><strong>Doctor:</strong> {appt.doctorName || 'Any Available'}</p>
              <p><strong>Date:</strong> {appt.date}</p>
              <p><strong>Time:</strong> {appt.time}</p>
              <p><strong>Status:</strong> {appt.status}</p>
              <p>
                <strong>Payment:</strong> 
                <span style={{ 
                    background: appt.paymentStatus === 'paid' ? '#dcfce7' : '#fee2e2', 
                    color: appt.paymentStatus === 'paid' ? '#166534' : '#991b1b',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '4px',
                    fontSize: '0.85rem',
                    marginLeft: '0.5rem'
                  }}>
                    {appt.paymentStatus}
                </span>
              </p>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyAppointments;
