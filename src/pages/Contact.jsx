import React from 'react';
import GlassCard from '../components/GlassCard';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent successfully!');
  };

  return (
    <>
      <header style={{ background: 'var(--color-primary-dark)', color: 'white', padding: '2rem 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ color: 'white', marginBottom: '0.35rem', fontSize: '1.8rem' }}>Contact Us</h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', margin: 0, fontSize: '16px' }}>We're here to help. Get in touch with our team.</p>
        </div>
      </header>

      <section style={{ padding: '2rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            
            <div style={{ padding: '1rem' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Get in Touch</h2>
              <p style={{ color: 'var(--color-text-light)', marginBottom: '1.5rem', fontSize: '15.5px' }}>
                Whether you have a question about our services, appointments, or doctors, our team is ready to answer all your questions.
              </p>
              
              <div style={{ marginBottom: '1.25rem' }}>
                <h4 style={{ color: 'var(--color-primary)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '16px' }}>
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg> 
                  Address
                </h4>
                <p style={{ margin: 0, fontSize: '15px' }}>Jaipur, Rajasthan, India</p>
              </div>
              
              <div style={{ marginBottom: '1.25rem' }}>
                <h4 style={{ color: 'var(--color-primary)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '16px' }}>
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> 
                  Phone
                </h4>
                <p style={{ margin: 0, fontSize: '15px' }}>+91 98765 43210</p>
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ color: 'var(--color-primary)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '16px' }}>
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg> 
                  Email
                </h4>
                <p style={{ margin: 0, fontSize: '15px' }}>medicare@gmail.com</p>
              </div>

              <div style={{ width: '100%', height: '220px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
                <iframe 
                  src="https://maps.google.com/maps?q=Medicare%20Hospital%20Jaipur&t=&z=13&ie=UTF8&iwloc=&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy"
                  title="Hospital Location">
                </iframe>
              </div>
            </div>

            <GlassCard style={{ padding: '1.75rem' }}>
              <h3 style={{ marginBottom: '1.25rem', fontSize: '1.35rem' }}>Send a Message</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Your Name</label>
                  <input type="text" id="name" className="form-control" required placeholder="John Doe" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input type="email" id="email" className="form-control" required placeholder="john@example.com" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Subject</label>
                  <input type="text" id="subject" className="form-control" required placeholder="How can we help?" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea id="message" className="form-control" rows="4" required placeholder="Type your message here..."></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>Send Message</button>
              </form>
            </GlassCard>

          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
