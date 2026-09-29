import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRoute = ({ children }) => {
  const { currentUser, isAdmin, isAuthenticated, loading } = useAuth();
  const isSuperAdmin = currentUser && currentUser.email === 'bhupeshsaini112@gmail.com';
  const canAccessAdmin = isAdmin || isSuperAdmin;

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <p>Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!canAccessAdmin) {
    return <Navigate to="/" replace />;
  }

  // Ensure email/password users have passed 2FA
  if (currentUser) {
    const isPasswordProvider = currentUser.providerData.some(
      (provider) => provider.providerId === 'password'
    );
    
    if (isPasswordProvider && sessionStorage.getItem('2fa_verified') !== 'true') {
      return <Navigate to="/login" replace />;
    }
  }

  return children;
};

export default AdminRoute;
