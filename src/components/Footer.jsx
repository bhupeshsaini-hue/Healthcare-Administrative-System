import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer mt-3">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand Info */}
          <div>
            <div className="footer-logo">
              <img src="/assets/logo.png" alt="MediCare+ Logo" style={{ borderRadius: '5px' }} />
              <div>
                <span style={{ display: 'block', lineHeight: '1.2' }}><span style={{ color: '#10b981' }}>MediCare+</span></span>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', fontWeight: 'normal' }}>Healthcare Solutions</span>
              </div>
            </div>
            <p style={{ fontStyle: 'italic', color: 'var(--color-primary-dark)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: '1.6' }}>
              Your trusted partner in healthcare innovation. We're committed to providing exceptional medical care with cutting-edge technology and compassionate service.
            </p>
            <div className="footer-contact-item">
              <div style={{ width: '24px', height: '24px', background: 'var(--color-bg-white)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <span>+91 98765 43210</span>
            </div>
            <div className="footer-contact-item">
              <div style={{ width: '24px', height: '24px', background: 'var(--color-bg-white)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <span>medicare@gmail.com</span>
            </div>
            <div className="footer-contact-item">
              <div style={{ width: '24px', height: '24px', background: 'var(--color-bg-white)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </div>
              <span>Jaipur, India</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><div style={{ color: 'var(--color-primary)', fontSize: '0.8rem', marginRight: '5px' }}>➔</div><Link to="/">Home</Link></li>
              <li><div style={{ color: 'var(--color-primary)', fontSize: '0.8rem', marginRight: '5px' }}>➔</div><Link to="/doctors">Doctors</Link></li>
              <li><div style={{ color: 'var(--color-primary)', fontSize: '0.8rem', marginRight: '5px' }}>➔</div><Link to="/services">Services</Link></li>
              <li><div style={{ color: 'var(--color-primary)', fontSize: '0.8rem', marginRight: '5px' }}>➔</div><Link to="/contact">Contact</Link></li>
              <li><div style={{ color: 'var(--color-primary)', fontSize: '0.8rem', marginRight: '5px' }}>➔</div><Link to="/appointments">Appointments</Link></li>
              <li><div style={{ color: 'var(--color-primary)', fontSize: '0.8rem', marginRight: '5px' }}>➔</div><Link to="/doctorpanellogin">Doctor Portal</Link></li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h4>Our Services</h4>
            <ul>
              <li><div style={{ color: 'var(--color-primary)', fontSize: '1.2rem', marginRight: '5px' }}>•</div><Link to="/services">Blood Pressure Check</Link></li>
              <li><div style={{ color: 'var(--color-primary)', fontSize: '1.2rem', marginRight: '5px' }}>•</div><Link to="/services">Blood Sugar Test</Link></li>
              <li><div style={{ color: 'var(--color-primary)', fontSize: '1.2rem', marginRight: '5px' }}>•</div><Link to="/services">Full Blood Count</Link></li>
              <li><div style={{ color: 'var(--color-primary)', fontSize: '1.2rem', marginRight: '5px' }}>•</div><Link to="/services">X-Ray Scan</Link></li>
            </ul>
          </div>

          {/* Column 4: Stay Connected */}
          <div>
            <h4>Stay Connected</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-primary-dark)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
              Subscribe for health tips, medical updates, and wellness insights delivered to your inbox.
            </p>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email" />
              <button type="button">Subscribe <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg></button>
            </div>
            <div className="social-icons">
              <a href="#" title="Facebook">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" title="Twitter">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
              </a>
              <a href="#" title="Instagram">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" title="LinkedIn">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="#" title="YouTube">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} MediCare+. All rights reserved.</p>
          <p style={{ margin: 0, fontWeight: '500', color: 'var(--color-primary-dark)' }}>
            Designed by <span style={{ color: 'var(--color-primary)' }}>Medicare Team</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
