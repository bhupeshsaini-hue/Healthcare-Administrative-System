import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../firebase';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [mongoUser, setMongoUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setCurrentUser(user);
        try {
          const token = await user.getIdToken();
          // Sync with our backend MongoDB
          const response = await fetch('http://localhost:5000/api/auth/sync', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
              firebaseUid: user.uid,
              name: user.displayName || user.email.split('@')[0],
              email: user.email,
              phone: user.phoneNumber || '',
              photoURL: user.photoURL || ''
            })
          });
          
          if (response.ok) {
            const data = await response.json();
            setMongoUser(data);
            setUserRole(data.role);
          } else {
            setUserRole('user');
          }
        } catch (error) {
          console.error("Error fetching user role from backend:", error);
          setUserRole('user');
        }
      } else {
        setCurrentUser(null);
        setMongoUser(null);
        setUserRole(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const logout = () => {
    return signOut(auth);
  };

  const value = {
    currentUser,
    mongoUser,
    userRole,
    isAdmin: userRole === 'admin',
    isAuthenticated: !!currentUser,
    loading,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
