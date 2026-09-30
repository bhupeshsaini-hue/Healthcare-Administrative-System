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
        <Link to="/admin" className="navbar-brand">
          <img src="/assets/logo.png" alt="MediCare+ Admin Logo" />
          <span style={{ color: 'white' }}>Admin</span> <span style={{ color: '#10b981' }}>Panel</span>
        </Link>
        <button className="mobile-menu-btn" onClick={toggleMenu}>
          ☰
        </button>
        <ul className={`nav-links ${isMobileMenuOpen ? 'show' : ''}`}>
          <li><Link to="/admin" className={isActive('/admin')} onClick={() => setIsMobileMenuOpen(false)}>Dashboard</Link></li>
          <li><Link to="/admin/users" className={isActive('/admin/users')} onClick={() => setIsMobileMenuOpen(false)}>Users</Link></li>
          <li><Link to="/admin/doctors" className={isActive('/admin/doctors')} onClick={() => setIsMobileMenuOpen(false)}>Doctors</Link></li>
          <li><Link to="/admin/services" className={isActive('/admin/services')} onClick={() => setIsMobileMenuOpen(false)}>Services</Link></li>
          <li><Link to="/admin/appointments" className={isActive('/admin/appointments')} onClick={() => setIsMobileMenuOpen(false)}>Appointments</Link></li>
          <li><Link to="/admin/login-history" className={isActive('/admin/login-history')} onClick={() => setIsMobileMenuOpen(false)}>Login History</Link></li>
          <li><Link to="/admin/payments" className={isActive('/admin/payments')} onClick={() => setIsMobileMenuOpen(false)}>Payments</Link></li>
          <li><Link to="/admin/admins" className={isActive('/admin/admins')} onClick={() => setIsMobileMenuOpen(false)}>Admin Management</Link></li>
          <li><Link to="/admin/reports" className={isActive('/admin/reports')} onClick={() => setIsMobileMenuOpen(false)}>Reports</Link></li>
          <li>
            <Link to="/login" className="btn btn-outline" style={{ color: 'white', borderColor: 'white', marginLeft: '1rem' }} onClick={() => setIsMobileMenuOpen(false)}>
              Login
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default AdminNavbar;
