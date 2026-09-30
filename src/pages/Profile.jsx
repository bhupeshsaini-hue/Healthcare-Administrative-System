import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { auth } from '../firebase';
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
        const token = await currentUser.getIdToken();
        const res = await fetch('http://localhost:5000/api/users/profile', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setProfileData(data);
          setEditForm({
            fullName: data.name || '',
            phone: data.phone || ''
          });
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProfile();
  }, [currentUser]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const token = await currentUser.getIdToken();
      // Use auth sync endpoint which acts as an upsert/update
      const res = await fetch('http://localhost:5000/api/auth/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          firebaseUid: currentUser.uid,
          name: editForm.fullName,
          email: currentUser.email,
          phone: editForm.phone,
          photoURL: currentUser.photoURL || ''
        })
      });
      if (res.ok) {
        const data = await res.json();
        setProfileData(data);
        setIsEditing(false);
        alert('Profile updated successfully!');
      } else {
        alert('Failed to update profile.');
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      alert('Failed to update profile.');
    }
  };

  if (loading) {
    return (
      <div className="login-container">
        <p style={{ color: 'white' }}>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="login-container">
      <div className="animate-on-scroll visible login-form-wrapper">
        <div className="login-card">
          <div style={{ marginBottom: '1.5rem' }}>
            <img 
              src={profileData?.photoURL || currentUser?.photoURL || 'https://via.placeholder.com/150'} 
              alt="Profile" 
              style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--color-primary)' }}
            />
          </div>
          
          <h2 className="login-heading">My Profile</h2>
          
          {!isEditing ? (
            <div style={{ textAlign: 'left', marginTop: '2rem' }}>
              <div style={{ marginBottom: '1rem' }}>
                <strong style={{ color: 'var(--color-primary-dark)' }}>Full Name:</strong>
                <p style={{ margin: '5px 0', color: 'var(--color-text)' }}>{profileData?.name || 'Not provided'}</p>
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <strong style={{ color: 'var(--color-primary-dark)' }}>Email:</strong>
                <p style={{ margin: '5px 0', color: 'var(--color-text)' }}>
                  {currentUser?.email} 
                  {currentUser?.emailVerified ? (
                    <span style={{ color: 'green', fontSize: '0.8rem', marginLeft: '10px' }}>✓ Verified</span>
                  ) : (
                    <span style={{ color: 'red', fontSize: '0.8rem', marginLeft: '10px' }}>⚠ Unverified</span>
                  )}
                </p>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <strong style={{ color: 'var(--color-primary-dark)' }}>Phone Number:</strong>
                <p style={{ margin: '5px 0', color: 'var(--color-text)' }}>{profileData?.phone || 'Not provided'}</p>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <strong style={{ color: 'var(--color-primary-dark)' }}>Provider:</strong>
                <p style={{ margin: '5px 0', color: 'var(--color-text)', textTransform: 'capitalize' }}>
                  {profileData?.provider || 'Unknown'}
                </p>
              </div>

              <button onClick={() => setIsEditing(true)} className="btn btn-primary login-submit-btn">
                Edit Profile
              </button>
            </div>
          ) : (
            <form onSubmit={handleSave} className="login-form" style={{ marginTop: '2rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="fullName">Full Name</label>
                <input 
                  type="text" 
                  id="fullName" 
                  className="form-control" 
                  value={editForm.fullName} 
                  onChange={(e) => setEditForm({...editForm, fullName: e.target.value})} 
                  required 
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  className="form-control" 
                  value={editForm.phone} 
                  onChange={(e) => setEditForm({...editForm, phone: e.target.value})} 
                  required 
                />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save</button>
                <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setIsEditing(false)}>Cancel</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
