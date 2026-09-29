import React, { useState, useEffect } from 'react';
import GlassCard from '../../components/GlassCard';
import { getDoctors, updateDoctor } from '../../data/mockData';
import { useNavigate, useParams } from 'react-router-dom';

const EditDoctor = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [formData, setFormData] = useState({ name: '', spec: '', experience: '', desc: '' });

  useEffect(() => {
    const doctors = getDoctors();
    const doctorToEdit = doctors.find(doc => doc.id === parseInt(id));
    if (doctorToEdit) {
      setFormData({
        name: doctorToEdit.name,
        spec: doctorToEdit.spec,
        experience: doctorToEdit.experience,
        desc: doctorToEdit.desc
      });
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.spec) return alert('Name and Specialization are required');
    
    // Add prefix if missing
    const nameWithPrefix = formData.name.startsWith('Dr.') ? formData.name : `Dr. ${formData.name}`;
    
    updateDoctor(id, {
      name: nameWithPrefix,
      spec: formData.spec,
      experience: formData.experience,
      desc: formData.desc || `Specializing in ${formData.spec}.`
    });

    navigate('/admin/doctors');
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ color: 'var(--color-primary-dark)', marginBottom: '2rem' }}>Edit Doctor Profile</h1>
      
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
          <button type="submit" className="btn btn-primary mt-1">Update Doctor</button>
        </form>
      </GlassCard>
    </div>
  );
};

export default EditDoctor;
