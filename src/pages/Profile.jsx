import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUserProfile, syncUserProfile } from '../services/firestoreService';
import '../styles/Login.css';

const Profile = () => {
  const { currentUser } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ fullName: '', phone: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!currentUser) return;
      try {
        const data = await getUserProfile(currentUser.uid);
        if (data) {
          setProfileData(data);
          setEditForm({
            fullName: data.name || currentUser.displayName || '',
            phone: data.phone || ''
          });
        } else {
          const fallbackData = {
            name: currentUser.displayName || currentUser.email?.split('@')[0],
            email: currentUser.email,
            phone: '',
            role: 'user'
          };
          setProfileData(fallbackData);
          setEditForm({
            fullName: fallbackData.name,
            phone: ''
          });
        }
      } catch (error) {
        console.error("Error fetching profile from Firestore:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProfile();
  }, [currentUser]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const updated = await syncUserProfile(currentUser, {
        customName: editForm.fullName,
        customPhone: editForm.phone
      });
      setProfileData(updated);
      setIsEditing(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error("Error updating profile in Firestore:", error);
      alert('Failed to update profile.');
    }
  };

  if (loading) {
    return (
      <div className="login-container" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="login-container" style={{ padding: '4rem 1rem' }}>
      <div className="login-card" style={{ maxWidth: '600px', width: '100%', margin: '0 auto' }}>
        <h2 className="login-heading" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>User Profile</h2>
        
        {!isEditing ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1.5rem' }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                borderRadius: '50%', 
                background: 'var(--color-primary-light)', 
                color: 'var(--color-primary-dark)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                fontWeight: 'bold'
              }}>
                {profileData?.name ? profileData.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div>
                <h3 style={{ margin: 0, color: 'var(--color-primary-dark)' }}>{profileData?.name || 'MediCare Patient'}</h3>
                <p style={{ margin: 0, color: 'var(--color-text-light)' }}>{profileData?.email}</p>
                <span style={{ 
                  display: 'inline-block', 
                  marginTop: '0.5rem', 
                  padding: '0.2rem 0.6rem', 
                  background: profileData?.role === 'admin' ? '#fef3c7' : '#e0f2fe',
                  color: profileData?.role === 'admin' ? '#b45309' : '#0369a1',
                  borderRadius: '12px',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  textTransform: 'uppercase'
                }}>
                  {profileData?.role || 'user'}
                </span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-light)' }}>Phone Number</span>
                <p style={{ margin: '0.25rem 0', fontWeight: '500' }}>{profileData?.phone || 'Not provided'}</p>
              </div>
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-light)' }}>Member Since</span>
                <p style={{ margin: '0.25rem 0', fontWeight: '500' }}>
                  {profileData?.createdAt ? new Date(profileData.createdAt).toLocaleDateString() : 'Recent'}
                </p>
              </div>
            </div>

            <div style={{ marginTop: '1rem' }}>
              <button 
                onClick={() => setIsEditing(true)} 
                className="btn btn-outline"
                style={{ width: '100%' }}
              >
                Edit Profile
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input 
                type="text" 
                className="form-control" 
                value={editForm.fullName} 
                onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                type="email" 
                className="form-control" 
                value={profileData?.email || ''} 
                disabled 
                style={{ background: '#f1f5f9', cursor: 'not-allowed' }}
              />
              <small style={{ color: 'var(--color-text-light)' }}>Email cannot be changed directly.</small>
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input 
                type="tel" 
                className="form-control" 
                placeholder="+1 (555) 000-0000"
                value={editForm.phone} 
                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} 
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save Changes</button>
              <button 
                type="button" 
                onClick={() => setIsEditing(false)} 
                className="btn btn-outline" 
                style={{ flex: 1 }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Profile;
