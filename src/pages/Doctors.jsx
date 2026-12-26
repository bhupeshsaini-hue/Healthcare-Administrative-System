import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import { getDoctors } from '../data/mockData';

const Doctors = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    getDoctors()
      .then(data => setDoctors(data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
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
    doc.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    doc.spec?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <header style={{ background: 'var(--color-primary-dark)', color: 'white', padding: '2.5rem 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '2rem' }}>Our Specialists</h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '20px', margin: 0 }}>Meet the experts dedicated to your well-being.</p>
        </div>
      </header>

      <section style={{ padding: '2.5rem 0' }}>
        <div className="container">
          {/* Search Bar */}
          <div style={{ maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
            <div style={{ position: 'relative' }}>
              <input 
                type="text" 
                placeholder="Search Doctors by name or specialization" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-control"
                style={{ padding: '0.75rem 1.25rem', paddingRight: '3rem', borderRadius: '50px', width: '100%' }}
              />
              <div style={{ position: 'absolute', right: '18px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-primary)', display: 'flex' }}>
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              </div>
            </div>
          </div>

          {loading ? (
            <p style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-light)' }}>Loading doctors from Firebase...</p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.75rem' }}>
              {filteredDoctors.length > 0 ? (
                filteredDoctors.map((doc, index) => (
                  <GlassCard key={doc.id || doc._id || index} className="text-center" style={{ padding: '1.75rem' }}>
                    <img 
                      src={doc.image} 
                      alt={doc.name} 
                      style={{ 
                        width: '130px', 
                        height: '130px', 
                        borderRadius: '50%', 
                        objectFit: 'cover', 
                        objectPosition: 'top', 
                        margin: '0 auto 1rem auto', 
                        boxShadow: 'var(--shadow-md)',
                        border: '3px solid white'
                      }} 
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200'; }}
                    />
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem', color: 'var(--color-primary-dark)' }}>{doc.name}</h3>
                    <p style={{ color: 'var(--color-primary)', fontWeight: '600', marginBottom: '0.75rem', fontSize: '15px' }}>{doc.spec}</p>
                    <p style={{ fontSize: '14px', lineHeight: '1.5', minHeight: '48px', color: 'var(--color-text-light)' }}>{doc.desc}</p>
                    <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', marginTop: '1.25rem', flexWrap: 'wrap' }}>
                      <button onClick={() => setSelectedDoctor(doc)} className="btn btn-outline" style={{ fontSize: '14px', padding: '0.45rem 1rem' }}>View Profile</button>
                      <Link to={`/appointments?department=${encodeURIComponent(doc.spec)}&doctor=${encodeURIComponent(doc.name)}`} className="btn btn-primary" style={{ fontSize: '14px', padding: '0.45rem 1rem' }}>Book Now</Link>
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
          )}
        </div>
      </section>

      {/* COMPACT DOCTOR PROFILE MODAL */}
      {selectedDoctor && (
        <div 
          onClick={() => setSelectedDoctor(null)}
          style={{
            position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
            backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999,
            padding: '1rem'
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'white', borderRadius: '20px', width: '100%', maxWidth: '700px',
              maxHeight: '90vh', overflowY: 'auto', position: 'relative',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', padding: '2rem'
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

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'flex-start' }}>
              {/* Photo */}
              <div style={{ flex: '0 0 auto', width: '160px', margin: '0 auto' }}>
                <img 
                  src={selectedDoctor.image} 
                  alt={selectedDoctor.name} 
                  style={{ width: '160px', height: '160px', borderRadius: '16px', objectFit: 'cover', boxShadow: 'var(--shadow-md)' }} 
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200'; }}
                />
              </div>

              {/* Details */}
              <div style={{ flex: '1 1 300px' }}>
                <h2 style={{ fontSize: '1.6rem', color: 'var(--color-primary-dark)', margin: '0 0 0.5rem 0' }}>{selectedDoctor.name}</h2>
                <div style={{ display: 'inline-block', background: 'var(--color-primary)', color: 'white', padding: '0.25rem 0.85rem', borderRadius: '50px', fontSize: '17px', fontWeight: 'bold', marginBottom: '0.75rem' }}>
                  {selectedDoctor.spec}
                </div>
                <p style={{ color: 'var(--color-text-light)', fontSize: '19px', fontStyle: 'italic', marginBottom: '1rem' }}>
                  "{selectedDoctor.desc}"
                </p>

                <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1rem' }}>
                  <div>
                    <div style={{ fontSize: '15px', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Experience</div>
                    <div style={{ fontSize: '1.1rem', color: 'var(--color-primary-dark)', fontWeight: 'bold' }}>{selectedDoctor.experience || '10+ Years'}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '15px', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Patients Treated</div>
                    <div style={{ fontSize: '1.1rem', color: 'var(--color-primary-dark)', fontWeight: 'bold' }}>{selectedDoctor.patientsTreated || '5,000+'}</div>
                  </div>
                </div>

                <div style={{ marginBottom: '0.75rem' }}>
                  <h4 style={{ color: 'var(--color-primary-dark)', margin: '0 0 0.25rem 0', fontSize: '1.05rem' }}>Education & Training</h4>
                  <p style={{ margin: 0, color: 'var(--color-text-main)', fontSize: '18px' }}>{selectedDoctor.education || 'MBBS, MD - Specialized Training'}</p>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ color: 'var(--color-primary-dark)', margin: '0 0 0.25rem 0', fontSize: '1.05rem' }}>Medical Achievements</h4>
                  <p style={{ margin: 0, color: 'var(--color-text-main)', fontSize: '18px' }}>{selectedDoctor.achievements || 'Recognized for Excellence in Medical Practice'}</p>
                </div>

                <button 
                  onClick={() => {
                    setSelectedDoctor(null);
                    navigate(`/appointments?department=${encodeURIComponent(selectedDoctor.spec)}&doctor=${encodeURIComponent(selectedDoctor.name)}`);
                  }}
                  className="btn btn-primary" 
                  style={{ width: '100%', padding: '0.65rem' }}
                >
                  Book Appointment Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Doctors;
