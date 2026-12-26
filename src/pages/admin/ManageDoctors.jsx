import React, { useState, useEffect } from 'react';
import GlassCard from '../../components/GlassCard';
import { Link } from 'react-router-dom';
import { getDoctors, deleteDoctor, seedDoctorsToFirebase } from '../../data/mockData';

const ManageDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

  const loadDoctors = async () => {
    setLoading(true);
    try {
      const data = await getDoctors();
      setDoctors(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      await deleteDoctor(id);
      await loadDoctors();
    }
  };

  const handleSeed = async () => {
    if (window.confirm('Seed default specialized doctors into Firebase Firestore?')) {
      setSeeding(true);
      await seedDoctorsToFirebase();
      await loadDoctors();
      setSeeding(false);
      alert('Doctors populated to Firebase Firestore!');
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ color: 'var(--color-primary-dark)', margin: 0 }}>Manage Doctors</h1>
          <small style={{ color: 'var(--color-text-light)' }}>Stored in Firebase Firestore ({doctors.length} doctors)</small>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={handleSeed} 
            className="btn btn-outline" 
            disabled={seeding}
            style={{ fontSize: '0.9rem' }}
          >
            {seeding ? 'Seeding...' : '⚡ Seed Default Doctors'}
          </button>
          <Link to="/admin/doctors/add" className="btn btn-primary">+ Add New Doctor</Link>
        </div>
      </div>
      
      <GlassCard style={{ padding: '2rem' }}>
        {loading ? (
          <p style={{ textAlign: 'center', padding: '2rem' }}>Loading doctors from Firebase...</p>
        ) : doctors.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p style={{ marginBottom: '1rem' }}>No doctors found in Firebase database.</p>
            <button onClick={handleSeed} className="btn btn-primary" disabled={seeding}>
              {seeding ? 'Seeding...' : 'Seed Doctors to Firebase Now'}
            </button>
          </div>
        ) : (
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
                  <tr key={doc.id || doc._id || idx} style={{ borderBottom: '1px solid #e2e8f0' }}>
                    <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <img 
                        src={doc.image} 
                        alt={doc.name} 
                        style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} 
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200'; }}
                      />
                      <span style={{ fontWeight: '500' }}>{doc.name}</span>
                    </td>
                    <td style={{ padding: '1rem', color: 'var(--color-text)' }}>{doc.spec}</td>
                    <td style={{ padding: '1rem', color: 'var(--color-text)' }}>{doc.experience}</td>
                    <td style={{ padding: '1rem' }}>
                      <Link 
                        to={`/admin/doctors/edit/${doc.id || doc._id}`} 
                        className="btn btn-outline" 
                        style={{ padding: '0.25rem 0.75rem', fontSize: '0.9rem', marginRight: '0.5rem', display: 'inline-block' }}
                      >
                        Edit
                      </Link>
                      <button 
                        onClick={() => handleDelete(doc.id || doc._id, doc.name)} 
                        className="btn btn-primary" 
                        style={{ padding: '0.25rem 0.75rem', fontSize: '0.9rem', background: '#ef4444', borderColor: '#ef4444' }}
                      >
                        Delete
                      </button>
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

export default ManageDoctors;
