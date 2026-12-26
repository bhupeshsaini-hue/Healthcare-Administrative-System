import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, logout, isAdmin, currentUser } = useAuth();
  const isSuperAdmin = currentUser && (currentUser.email === 'bhupeshsaini112@gmail.com' || currentUser.email === 'admin@medicare.com');
  const showAdminLink = isAdmin || isSuperAdmin;

  const handleLogout = async () => {
    try {
      await logout();
      setIsMobileMenuOpen(false);
      navigate('/');
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-brand" onClick={() => setIsMobileMenuOpen(false)}>
          <img src="/assets/logo.png" alt="MediCare+ Logo" />
          <span>MediCare<span style={{ color: '#34d399' }}>+</span></span>
        </Link>

        <button 
          className="mobile-menu-btn" 
          onClick={toggleMenu} 
          aria-label="Toggle navigation"
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>

        <ul className={`nav-links ${isMobileMenuOpen ? 'show' : ''}`}>
          <li><Link to="/" className={isActive('/')} onClick={() => setIsMobileMenuOpen(false)}>Home</Link></li>
          <li><Link to="/doctors" className={isActive('/doctors')} onClick={() => setIsMobileMenuOpen(false)}>Doctors</Link></li>
          <li><Link to="/services" className={isActive('/services')} onClick={() => setIsMobileMenuOpen(false)}>Services</Link></li>
          <li><Link to="/appointments" className={isActive('/appointments')} onClick={() => setIsMobileMenuOpen(false)}>Appointments</Link></li>
          <li><Link to="/contact" className={isActive('/contact')} onClick={() => setIsMobileMenuOpen(false)}>Contact</Link></li>
          {!isAuthenticated ? (
            <li>
              <Link to="/login" className="btn btn-outline" onClick={() => setIsMobileMenuOpen(false)}>
                Login
              </Link>
            </li>
          ) : (
            <>
              {showAdminLink && (
                <li><Link to="/admin" className={isActive('/admin')} onClick={() => setIsMobileMenuOpen(false)}>Admin</Link></li>
              )}
              <li><Link to="/my-appointments" className={isActive('/my-appointments')} onClick={() => setIsMobileMenuOpen(false)}>Appointments</Link></li>
              <li><Link to="/profile" className={isActive('/profile')} onClick={() => setIsMobileMenuOpen(false)}>Profile</Link></li>
              <li>
                <button className="btn btn-outline" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
