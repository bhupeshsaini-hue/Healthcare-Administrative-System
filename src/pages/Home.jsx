import React from 'react';
import { Link } from 'react-router-dom';
import GlassCard from '../components/GlassCard';

const Home = () => {
  return (
    <>
      {/* Hero Section - Compact & Fully Visible Above Fold */}
      <header className="hero" style={{
        position: 'relative',
        background: 'linear-gradient(135deg, rgba(0, 119, 182, 0.08), rgba(0, 180, 216, 0.08))',
        padding: '1.75rem 0',
        overflow: 'hidden'
      }}>
        <div className="container" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          alignItems: 'center'
        }}>
          <div className="hero-content">
            <h1 style={{ fontSize: '1.9rem', marginBottom: '0.6rem', lineHeight: '1.2' }}>
              Your Health, Our Priority.
            </h1>
            <p style={{ fontSize: '1rem', marginBottom: '1.25rem', lineHeight: '1.5' }}>
              Experience world-class healthcare with MediCare. We bring together modern technology and compassionate professionals to heal you.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <Link to="/appointments" className="btn btn-primary">Book an Appointment</Link>
              <Link to="/services" className="btn btn-outline">Explore Services</Link>
            </div>
          </div>
          <div className="hero-image" style={{ textAlign: 'center' }}>
            <img 
              src="/assets/hero.png" 
              alt="Modern Hospital" 
              style={{ 
                width: '100%', 
                maxWidth: '400px', 
                height: '250px', 
                objectFit: 'cover', 
                borderRadius: '16px', 
                boxShadow: 'var(--shadow-md)', 
                margin: '0 auto',
                display: 'block'
              }} 
            />
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section style={{ padding: '1.75rem 0', background: '#ffffff' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
            <GlassCard className="text-center" style={{ padding: '1.25rem' }}>
              <h3 style={{ fontSize: '1.8rem', color: 'var(--color-primary)', marginBottom: '0.2rem' }}>50+</h3>
              <p style={{ margin: 0, fontWeight: '500', fontSize: '15px' }}>Specialist Doctors</p>
            </GlassCard>
            <GlassCard className="text-center" style={{ padding: '1.25rem' }}>
              <h3 style={{ fontSize: '1.8rem', color: 'var(--color-primary)', marginBottom: '0.2rem' }}>10k+</h3>
              <p style={{ margin: 0, fontWeight: '500', fontSize: '15px' }}>Happy Patients</p>
            </GlassCard>
            <GlassCard className="text-center" style={{ padding: '1.25rem' }}>
              <h3 style={{ fontSize: '1.8rem', color: 'var(--color-primary)', marginBottom: '0.2rem' }}>15+</h3>
              <p style={{ margin: 0, fontWeight: '500', fontSize: '15px' }}>Years Experience</p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Certifications Marquee */}
      <section style={{ padding: '1.75rem 0', background: 'var(--color-bg-light)', textAlign: 'center' }}>
        <div className="container">
          <h2 className="heading-with-lines">CERTIFIED & EXCELLENCE</h2>
          <p style={{ fontSize: '15px', margin: '0 0 0.5rem 0' }}>Government recognized and internationally accredited healthcare standards</p>
          <div className="certified-pill">
            <span className="dot"></span> OFFICIALLY CERTIFIED
          </div>
          
          <div className="marquee-container">
            <div className="marquee-content">
              <div className="marquee-item"><img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Gov" /><span>Government Approved</span></div>
              <div className="marquee-item"><img src="https://upload.wikimedia.org/wikipedia/commons/d/df/Quality_Council_of_India_Logo_2.png" alt="QCI/NABH" /><span>QCI Accredited</span></div>
              <div className="marquee-item"><img src="https://upload.wikimedia.org/wikipedia/commons/b/be/National_Medical_Commission_logo_%282023%29.jpg" alt="NMC" /><span>Medical Council</span></div>
              <div className="marquee-item"><img src="https://upload.wikimedia.org/wikipedia/commons/c/c2/WHO_logo.svg" alt="WHO" /><span>WHO Standards</span></div>
              {/* Duplicate for smooth scroll */}
              <div className="marquee-item"><img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Gov" /><span>Government Approved</span></div>
              <div className="marquee-item"><img src="https://upload.wikimedia.org/wikipedia/commons/d/df/Quality_Council_of_India_Logo_2.png" alt="QCI/NABH" /><span>QCI Accredited</span></div>
              <div className="marquee-item"><img src="https://upload.wikimedia.org/wikipedia/commons/b/be/National_Medical_Commission_logo_%282023%29.jpg" alt="NMC" /><span>Medical Council</span></div>
              <div className="marquee-item"><img src="https://upload.wikimedia.org/wikipedia/commons/c/c2/WHO_logo.svg" alt="WHO" /><span>WHO Standards</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section style={{ padding: '2rem 0', background: '#ffffff' }}>
        <div className="container text-center" style={{ maxWidth: '800px' }}>
          <h2>Why Choose MediCare?</h2>
          <p style={{ fontSize: '16px', lineHeight: '1.5' }}>
            We are a state-of-the-art medical facility dedicated to providing comprehensive care. Our team of renowned experts utilizes cutting-edge medical technology in a comforting environment to ensure the best outcomes for our patients.
          </p>
        </div>
      </section>

      {/* Meet Our Specialists (Home Preview) */}
      <section style={{ padding: '2rem 0', background: 'var(--color-bg-light)' }}>
        <div className="container">
          <h2 className="heading-with-lines text-center" style={{ marginBottom: '1.5rem' }}>OUR SPECIALISTS</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            <GlassCard>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.75rem' }}>
                <img 
                  src="/assets/doctors/doc1.jpg" 
                  alt="Dr. Anjali Sharma" 
                  style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }} 
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200'; }}
                />
                <div>
                  <h3 style={{ color: 'var(--color-primary-dark)', margin: 0, fontSize: '1.1rem' }}>Dr. Anjali Sharma</h3>
                  <p style={{ color: 'var(--color-primary)', margin: 0, fontSize: '14px', fontWeight: '600' }}>Cardiologist</p>
                </div>
              </div>
              <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--color-text-light)' }}>Over 20 years of experience in cardiovascular health.</p>
            </GlassCard>

            <GlassCard>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.75rem' }}>
                <img 
                  src="/assets/doctors/doc2.jpg" 
                  alt="Dr. Rajesh Kumar" 
                  style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }} 
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1594824436998-d40ee197e44c?w=200'; }}
                />
                <div>
                  <h3 style={{ color: 'var(--color-primary-dark)', margin: 0, fontSize: '1.1rem' }}>Dr. Rajesh Kumar</h3>
                  <p style={{ color: 'var(--color-primary)', margin: 0, fontSize: '14px', fontWeight: '600' }}>Neurologist</p>
                </div>
              </div>
              <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--color-text-light)' }}>Specializes in advanced neurological disorders.</p>
            </GlassCard>

            <GlassCard>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.75rem' }}>
                <img 
                  src="/assets/doctors/doc3.jpg" 
                  alt="Dr. Priya Desai" 
                  style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }} 
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200'; }}
                />
                <div>
                  <h3 style={{ color: 'var(--color-primary-dark)', margin: 0, fontSize: '1.1rem' }}>Dr. Priya Desai</h3>
                  <p style={{ color: 'var(--color-primary)', margin: 0, fontSize: '14px', fontWeight: '600' }}>Pediatrician</p>
                </div>
              </div>
              <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--color-text-light)' }}>Dedicated to the well-being and health of children.</p>
            </GlassCard>
          </div>
          <div className="text-center mt-2">
            <Link to="/doctors" className="btn btn-outline" style={{ fontSize: '15px' }}>Meet All Doctors</Link>
          </div>
        </div>
      </section>

      {/* Voices of Trust (Testimonials) */}
      <section className="testimonials-section">
        <div className="container">
          <div className="text-center">
            <h2 style={{ fontSize: '1.5rem', color: 'var(--color-primary-dark)', marginBottom: '0.35rem' }}>Voices of Trust</h2>
            <p style={{ fontSize: '15px' }}>Real stories from doctors and patients sharing their positive experiences with our healthcare platform.</p>
          </div>

          <div className="testimonials-grid">
            {/* Medical Professionals Column */}
            <div className="testimonial-col">
              <div className="testimonial-col-header">
                Medical Professionals
              </div>
              
              <div className="testimonial-card">
                <div className="testimonial-user">
                  <div className="testimonial-user-info">
                    <div>
                      <h4 style={{ margin: 0, fontSize: '15px' }}>Dr. Vikram Singh</h4>
                      <small style={{ color: 'var(--color-text-light)' }}>Pediatrician</small>
                    </div>
                  </div>
                  <div className="testimonial-stars">★★★★☆</div>
                </div>
                <p className="testimonial-quote">"This platform has streamlined our clinic operations significantly. Patient management is much more organized."</p>
              </div>

              <div className="testimonial-card">
                <div className="testimonial-user">
                  <div className="testimonial-user-info">
                    <div>
                      <h4 style={{ margin: 0, fontSize: '15px' }}>Dr. Sneha Patel</h4>
                      <small style={{ color: 'var(--color-text-light)' }}>Dermatologist</small>
                    </div>
                  </div>
                  <div className="testimonial-stars">★★★★★</div>
                </div>
                <p className="testimonial-quote">"Excellent platform for managing appointments. Automated reminders reduce no-shows dramatically."</p>
              </div>
            </div>

            {/* Patients Column */}
            <div className="testimonial-col">
              <div className="testimonial-col-header">
                Patients
              </div>

              <div className="testimonial-card">
                <div className="testimonial-user">
                  <div className="testimonial-user-info">
                    <div>
                      <h4 style={{ margin: 0, fontSize: '15px' }}>Rahul Gupta</h4>
                      <small style={{ color: 'var(--color-text-light)' }}>Patient</small>
                    </div>
                  </div>
                  <div className="testimonial-stars">★★★★★</div>
                </div>
                <p className="testimonial-quote">"The wait time has reduced significantly since using this platform. Very convenient and user-friendly!"</p>
              </div>

              <div className="testimonial-card">
                <div className="testimonial-user">
                  <div className="testimonial-user-info">
                    <div>
                      <h4 style={{ margin: 0, fontSize: '15px' }}>Arjun Mehta</h4>
                      <small style={{ color: 'var(--color-text-light)' }}>Patient</small>
                    </div>
                  </div>
                  <div className="testimonial-stars">★★★★★</div>
                </div>
                <p className="testimonial-quote">"Scheduling appointments has never been easier. The interface is intuitive and reminders are very helpful!"</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
