import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import { getDoctors } from '../data/mockData';

const Doctors = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getDoctors().then(setDoctors);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedDoctor(null);
    };
    if (selectedDoctor) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedDoctor]);

  const filteredDoctors = doctors.filter(doc => 
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    doc.spec.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <header style={{ background: 'var(--color-primary-dark)', color: 'white', padding: '120px 0 60px 0', textAlign: 'center' }}>
        <div className="container animate-on-scroll visible">
          <h1 style={{ color: 'white', marginBottom: '0.5rem' }}>Our Specialists</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)' }}>Meet the experts dedicated to your well-being.</p>
        </div>
      </header>

      <section className="container mt-3 mb-3">
        {/* Search Bar */}
        <div style={{ maxWidth: '600px', margin: '0 auto 3rem auto' }}>
          <div style={{ position: 'relative' }}>
            <input 
              type="text" 
              placeholder="Search Doctors by name or specialization" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-control"
              style={{ padding: '1rem 1.5rem', paddingRight: '3rem', borderRadius: '50px', boxShadow: 'var(--shadow-sm)', border: '1px solid rgba(0, 119, 182, 0.2)', width: '100%', fontSize: '1.1rem' }}
            />
            <div style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-primary)' }}>
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doc, index) => (
              <GlassCard animate delay={index * 0.1} key={index} className="text-center" style={{ padding: '2rem' }}>
                <img src={doc.image} alt={doc.name} style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', objectPosition: 'top', margin: '0 auto 1rem auto', boxShadow: 'var(--shadow-md)' }} />
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem', color: 'var(--color-primary-dark)' }}>{doc.name}</h3>
                <p style={{ color: 'var(--color-primary)', fontWeight: '500', marginBottom: '1rem' }}>{doc.spec}</p>
                <p>{doc.desc}</p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem', flexWrap: 'wrap' }}>
                  <button onClick={() => setSelectedDoctor(doc)} className="btn btn-outline">View Profile</button>
                  <Link to={`/appointments?department=${encodeURIComponent(doc.spec)}`} className="btn btn-primary">Book Appointment</Link>
                </div>
              </GlassCard>
            ))
          ) : (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--color-text-light)' }}>
              <h3>No doctors found matching "{searchTerm}"</h3>
              <p>Try searching for a different name or specialty (e.g. Cardiology, Pediatrics)</p>
            </div>
          )}
        </div>
      </section>

      {/* COMPACT DOCTOR PROFILE MODAL */}
      {selectedDoctor && (
        <div 
          onClick={() => setSelectedDoctor(null)}
          style={{
            position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
            backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999,
            padding: '1rem', animation: 'fadeIn 0.2s ease-out'
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'white', borderRadius: '24px', width: '100%', maxWidth: '750px',
              maxHeight: '90vh', overflowY: 'auto', position: 'relative',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
            }}
          >
            <button 
              onClick={() => setSelectedDoctor(null)}
              style={{
                position: 'absolute', top: '1rem', right: '1rem', background: '#f1f5f9',
                border: 'none', borderRadius: '50%', width: '36px', height: '36px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.2rem', cursor: 'pointer', color: '#64748b', zIndex: 10
              }}
            >
              &times;
            </button>

            <div style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'flex-start' }}>
                
                {/* Column 1: Photo */}
                <div style={{ flex: '0 0 auto', width: '200px', margin: '0 auto' }}>
                  <img 
                    src={selectedDoctor.image} 
                    alt={selectedDoctor.name} 
                    style={{ width: '200px', height: '200px', borderRadius: '20px', objectFit: 'cover', boxShadow: 'var(--shadow-md)' }} 
                  />
                </div>

                {/* Column 2: Details */}
                <div style={{ flex: '1 1 300px' }}>
                  <h2 style={{ fontSize: '2rem', color: 'var(--color-primary-dark)', margin: '0 0 0.5rem 0' }}>{selectedDoctor.name}</h2>
                  <div style={{ display: 'inline-block', background: 'var(--color-primary)', color: 'white', padding: '0.3rem 1rem', borderRadius: '50px', fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                    {selectedDoctor.spec}
                  </div>
                  <p style={{ color: 'var(--color-text)', fontSize: '1.05rem', fontStyle: 'italic', marginBottom: '1.5rem' }}>
                    "{selectedDoctor.desc}"
                  </p>

                  <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Experience</div>
                      <div style={{ fontSize: '1.2rem', color: 'var(--color-primary-dark)', fontWeight: 'bold' }}>{selectedDoctor.experience || '10+ Years'}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Patients Treated</div>
                      <div style={{ fontSize: '1.2rem', color: 'var(--color-primary-dark)', fontWeight: 'bold' }}>{selectedDoctor.patientsTreated || '5,000+'}</div>
                    </div>
                  </div>

                  <div style={{ marginBottom: '1rem' }}>
                    <h4 style={{ color: 'var(--color-primary-dark)', margin: '0 0 0.5rem 0' }}>Education & Training</h4>
                    <p style={{ margin: 0, color: 'var(--color-text)', fontSize: '0.95rem' }}>{selectedDoctor.education || 'MBBS, MD - Specialized Training'}</p>
                  </div>

                  <div style={{ marginBottom: '2rem' }}>
                    <h4 style={{ color: 'var(--color-primary-dark)', margin: '0 0 0.5rem 0' }}>Medical Achievements</h4>
                    <p style={{ margin: 0, color: 'var(--color-text)', fontSize: '0.95rem' }}>{selectedDoctor.achievements || 'Recognized for Excellence in Medical Practice'}</p>
                  </div>

                  <button 
                    onClick={() => {
                      setSelectedDoctor(null);
                      navigate(`/appointments?department=${encodeURIComponent(selectedDoctor.spec)}`);
                    }}
                    className="btn btn-primary" 
                    style={{ width: '100%', padding: '0.75rem', fontSize: '1.1rem' }}
                  >
                    Book Appointment Now
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Doctors;

