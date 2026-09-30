import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import { getDoctors } from '../data/mockData';

const Doctors = () => {
  const [searchTerm, setSearchTerm] = useState('');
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
                  <Link to={`/doctors/${doc._id || doc.id}`} className="btn btn-outline">View Profile</Link>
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

    </>
  );
};

export default Doctors;
