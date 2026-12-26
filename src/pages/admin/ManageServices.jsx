import React, { useState, useEffect } from 'react';
import GlassCard from '../../components/GlassCard';
import { Link } from 'react-router-dom';
import { getServices, deleteService, seedServicesToFirebase } from '../../data/mockData';

const ManageServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

  const loadServices = async () => {
    setLoading(true);
    try {
      const data = await getServices();
      setServices(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleDelete = async (id, title) => {
    if (window.confirm(`Are you sure you want to delete ${title}?`)) {
      await deleteService(id);
      await loadServices();
    }
  };

  const handleSeed = async () => {
    if (window.confirm('Seed default services to Firebase Firestore?')) {
      setSeeding(true);
      await seedServicesToFirebase();
      await loadServices();
      setSeeding(false);
      alert('Services populated to Firebase Firestore!');
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ color: 'var(--color-primary-dark)', margin: 0 }}>Manage Services</h1>
          <small style={{ color: 'var(--color-text-light)' }}>Stored in Firebase Firestore ({services.length} services)</small>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={handleSeed} 
            className="btn btn-outline" 
            disabled={seeding}
            style={{ fontSize: '0.9rem' }}
          >
            {seeding ? 'Seeding...' : '⚡ Seed Default Services'}
          </button>
          <Link to="/admin/services/add" className="btn btn-primary">+ Add New Service</Link>
        </div>
      </div>
      
      <GlassCard style={{ padding: '2rem' }}>
        {loading ? (
          <p style={{ textAlign: 'center', padding: '2rem' }}>Loading services from Firebase...</p>
        ) : services.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p style={{ marginBottom: '1rem' }}>No services found in Firebase database.</p>
            <button onClick={handleSeed} className="btn btn-primary" disabled={seeding}>
              {seeding ? 'Seeding...' : 'Seed Services to Firebase Now'}
            </button>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--color-primary-light)' }}>
                  <th style={{ padding: '1rem', color: 'var(--color-primary-dark)' }}>Service Name</th>
                  <th style={{ padding: '1rem', color: 'var(--color-primary-dark)' }}>Description</th>
                  <th style={{ padding: '1rem', color: 'var(--color-primary-dark)' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.map((svc, idx) => (
                  <tr key={svc.id || svc._id || idx} style={{ borderBottom: '1px solid #e2e8f0' }}>
                    <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <img 
                        src={svc.image} 
                        alt={svc.title} 
                        style={{ width: '60px', height: '40px', borderRadius: '5px', objectFit: 'cover' }} 
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=200'; }}
                      />
                      <span style={{ fontWeight: '500', whiteSpace: 'nowrap' }}>{svc.title}</span>
                    </td>
                    <td style={{ padding: '1rem', color: 'var(--color-text)', fontSize: '0.9rem' }}>
                      {svc.desc && svc.desc.length > 80 ? svc.desc.substring(0, 80) + '...' : svc.desc}
                    </td>
                    <td style={{ padding: '1rem', whiteSpace: 'nowrap' }}>
                      <Link to={`/admin/services/edit/${svc.id || svc._id}`} className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.9rem', marginRight: '0.5rem', display: 'inline-block' }}>Edit</Link>
                      <button onClick={() => handleDelete(svc.id || svc._id, svc.title)} className="btn btn-primary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.9rem', background: '#ef4444', borderColor: '#ef4444' }}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>
    </div>
  );
};

export default ManageServices;
