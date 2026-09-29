import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { currentUser, isAuthenticated, loading } = useAuth();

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

export default ProtectedRoute;
