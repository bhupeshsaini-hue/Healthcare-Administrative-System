import React, { useState, useEffect } from 'react';
import GlassCard from '../../components/GlassCard';
import { getDoctorById, updateDoctor, uploadImage } from '../../data/mockData';
import { useNavigate, useParams } from 'react-router-dom';

const EditDoctor = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [formData, setFormData] = useState({ 
    name: '', spec: '', experience: '', desc: '',
    image: '', education: '', achievements: '', patientsTreated: ''
  });
  const [loading, setLoading] = useState(true);
  
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const doctorToEdit = await getDoctorById(id);
        if (doctorToEdit && !doctorToEdit.message) {
          setFormData({
            name: doctorToEdit.name || '',
            spec: doctorToEdit.spec || '',
            experience: doctorToEdit.experience || '',
            desc: doctorToEdit.desc || '',
            image: doctorToEdit.image || '',
            education: doctorToEdit.education || '',
            achievements: doctorToEdit.achievements || '',
            patientsTreated: doctorToEdit.patientsTreated || ''
          });
          setPreviewUrl(doctorToEdit.image || '');
        }
      } catch (error) {
        console.error('Error fetching doctor:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        return alert('Invalid file type. Only JPG, PNG, and WebP are allowed.');
      }
      if (file.size > 5 * 1024 * 1024) {
        return alert('File is too large. Maximum size is 5MB.');
      }
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.spec) return alert('Name and Specialization are required');
    
    setIsSaving(true);
    try {
      let finalImageUrl = formData.image;
      
      if (selectedFile) {
        const uploadRes = await uploadImage(selectedFile);
        if (uploadRes.url) {
          finalImageUrl = uploadRes.url.startsWith('http') || uploadRes.url.startsWith('data:') 
            ? uploadRes.url 
            : `http://localhost:5000${uploadRes.url}`;
        } else if (uploadRes.error) {
          alert('Upload failed: ' + uploadRes.error);
          setIsSaving(false);
          return;
        }
      }

      const nameWithPrefix = formData.name.startsWith('Dr.') ? formData.name : `Dr. ${formData.name}`;
      
      await updateDoctor(id, {
        ...formData,
        name: nameWithPrefix,
        image: finalImageUrl,
        desc: formData.desc || `Specializing in ${formData.spec}.`
      });

      navigate('/admin/doctors');
    } catch (err) {
      console.error(err);
      alert('Failed to save doctor.');
      setIsSaving(false);
    }
  };

  if (loading) return <div className="container" style={{ padding: '2rem 0' }}>Loading...</div>;

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ color: 'var(--color-primary-dark)', marginBottom: '2rem' }}>Edit Doctor Profile</h1>
      
      <GlassCard>
        <form onSubmit={handleSubmit}>
          
          <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <div>
              <label className="form-label">Profile Photo</label>
              <div style={{ width: '150px', height: '150px', borderRadius: '50%', overflow: 'hidden', border: '2px solid var(--color-border)', backgroundColor: '#f1f5f9' }}>
                {previewUrl ? (
                  <img src={previewUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94a3b8' }}>No Photo</div>
                )}
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ color: 'var(--color-text)', fontSize: '0.9rem', marginBottom: '1rem' }}>Upload a new professional profile photo (JPG, PNG, WebP up to 5MB).</p>
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFileChange} className="form-control" style={{ padding: '0.5rem' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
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
              <label className="form-label">Patients Treated</label>
              <input type="text" name="patientsTreated" value={formData.patientsTreated} onChange={handleChange} className="form-control" placeholder="e.g. 5000+" />
            </div>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label">Education</label>
              <input type="text" name="education" value={formData.education} onChange={handleChange} className="form-control" placeholder="e.g. MBBS, MD" />
            </div>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label">Achievements</label>
              <input type="text" name="achievements" value={formData.achievements} onChange={handleChange} className="form-control" placeholder="e.g. Best Doctor Award 2022" />
            </div>
          </div>
          
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label className="form-label">Short Description</label>
            <textarea name="desc" value={formData.desc} onChange={handleChange} className="form-control" placeholder="Brief professional description..."></textarea>
          </div>
          
          <button type="submit" className="btn btn-primary mt-1" disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Update Doctor'}
          </button>
        </form>
      </GlassCard>
    </div>
  );
};

export default EditDoctor;


