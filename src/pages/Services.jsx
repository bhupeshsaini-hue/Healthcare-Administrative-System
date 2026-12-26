import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import { getServices } from '../data/mockData';

const Services = () => {
  const [services, setServices] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getServices()
      .then(data => setServices(data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredServices = services.filter(svc => 
    svc.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <header style={{ background: 'var(--color-primary-dark)', color: 'white', padding: '2.5rem 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '2rem' }}>Medical Services</h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '20px', margin: 0 }}>Comprehensive care for you and your family.</p>
        </div>
      </header>

      <section style={{ padding: '2.5rem 0' }}>
        <div className="container">
          <div style={{ maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
            <input 
              type="text" 
              placeholder="Search services..." 
              className="form-control"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', borderRadius: '50px', padding: '0.75rem 1.25rem' }}
            />
          </div>

          {loading ? (
            <p style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-light)' }}>Loading services from Firebase...</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              {filteredServices.length > 0 ? (
                filteredServices.map((svc, index) => (
                  <GlassCard key={svc.id || svc._id || index} style={{ padding: '1.75rem' }}>
                    <div style={{ 
                      display: 'flex', 
                      gap: '2rem', 
                      alignItems: 'center', 
                      flexDirection: index % 2 === 0 ? 'row' : 'row-reverse', 
                      flexWrap: 'wrap' 
                    }}>
                      <div style={{ flex: '0 0 220px', height: '170px', borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-md)', margin: '0 auto' }}>
                        <img 
                          src={svc.image} 
                          alt={svc.title} 
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=300'; }}
                        />
                      </div>
                      <div style={{ flex: '1 1 300px' }}>
                        <h3 style={{ fontSize: '1.4rem', marginBottom: '0.75rem', color: 'var(--color-primary-dark)' }}>{svc.title}</h3>
                        <p style={{ fontSize: '20px', lineHeight: '1.6', marginBottom: '1.25rem', color: 'var(--color-text-light)' }}>{svc.desc}</p>
                        <Link to={`/appointments?department=${encodeURIComponent(svc.title)}`} className="btn btn-outline" style={{ fontSize: '18px' }}>
                          Book Now
                        </Link>
                      </div>
                    </div>
                  </GlassCard>
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text)' }}>
                  <h3>No services found.</h3>
                  <p>Try adjusting your search term or clear the search to see all services.</p>
                  <button onClick={() => setSearchTerm('')} className="btn btn-primary mt-1">Clear Search</button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Services;
