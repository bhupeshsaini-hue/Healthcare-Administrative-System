import React from 'react';
import { Link } from 'react-router-dom';
import GlassCard from '../components/GlassCard';

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <header className="hero" style={{
        position: 'relative',
        background: 'linear-gradient(135deg, rgba(0, 119, 182, 0.1), rgba(0, 180, 216, 0.1))',
        padding: '160px 0 100px 0',
        overflow: 'hidden'
      }}>
        <div className="container" style={{
          position: 'relative',
          zIndex: 1,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          alignItems: 'center'
        }}>
          <div className="hero-content animate-on-scroll visible">
            <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>Your Health, Our Priority.</h1>
            <p style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>Experience world-class healthcare with MediCare. We bring together modern technology and compassionate professionals to heal you.</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/appointments" className="btn btn-primary">Book an Appointment</Link>
              <Link to="/services" className="btn btn-outline">Explore Services</Link>
            </div>
          </div>
          <div className="hero-image animate-on-scroll visible" style={{ position: 'relative', transitionDelay: '0.2s' }}>
            <img src="/assets/hero.png" alt="Modern Hospital" style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '20px', boxShadow: 'var(--shadow-lg)', display: 'block' }} />
            <GlassCard style={{ position: 'absolute', bottom: '-20px', left: '-20px', padding: '1.5rem' }}>
              <h4 style={{ margin: 0, color: 'var(--color-primary-dark)' }}>24/7 Support</h4>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>Always here for you</p>
            </GlassCard>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="container" style={{ marginTop: '-50px', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          <GlassCard animate className="text-center">
            <h3 style={{ fontSize: '2.5rem', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>50+</h3>
            <p>Specialist Doctors</p>
          </GlassCard>
          <GlassCard animate delay={0.1} className="text-center">
            <h3 style={{ fontSize: '2.5rem', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>10k+</h3>
            <p>Happy Patients</p>
          </GlassCard>
          <GlassCard animate delay={0.2} className="text-center">
            <h3 style={{ fontSize: '2.5rem', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>15+</h3>
            <p>Years Experience</p>
          </GlassCard>
        </div>
      </section>

      {/* Certifications Marquee */}
      <section className="container text-center mt-3 mb-3 animate-on-scroll visible">
        <h2 className="heading-with-lines">CERTIFIED & EXCELLENCE</h2>
        <p>Government recognized and internationally accredited healthcare standards</p>
        <div className="certified-pill">
          <span className="dot"></span> OFFICIALLY CERTIFIED
        </div>
        
        <div className="marquee-container">
          <div className="marquee-content">
            {/* First set */}
            <div className="marquee-item"><img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Gov" style={{ height: '80px', objectFit: 'contain' }}/><span>Government Approved</span></div>
            <div className="marquee-item"><img src="https://upload.wikimedia.org/wikipedia/commons/d/df/Quality_Council_of_India_Logo_2.png" alt="QCI/NABH" style={{ height: '80px', objectFit: 'contain' }}/><span>QCI Accredited</span></div>
            <div className="marquee-item"><img src="https://upload.wikimedia.org/wikipedia/commons/b/be/National_Medical_Commission_logo_%282023%29.jpg" alt="NMC" style={{ height: '80px', objectFit: 'contain' }}/><span>Medical Council</span></div>
            <div className="marquee-item">
              <svg width="80" height="80" viewBox="0 0 100 100" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}>
                <circle cx="50" cy="50" r="45" fill="#0077b6" />
                <circle cx="50" cy="50" r="38" fill="none" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
                <text x="50" y="45" fontFamily="Arial" fontSize="24" fontWeight="bold" fill="white" textAnchor="middle">ISO</text>
                <text x="50" y="65" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">9001</text>
              </svg>
              <span>ISO 9001 Certified</span>
            </div>
            <div className="marquee-item">
              <svg width="80" height="80" viewBox="0 0 100 100" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}>
                <circle cx="50" cy="50" r="45" fill="#ef4444" />
                <rect x="40" y="25" width="20" height="50" fill="white" rx="4" />
                <rect x="25" y="40" width="50" height="20" fill="white" rx="4" />
              </svg>
              <span>Emergency Care</span>
            </div>
            <div className="marquee-item"><img src="https://upload.wikimedia.org/wikipedia/commons/c/c2/WHO_logo.svg" alt="WHO" style={{ height: '80px', objectFit: 'contain' }}/><span>WHO Standards</span></div>
            
            {/* Duplicated for seamless scrolling */}
            <div className="marquee-item"><img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Gov" style={{ height: '80px', objectFit: 'contain' }}/><span>Government Approved</span></div>
            <div className="marquee-item"><img src="https://upload.wikimedia.org/wikipedia/commons/d/df/Quality_Council_of_India_Logo_2.png" alt="QCI/NABH" style={{ height: '80px', objectFit: 'contain' }}/><span>QCI Accredited</span></div>
            <div className="marquee-item"><img src="https://upload.wikimedia.org/wikipedia/commons/b/be/National_Medical_Commission_logo_%282023%29.jpg" alt="NMC" style={{ height: '80px', objectFit: 'contain' }}/><span>Medical Council</span></div>
            <div className="marquee-item">
              <svg width="80" height="80" viewBox="0 0 100 100" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}>
                <circle cx="50" cy="50" r="45" fill="#0077b6" />
                <circle cx="50" cy="50" r="38" fill="none" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
                <text x="50" y="45" fontFamily="Arial" fontSize="24" fontWeight="bold" fill="white" textAnchor="middle">ISO</text>
                <text x="50" y="65" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">9001</text>
              </svg>
              <span>ISO 9001 Certified</span>
            </div>
            <div className="marquee-item">
              <svg width="80" height="80" viewBox="0 0 100 100" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}>
                <circle cx="50" cy="50" r="45" fill="#ef4444" />
                <rect x="40" y="25" width="20" height="50" fill="white" rx="4" />
                <rect x="25" y="40" width="50" height="20" fill="white" rx="4" />
              </svg>
              <span>Emergency Care</span>
            </div>
            <div className="marquee-item"><img src="https://upload.wikimedia.org/wikipedia/commons/c/c2/WHO_logo.svg" alt="WHO" style={{ height: '80px', objectFit: 'contain' }}/><span>WHO Standards</span></div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="container mt-3 mb-3 text-center" style={{ maxWidth: '800px', margin: '0 auto', padding: 'var(--spacing-xl) 0' }}>
        <div className="animate-on-scroll visible">
          <h2>Why Choose MediCare?</h2>
          <p>We are a state-of-the-art medical facility dedicated to providing comprehensive care. Our team of renowned experts utilizes cutting-edge medical technology in a comforting environment to ensure the best outcomes for our patients.</p>
        </div>
      </section>

      {/* Meet Our Specialists (Home Preview) */}
      <section className="container mt-3 mb-3 animate-on-scroll visible">
        <h2 className="heading-with-lines text-center" style={{ marginBottom: '2rem' }}>OUR SPECIALISTS</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <GlassCard>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <img src="/assets/doctors/doc1.jpg" alt="Dr. Anjali Sharma" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover' }} />
              <div>
                <h3 style={{ color: 'var(--color-primary-dark)', margin: 0 }}>Dr. Anjali Sharma</h3>
                <p style={{ color: 'var(--color-text-light)', margin: 0 }}>Cardiologist</p>
              </div>
            </div>
            <p>Over 20 years of experience in cardiovascular health.</p>
          </GlassCard>
          <GlassCard>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <img src="/assets/doctors/doc2.jpg" alt="Dr. Rajesh Kumar" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover' }} />
              <div>
                <h3 style={{ color: 'var(--color-primary-dark)', margin: 0 }}>Dr. Rajesh Kumar</h3>
                <p style={{ color: 'var(--color-text-light)', margin: 0 }}>Neurologist</p>
              </div>
            </div>
            <p>Specializes in advanced neurological disorders.</p>
          </GlassCard>
          <GlassCard>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <img src="/assets/doctors/doc3.jpg" alt="Dr. Priya Desai" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover' }} />
              <div>
                <h3 style={{ color: 'var(--color-primary-dark)', margin: 0 }}>Dr. Priya Desai</h3>
                <p style={{ color: 'var(--color-text-light)', margin: 0 }}>Pediatrician</p>
              </div>
            </div>
            <p>Dedicated to the well-being and health of children.</p>
          </GlassCard>
        </div>
        <div className="text-center mt-2">
          <Link to="/doctors" className="btn btn-outline">Meet All Doctors</Link>
        </div>
      </section>

      {/* Voices of Trust (Testimonials) */}
      <section className="testimonials-section">
        <div className="container">
          <div className="text-center">
            <h2 style={{ fontSize: '2.5rem', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>Voices of Trust</h2>
            <p style={{ color: 'var(--color-text-light)' }}>Real stories from doctors and patients sharing their positive experiences with our healthcare platform.</p>
          </div>

          <div className="testimonials-grid">
            {/* Medical Professionals Column */}
            <div className="testimonial-col" style={{ background: '#f0f5ff', borderColor: '#c3d2f5' }}>
              <div className="testimonial-col-header" style={{ color: '#2563eb', borderBottomColor: '#c3d2f5' }}>
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" style={{verticalAlign:'middle', marginRight:'8px'}}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle><path d="M12 11v3M10 12.5h4"></path></svg> Medical Professionals
              </div>
              
              <div className="testimonial-card">
                <div className="testimonial-user">
                  <div className="testimonial-user-info">
                    <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', color: '#1e3a8a' }}>
                      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle><path d="M12 11v3M10 12.5h4"></path></svg>
                    </div>
                    <div>
                      <h4 style={{ margin: 0, color: '#1e3a8a' }}>Dr. Vikram Singh</h4>
                      <small style={{ color: '#64748b' }}>Pediatrician</small>
                    </div>
                  </div>
                  <div className="testimonial-stars">★★★★☆</div>
                </div>
                <p className="testimonial-quote">"This platform has streamlined our clinic operations significantly. Patient management is much more organized."</p>
              </div>

              <div className="testimonial-card">
                <div className="testimonial-user">
                  <div className="testimonial-user-info">
                    <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', color: '#1e3a8a' }}>
                      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle><path d="M12 11v3M10 12.5h4"></path></svg>
                    </div>
                    <div>
                      <h4 style={{ margin: 0, color: '#1e3a8a' }}>Dr. Sneha Patel</h4>
                      <small style={{ color: '#64748b' }}>Dermatologist</small>
                    </div>
                  </div>
                  <div className="testimonial-stars">★★★★★</div>
                </div>
                <p className="testimonial-quote">"Excellent platform for managing appointments. Automated reminders reduce no-shows dramatically."</p>
              </div>
            </div>

            {/* Patients Column */}
            <div className="testimonial-col" style={{ background: '#f0fdf4', borderColor: '#bbf7d0' }}>
              <div className="testimonial-col-header" style={{ color: '#16a34a', borderBottomColor: '#bbf7d0' }}>
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" style={{verticalAlign:'middle', marginRight:'8px'}}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> Patients
              </div>

              <div className="testimonial-card" style={{ borderLeftColor: '#16a34a' }}>
                <div className="testimonial-user">
                  <div className="testimonial-user-info">
                    <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', color: '#14532d' }}>
                      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    </div>
                    <div>
                      <h4 style={{ margin: 0, color: '#14532d' }}>Rahul Gupta</h4>
                      <small style={{ color: '#64748b' }}>Patient</small>
                    </div>
                  </div>
                  <div className="testimonial-stars">★★★★★</div>
                </div>
                <p className="testimonial-quote">"The wait time has reduced significantly since using this platform. Very convenient and user-friendly!"</p>
              </div>

              <div className="testimonial-card" style={{ borderLeftColor: '#16a34a' }}>
                <div className="testimonial-user">
                  <div className="testimonial-user-info">
                    <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', color: '#14532d' }}>
                      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    </div>
                    <div>
                      <h4 style={{ margin: 0, color: '#14532d' }}>Arjun Mehta</h4>
                      <small style={{ color: '#64748b' }}>Patient</small>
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
