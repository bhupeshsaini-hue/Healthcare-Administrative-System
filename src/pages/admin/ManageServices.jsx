import React, { useState, useEffect } from 'react';
import GlassCard from '../../components/GlassCard';
import { Link } from 'react-router-dom';
import { getServices, deleteService } from '../../data/mockData';

const ManageServices = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    getServices().then(setServices);
  }, []);

  const handleDelete = (id, title) => {
    if (window.confirm(`Are you sure you want to delete ${title}?`)) {
      deleteService(id);
      getServices().then(setServices);
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: 'var(--color-primary-dark)', margin: 0 }}>Manage Services</h1>
        <Link to="/admin/services/add" className="btn btn-primary">+ Add New Service</Link>
      </div>
      
      <GlassCard style={{ padding: '2rem' }}>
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
                <tr key={svc.id || idx} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={svc.image} alt={svc.title} style={{ width: '60px', height: '40px', borderRadius: '5px', objectFit: 'cover' }} />
                    <span style={{ fontWeight: '500', whiteSpace: 'nowrap' }}>{svc.title}</span>
                  </td>
                  <td style={{ padding: '1rem', color: 'var(--color-text)', fontSize: '0.9rem' }}>
                    {svc.desc.length > 80 ? svc.desc.substring(0, 80) + '...' : svc.desc}
                  </td>
                  <td style={{ padding: '1rem', whiteSpace: 'nowrap' }}>
                    <Link to={`/admin/services/edit/${svc.id}`} className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.9rem', marginRight: '0.5rem', display: 'inline-block' }}>Edit</Link>
                    <button onClick={() => handleDelete(svc.id, svc.title)} className="btn btn-primary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.9rem', background: '#ef4444', borderColor: '#ef4444' }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
};

export default ManageServices;
