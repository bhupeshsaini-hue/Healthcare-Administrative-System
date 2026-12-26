import React, { useState } from 'react';
import GlassCard from '../../components/GlassCard';
import { addDoctor } from '../../data/mockData';
import { useNavigate } from 'react-router-dom';

const AddDoctor = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', spec: '', experience: '', desc: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.spec) return alert('Name and Specialization are required');
    
    // Add prefix if missing
    const nameWithPrefix = formData.name.startsWith('Dr.') ? formData.name : `Dr. ${formData.name}`;
    
    try {
      await addDoctor({
        name: nameWithPrefix,
        spec: formData.spec,
        experience: formData.experience,
        desc: formData.desc || `Specializing in ${formData.spec}.`
      });

      navigate('/admin/doctors');
    } catch (err) {
      console.error(err);
      alert('Failed to add doctor to Firebase');
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ color: 'var(--color-primary-dark)', marginBottom: '2rem' }}>Add New Doctor</h1>
      
      <GlassCard>
        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label className="form-label">Doctor Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} className="form-control" placeholder="e.g. John Doe" required />
          </div>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label className="form-label">Specialization</label>
            <input type="text" name="spec" value={formData.spec} onChange={handleChange} className="form-control" placeholder="e.g. Cardiology" required />
          </div>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label className="form-label">Experience</label>
            <input type="text" name="experience" value={formData.experience} onChange={handleChange} className="form-control" placeholder="e.g. 10+ Years" />
          </div>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label className="form-label">Short Description</label>
            <textarea name="desc" value={formData.desc} onChange={handleChange} className="form-control" placeholder="Brief professional description..."></textarea>
          </div>
          <button type="submit" className="btn btn-primary mt-1">Save Doctor</button>
        </form>
      </GlassCard>
    </div>
  );
};

export default AddDoctor;
