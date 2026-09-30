import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import { getServices } from '../data/mockData';

const Services = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    getServices().then(setServices);
  }, []);

  return (
    <>
      <header style={{ background: 'var(--color-primary-dark)', color: 'white', padding: '120px 0 60px 0', textAlign: 'center' }}>
        <div className="container animate-on-scroll visible">
          <h1 style={{ color: 'white', marginBottom: '0.5rem' }}>Medical Services</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)' }}>Comprehensive care for you and your family.</p>
        </div>
      </header>

      <section className="container mt-3 mb-3">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {services.map((svc, index) => (
            <GlassCard animate delay={0.1} key={index} style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexDirection: index % 2 === 0 ? 'row' : 'row-reverse', flexWrap: 'wrap' }}>
                <div style={{ flex: '0 0 200px', height: '200px', borderRadius: '20px', overflow: 'hidden', boxShadow: 'var(--shadow-md)', margin: '0 auto' }}>
                  <img src={svc.image} alt={svc.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: '1', minWidth: '250px' }}>
                  <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{svc.title}</h3>
                  <p>{svc.desc}</p>
                  <Link to="/appointments" className="btn btn-outline mt-1">Book Now</Link>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </>
  );
};

export default Services;
