import React, { useState, useEffect } from 'react';
import GlassCard from '../../components/GlassCard';
import { Link } from 'react-router-dom';
import { getDoctors, deleteDoctor } from '../../data/mockData';

const ManageDoctors = () => {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    getDoctors().then(setDoctors);
  }, []);

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      await deleteDoctor(id);
      getDoctors().then(setDoctors); // Refresh the list
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: 'var(--color-primary-dark)', margin: 0 }}>Manage Doctors</h1>
        <Link to="/admin/doctors/add" className="btn btn-primary">+ Add New Doctor</Link>
      </div>
      
      <GlassCard style={{ padding: '2rem' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--color-primary-light)' }}>
                <th style={{ padding: '1rem', color: 'var(--color-primary-dark)' }}>Doctor Name</th>
                <th style={{ padding: '1rem', color: 'var(--color-primary-dark)' }}>Specialization</th>
                <th style={{ padding: '1rem', color: 'var(--color-primary-dark)' }}>Experience</th>
                <th style={{ padding: '1rem', color: 'var(--color-primary-dark)' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((doc, idx) => (
                <tr key={doc._id || idx} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={doc.image} alt={doc.name} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                    <span style={{ fontWeight: '500' }}>{doc.name}</span>
                  </td>
                  <td style={{ padding: '1rem', color: 'var(--color-text)' }}>{doc.spec}</td>
                  <td style={{ padding: '1rem', color: 'var(--color-text)' }}>{doc.experience}</td>
                  <td style={{ padding: '1rem' }}>
                    <Link to={`/admin/doctors/edit/${doc._id}`} className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.9rem', marginRight: '0.5rem', display: 'inline-block' }}>Edit</Link>
                    <button onClick={() => handleDelete(doc._id, doc.name)} className="btn btn-primary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.9rem', background: '#ef4444', borderColor: '#ef4444' }}>Delete</button>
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

export default ManageDoctors;
