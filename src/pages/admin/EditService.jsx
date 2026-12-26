import React, { useState, useEffect } from 'react';
import GlassCard from '../../components/GlassCard';
import { getServices, updateService } from '../../data/mockData';
import { useNavigate, useParams } from 'react-router-dom';

const EditService = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [formData, setFormData] = useState({ title: '', desc: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchService = async () => {
      try {
        setLoading(true);
        const services = await getServices();
        const serviceToEdit = services.find(svc => svc.id === id || svc._id === id);
        if (serviceToEdit) {
          setFormData({
            title: serviceToEdit.title,
            desc: serviceToEdit.desc
          });
        }
      } catch (err) {
        console.error('Error fetching service:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchService();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.desc) return alert('Title and Description are required');
    
    try {
      await updateService(id, {
        title: formData.title,
        desc: formData.desc
      });

      navigate('/admin/services');
    } catch (err) {
      console.error(err);
      alert('Failed to update service in Firebase');
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ color: 'var(--color-primary-dark)', marginBottom: '2rem' }}>Edit Service</h1>
      
      <GlassCard>
        {loading ? (
          <p>Loading service...</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label">Service Title</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} className="form-control" placeholder="e.g. MRI Scan" required />
            </div>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label">Description</label>
              <textarea name="desc" value={formData.desc} onChange={handleChange} className="form-control" rows="4" placeholder="Describe the service..." required></textarea>
            </div>
            <button type="submit" className="btn btn-primary mt-1">Update Service</button>
          </form>
        )}
      </GlassCard>
    </div>
  );
};

export default EditService;
