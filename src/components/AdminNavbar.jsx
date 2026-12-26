import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const AdminNavbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/admin" className="navbar-brand" onClick={() => setIsMobileMenuOpen(false)}>
          <img src="/assets/logo.png" alt="MediCare+ Admin Logo" />
          <span>Admin<span style={{ color: '#34d399' }}>Panel</span></span>
        </Link>

        <button 
          className="mobile-menu-btn" 
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>

        <ul className={`nav-links ${isMobileMenuOpen ? 'show' : ''}`}>
          <li><Link to="/admin" className={isActive('/admin')} onClick={() => setIsMobileMenuOpen(false)}>Dashboard</Link></li>
          <li><Link to="/admin/users" className={isActive('/admin/users')} onClick={() => setIsMobileMenuOpen(false)}>Users</Link></li>
          <li><Link to="/admin/doctors" className={isActive('/admin/doctors')} onClick={() => setIsMobileMenuOpen(false)}>Doctors</Link></li>
          <li><Link to="/admin/services" className={isActive('/admin/services')} onClick={() => setIsMobileMenuOpen(false)}>Services</Link></li>
          <li><Link to="/admin/appointments" className={isActive('/admin/appointments')} onClick={() => setIsMobileMenuOpen(false)}>Appointments</Link></li>
          <li><Link to="/admin/admins" className={isActive('/admin/admins')} onClick={() => setIsMobileMenuOpen(false)}>Roles</Link></li>
          <li><Link to="/" className="btn btn-outline" onClick={() => setIsMobileMenuOpen(false)}>View Site</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default AdminNavbar;
