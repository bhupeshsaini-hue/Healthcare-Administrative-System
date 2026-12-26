import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getDoctorById } from '../data/mockData';
import GlassCard from '../components/GlassCard';

const DoctorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        setLoading(true);
        const data = await getDoctorById(id);
        if (data && data._id) {
          setDoctor(data);
        } else {
          setError('Doctor not found');
        }
      } catch (err) {
        console.error('Error fetching doctor:', err);
        setError('Failed to load doctor profile');
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [id]);

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: '1.2rem', color: 'var(--color-text)' }}>Loading Profile...</div>
      </div>
    );
  }

  if (error || !doctor) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
        <h2 style={{ color: 'var(--color-primary-dark)' }}>{error || 'Doctor not found'}</h2>
        <button onClick={() => navigate('/doctors')} className="btn btn-outline">Back to Doctors</button>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--color-bg-light)', minHeight: 'calc(100vh - 80px)', padding: '2.5rem 1rem' }}>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        {/* Back Button */}
        <button 
          onClick={() => navigate('/doctors')} 
          style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '18px', fontWeight: 'bold' }}
        >
          &larr; Back to all doctors
        </button>

        <GlassCard animate style={{ padding: '2.5rem 2rem', borderRadius: '20px' }}>
          
          {/* Header Section */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', borderBottom: '1px solid var(--color-border)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '140px', height: '140px', borderRadius: '50%', overflow: 'hidden', border: '4px solid white', boxShadow: 'var(--shadow-md)', marginBottom: '1.25rem' }}>
              <img 
                src={doctor.image || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200'} 
                alt={doctor.name} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>
            
            <h1 style={{ fontSize: '1.8rem', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>{doctor.name}</h1>
            
            <div style={{ background: 'var(--color-primary)', color: 'white', padding: '0.35rem 1.1rem', borderRadius: '999px', fontSize: '17px', fontWeight: 'bold', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '1rem' }}>
              {doctor.spec}
            </div>

            <p style={{ fontSize: '19px', color: 'var(--color-text-light)', maxWidth: '600px', fontStyle: 'italic', lineHeight: '1.6' }}>
              "{doctor.desc || 'Committed to providing compassionate and comprehensive medical care.'}"
            </p>
          </div>

          {/* Stats Section */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div style={{ background: 'rgba(0, 119, 182, 0.05)', padding: '1.5rem', borderRadius: '16px', textAlign: 'center', border: '1px solid rgba(0, 119, 182, 0.1)' }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text)', textTransform: 'uppercase', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '0.5rem' }}>Experience</div>
              <div style={{ fontSize: '2rem', color: 'var(--color-primary-dark)', fontWeight: 'bold' }}>{doctor.experience || '10+ Years'}</div>
            </div>
            <div style={{ background: 'rgba(0, 119, 182, 0.05)', padding: '1.5rem', borderRadius: '16px', textAlign: 'center', border: '1px solid rgba(0, 119, 182, 0.1)' }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text)', textTransform: 'uppercase', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '0.5rem' }}>Patients Treated</div>
              <div style={{ fontSize: '2rem', color: 'var(--color-primary-dark)', fontWeight: 'bold' }}>{doctor.patientsTreated || '5,000+'}</div>
            </div>
          </div>

          {/* Details Section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '3rem' }}>
            
            <div>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--color-primary-dark)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: 'var(--color-primary)' }}>■</span> Education & Training
              </h3>
              <ul style={{ listStyleType: 'none', padding: 0, margin: 0, color: 'var(--color-text)', lineHeight: '1.8' }}>
                {(doctor.education || 'MBBS, MD').split(',').map((item, idx) => (
                  <li key={idx} style={{ paddingLeft: '1.5rem', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, top: '8px', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-border)' }}></span>
                    {item.trim()}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--color-primary-dark)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: 'var(--color-primary)' }}>■</span> Medical Achievements
              </h3>
              <ul style={{ listStyleType: 'none', padding: 0, margin: 0, color: 'var(--color-text)', lineHeight: '1.8' }}>
                {(doctor.achievements || 'Excellence in Medical Practice, Multiple Publications').split(',').map((item, idx) => (
                  <li key={idx} style={{ paddingLeft: '1.5rem', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, top: '8px', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-border)' }}></span>
                    {item.trim()}
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* CTA */}
          <div style={{ textAlign: 'center' }}>
            <Link 
              to={`/appointments?department=${encodeURIComponent(doctor.spec)}`} 
              className="btn btn-primary" 
              style={{ padding: '1rem 3rem', fontSize: '1.1rem', borderRadius: '999px', boxShadow: 'var(--shadow-md)' }}
            >
              Book Appointment Now
            </Link>
          </div>

        </GlassCard>
      </div>
    </div>
  );
};

export default DoctorProfile;
