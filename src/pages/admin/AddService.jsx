import React, { useState } from 'react';
import GlassCard from '../../components/GlassCard';
import { addService } from '../../data/mockData';
import { useNavigate } from 'react-router-dom';

const AddService = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: '', desc: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.desc) return alert('Title and Description are required');
    
    try {
      await addService({
        title: formData.title,
        desc: formData.desc
      });

      navigate('/admin/services');
    } catch (err) {
      console.error(err);
      alert('Failed to add service to Firebase');
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ color: 'var(--color-primary-dark)', marginBottom: '2rem' }}>Add New Service</h1>
      
      <GlassCard>
        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label className="form-label">Service Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} className="form-control" placeholder="e.g. MRI Scan" required />
          </div>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label className="form-label">Description</label>
            <textarea name="desc" value={formData.desc} onChange={handleChange} className="form-control" rows="4" placeholder="Describe the service..." required></textarea>
          </div>
          <button type="submit" className="btn btn-primary mt-1">Save Service</button>
        </form>
      </GlassCard>
    </div>
  );
};

export default AddService;
