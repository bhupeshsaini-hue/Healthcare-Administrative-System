import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import { getDoctors } from '../data/mockData';

const Doctors = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    getDoctors().then(setDoctors);
  }, []);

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
                  <Link to="/appointments" className="btn btn-primary">Book Appointment</Link>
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

      {/* Doctor Profile Modal */}
      {selectedDoctor && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
          padding: '1rem', animation: 'fadeIn 0.3s ease-out'
        }}>
          <div style={{
            background: 'white', borderRadius: '24px', maxWidth: '650px', width: '100%',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', position: 'relative', 
            overflowY: 'auto', overflowX: 'hidden', maxHeight: '90vh'
          }}>
            {/* Header Gradient */}
            <div style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)', height: '120px', width: '100%' }}></div>
            
            <button 
              onClick={() => setSelectedDoctor(null)}
              style={{ position: 'absolute', top: '15px', right: '20px', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', cursor: 'pointer', color: 'white', transition: 'all 0.2s', backdropFilter: 'blur(4px)', zIndex: 2 }}
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
            >
              &times;
            </button>

            <div style={{ padding: '0 2.5rem 2.5rem 2.5rem' }}>
              {/* Profile Image & Title */}
              <div style={{ display: 'flex', alignItems: 'flex-start', marginTop: '-60px', marginBottom: '2rem', gap: '1.5rem', flexWrap: 'wrap' }}>
                <img src={selectedDoctor.image} alt={selectedDoctor.name} style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', objectPosition: 'top', border: '5px solid white', boxShadow: 'var(--shadow-md)' }} />
                <div style={{ marginTop: '70px' }}>
                  <h2 style={{ color: 'var(--color-primary-dark)', margin: '0 0 0.25rem 0', fontSize: '2rem' }}>{selectedDoctor.name}</h2>
                  <span style={{ display: 'inline-block', background: 'var(--color-primary-light)', color: 'var(--color-primary-dark)', padding: '0.4rem 1rem', borderRadius: '50px', fontWeight: '600', fontSize: '0.9rem' }}>{selectedDoctor.spec}</span>
                </div>
              </div>
              
              <p style={{ fontSize: '1.1rem', color: 'var(--color-text)', lineHeight: '1.6', marginBottom: '2rem' }}>"{selectedDoctor.desc}"</p>

              {/* Stats Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                <div style={{ background: 'linear-gradient(to right bottom, #f0f9ff, #e0f2fe)', padding: '1.5rem', borderRadius: '16px', border: '1px solid #bae6fd' }}>
                  <div style={{ color: '#0369a1', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Experience</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#075985' }}>{selectedDoctor.experience}</div>
                </div>
                <div style={{ background: 'linear-gradient(to right bottom, #f0fdf4, #dcfce7)', padding: '1.5rem', borderRadius: '16px', border: '1px solid #bbf7d0' }}>
                  <div style={{ color: '#15803d', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Patients Treated</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#166534' }}>{selectedDoctor.patientsTreated}</div>
                </div>
              </div>

              {/* Details Sections */}
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ color: 'var(--color-primary-dark)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-primary)' }}></span>
                  Education & Training
                </h4>
                <p style={{ color: 'var(--color-text)', paddingLeft: '1rem', lineHeight: '1.5' }}>{selectedDoctor.education}</p>
              </div>

              <div style={{ marginBottom: '2.5rem' }}>
                <h4 style={{ color: 'var(--color-primary-dark)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-primary)' }}></span>
                  Medical Achievements
                </h4>
                <p style={{ color: 'var(--color-text)', paddingLeft: '1rem', lineHeight: '1.5' }}>{selectedDoctor.achievements}</p>
              </div>
              
              <Link to="/appointments" className="btn btn-primary" style={{ width: '100%', textAlign: 'center', display: 'block', padding: '1rem', fontSize: '1.1rem', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 119, 182, 0.3)' }}>
                Book Appointment Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Doctors;
