import React, { useState, useEffect } from 'react';
import GlassCard from '../../components/GlassCard';
import { useAuth } from '../../context/AuthContext';
import { getAllUsers, setUserRole } from '../../data/mockData';

const AdminManagement = () => {
  const { currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getAllUsers();
      setUsers(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [currentUser]);

  const handleMakeAdmin = async (id, name) => {
    if (!window.confirm(`Promote ${name} to Admin?`)) return;
    try {
      await setUserRole(id, 'admin');
      alert(`${name} is now an Admin!`);
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert('Failed to promote user to Admin.');
    }
  };

  const handleRevokeAdmin = async (id, name) => {
    if (!window.confirm(`Revoke Admin role for ${name}?`)) return;
    try {
      await setUserRole(id, 'user');
      alert(`Admin role revoked for ${name}.`);
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert('Failed to revoke Admin role.');
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 style={{ color: 'var(--color-primary-dark)', marginBottom: '2rem' }}>Admin Management</h1>
      <GlassCard style={{ padding: '2rem', overflowX: 'auto' }}>
        {loading ? (
          <p style={{ textAlign: 'center', padding: '2rem' }}>Loading users from Firebase...</p>
        ) : users.length === 0 ? (
          <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-text-light)' }}>No users found.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--color-primary-light)' }}>
                <th style={{ padding: '1rem' }}>Name</th>
                <th style={{ padding: '1rem' }}>Email</th>
                <th style={{ padding: '1rem' }}>Current Role</th>
                <th style={{ padding: '1rem' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id || u._id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '1rem' }}>{u.name || 'User'}</td>
                  <td style={{ padding: '1rem' }}>{u.email}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ 
                      padding: '0.2rem 0.5rem', 
                      borderRadius: '4px', 
                      fontSize: '0.85rem',
                      background: u.role === 'admin' ? '#fef3c7' : '#e0f2fe',
                      color: u.role === 'admin' ? '#b45309' : '#0369a1',
                      fontWeight: 'bold'
                    }}>
                      {u.role || 'user'}
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    {u.role === 'admin' ? (
                      <button 
                        onClick={() => handleRevokeAdmin(u.id || u._id, u.name || u.email)}
                        className="btn btn-outline"
                        style={{ padding: '0.25rem 0.75rem', fontSize: '0.85rem', color: '#ef4444', borderColor: '#ef4444' }}
                      >
                        Demote to User
                      </button>
                    ) : (
                      <button 
                        onClick={() => handleMakeAdmin(u.id || u._id, u.name || u.email)}
                        className="btn btn-primary"
                        style={{ padding: '0.25rem 0.75rem', fontSize: '0.85rem' }}
                      >
                        Promote to Admin
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </GlassCard>
    </div>
  );
};

export default AdminManagement;
