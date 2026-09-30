import React, { useState, useEffect } from 'react';
import GlassCard from '../../components/GlassCard';
import { useAuth } from '../../context/AuthContext';
import { auth } from '../../firebase';

const AdminManagement = () => {
  const { currentUser } = useAuth();
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const token = await auth.currentUser?.getIdToken();
      const res = await fetch('http://localhost:5000/api/users', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setUsers(await res.json());
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [currentUser]);

  const handleMakeAdmin = async (id, name) => {
    if (!window.confirm(`Promote ${name} to Admin?`)) return;
    try {
      const token = await auth.currentUser?.getIdToken();
      const res = await fetch(`http://localhost:5000/api/users/${id}/make-admin`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) fetchUsers();
      else alert(await res.text());
    } catch (err) {
      console.error(err);
    }
  };

  const handleRevokeAdmin = async (id, name) => {
    if (!window.confirm(`Revoke Admin role for ${name}?`)) return;
    try {
      const token = await auth.currentUser?.getIdToken();
      const res = await fetch(`http://localhost:5000/api/users/${id}/revoke-admin`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) fetchUsers();
      else {
        const errorData = await res.json();
        alert(errorData.message);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ color: 'var(--color-primary-dark)', marginBottom: '2rem' }}>Admin Management</h1>
      <GlassCard style={{ padding: '2rem', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--color-primary-light)' }}>
              <th style={{ padding: '1rem' }}>Name</th>
              <th style={{ padding: '1rem' }}>Email</th>
              <th style={{ padding: '1rem' }}>Role</th>
              <th style={{ padding: '1rem' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u._id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                <td style={{ padding: '1rem' }}>{u.name}</td>
                <td style={{ padding: '1rem' }}>{u.email}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ 
                    background: u.role === 'admin' ? '#fef08a' : '#f1f5f9',
                    color: u.role === 'admin' ? '#854d0e' : '#475569',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '4px',
                    fontWeight: 'bold',
                    fontSize: '0.85rem'
                  }}>
                    {u.role.toUpperCase()}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  {u.role === 'user' ? (
                    <button onClick={() => handleMakeAdmin(u._id, u.name)} className="btn btn-outline" style={{ fontSize: '0.85rem', padding: '0.3rem 0.6rem' }}>Make Admin</button>
                  ) : (
                    <button onClick={() => handleRevokeAdmin(u._id, u.name)} className="btn btn-primary" style={{ fontSize: '0.85rem', padding: '0.3rem 0.6rem', background: '#ef4444', borderColor: '#ef4444' }}>Revoke Admin</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </div>
  );
};

export default AdminManagement;
