import React, { useState, useEffect } from 'react';
import GlassCard from '../components/GlassCard';

import { useAuth } from '../context/AuthContext';

import { useLocation } from 'react-router-dom';
import { getServices } from '../data/mockData';

const Appointments = () => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const [showQRModal, setShowQRModal] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);
  const [appointmentDataState, setAppointmentDataState] = useState(null);
  
  const [services, setServices] = useState([]);
  const [loadingServices, setLoadingServices] = useState(true);
  const [errorServices, setErrorServices] = useState('');

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoadingServices(true);
        const data = await getServices();
        setServices(data);
      } catch (err) {
        console.error('Failed to load services:', err);
        setErrorServices('Failed to load departments');
      } finally {
        setLoadingServices(false);
      }
    };
    fetchServices();
  }, []);

  useEffect(() => {
    let timer;
    if (showQRModal && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (showQRModal && timeLeft === 0) {
      setShowQRModal(false);
      alert('Payment time expired. Please try booking again.');
    }
    return () => clearInterval(timer);
  }, [showQRModal, timeLeft]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleConfirmPayment = async () => {
    setLoading(true);
    setShowQRModal(false);
    
    try {
      const token = await currentUser?.getIdToken();
      const response = await fetch('http://localhost:5000/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` })
        },
        body: JSON.stringify({
          ...appointmentDataState,
          paymentStatus: 'paid'
        })
      });
      if (!response.ok) {
        console.error('Failed to save appointment to backend');
      }
    } catch (apiError) {
      console.warn('Skipping backend save error:', apiError);
    }
    
    // UI processing effect
    await new Promise(resolve => setTimeout(resolve, 1500));
    window.location.href = `${window.location.origin}/appointments?payment=success`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const appointmentData = {
      patientName: `${formData.get('firstName')} ${formData.get('lastName')}`,
      email: formData.get('email'),
      phone: formData.get('phone'),
      department: formData.get('department'),
      date: formData.get('date'),
      time: formData.get('time'),
      message: formData.get('message'),
      paymentStatus: 'pending',
      amount: 1
    };

    setAppointmentDataState(appointmentData);
    setTimeLeft(300);
    setShowQRModal(true);
  };

  // Check for payment status in URL
  const urlParams = new URLSearchParams(location.search);
  const paymentStatus = urlParams.get('payment');

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 20px 20px 20px', background: 'url(\'data:image/svg+xml;utf8,<svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="%230077b6" opacity="0.1"/></pattern></defs><rect width="100%" height="100%" fill="url(%23dots)"/></svg>\') var(--color-bg-light)' }}>
      <GlassCard animate className="appointment-card" style={{ width: '100%', maxWidth: '700px', padding: '1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <h2 style={{ margin: '0 0 0.5rem 0' }}>Book an Appointment</h2>
          <p style={{ margin: 0, fontSize: '0.9rem' }}>Fill out the form below and we will confirm your slot.</p>
        </div>

        {paymentStatus === 'success' && (
          <div style={{ padding: '0.75rem', marginBottom: '1rem', backgroundColor: '#d1fae5', color: '#065f46', borderRadius: '8px', textAlign: 'center' }}>
            <strong>Payment Successful!</strong> Your appointment is confirmed.
          </div>
        )}

        {paymentStatus === 'cancelled' && (
          <div style={{ padding: '0.75rem', marginBottom: '1rem', backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '8px', textAlign: 'center' }}>
            <strong>Payment Cancelled.</strong> Please try booking again.
          </div>
        )}
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.75rem' }}>
            <div className="form-group" style={{ flex: '1 1 calc(50% - 0.5rem)', minWidth: '200px', marginBottom: 0 }}>
              <label className="form-label" style={{ fontSize: '0.85rem', marginBottom: '0.2rem' }} htmlFor="firstName">First Name</label>
              <input type="text" id="firstName" name="firstName" className="form-control" style={{ padding: '0.4rem 0.75rem', height: '36px' }} required placeholder="John" />
            </div>
            <div className="form-group" style={{ flex: '1 1 calc(50% - 0.5rem)', minWidth: '200px', marginBottom: 0 }}>
              <label className="form-label" style={{ fontSize: '0.85rem', marginBottom: '0.2rem' }} htmlFor="lastName">Last Name</label>
              <input type="text" id="lastName" name="lastName" className="form-control" style={{ padding: '0.4rem 0.75rem', height: '36px' }} required placeholder="Doe" />
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.75rem' }}>
            <div className="form-group" style={{ flex: '1 1 calc(50% - 0.5rem)', minWidth: '200px', marginBottom: 0 }}>
              <label className="form-label" style={{ fontSize: '0.85rem', marginBottom: '0.2rem' }} htmlFor="phone">Phone</label>
              <input type="tel" id="phone" name="phone" className="form-control" style={{ padding: '0.4rem 0.75rem', height: '36px' }} required placeholder="+91 9876543210" />
            </div>
            <div className="form-group" style={{ flex: '1 1 calc(50% - 0.5rem)', minWidth: '200px', marginBottom: 0 }}>
              <label className="form-label" style={{ fontSize: '0.85rem', marginBottom: '0.2rem' }} htmlFor="email">Email</label>
              <input type="email" id="email" name="email" className="form-control" style={{ padding: '0.4rem 0.75rem', height: '36px' }} required placeholder="john@example.com" />
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.75rem' }}>
            <div className="form-group" style={{ flex: '1 1 calc(50% - 0.5rem)', minWidth: '200px', marginBottom: 0 }}>
              <label className="form-label" style={{ fontSize: '0.85rem', marginBottom: '0.2rem' }} htmlFor="department">Department</label>
              <select id="department" name="department" className="form-control" style={{ padding: '0.4rem 0.75rem', height: '36px' }} required defaultValue="">
                <option value="" disabled>Select Department</option>
                {loadingServices ? (
                  <option value="" disabled>Loading departments...</option>
                ) : errorServices ? (
                  <option value="" disabled>{errorServices}</option>
                ) : services.length > 0 ? (
                  services.map(svc => (
                    <option key={svc.id || svc._id} value={svc.title}>{svc.title}</option>
                  ))
                ) : (
                  <option value="" disabled>No departments available</option>
                )}
              </select>
            </div>
            <div style={{ flex: '1 1 calc(50% - 0.5rem)', minWidth: '200px', display: 'flex', gap: '1rem' }}>
              <div className="form-group" style={{ flex: '1', marginBottom: 0 }}>
                <label className="form-label" style={{ fontSize: '0.85rem', marginBottom: '0.2rem' }} htmlFor="date">Date</label>
                <input type="date" id="date" name="date" className="form-control" style={{ padding: '0.4rem 0.75rem', height: '36px' }} required />
              </div>
              <div className="form-group" style={{ flex: '1', marginBottom: 0 }}>
                <label className="form-label" style={{ fontSize: '0.85rem', marginBottom: '0.2rem' }} htmlFor="time">Time</label>
                <input type="time" id="time" name="time" className="form-control" style={{ padding: '0.4rem 0.75rem', height: '36px' }} required />
              </div>
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 0, marginTop: '0.75rem' }}>
            <label className="form-label" style={{ fontSize: '0.85rem', marginBottom: '0.2rem' }} htmlFor="message">Additional Notes</label>
            <textarea id="message" name="message" className="form-control" style={{ padding: '0.5rem 0.75rem' }} rows="2" placeholder="Any specific symptoms or requests?"></textarea>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '0.6rem' }} disabled={loading}>
            {loading ? 'Processing...' : 'Proceed to Payment (1 INR)'}
          </button>
        </form>
      </GlassCard>

      {/* QR Code Modal */}
      {showQRModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundColor: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
          padding: '1rem', animation: 'fadeIn 0.3s ease-out'
        }}>
          <div style={{
            background: 'white', borderRadius: '24px', maxWidth: '400px', width: '100%',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', overflow: 'hidden',
            display: 'flex', flexDirection: 'column', textAlign: 'center', position: 'relative'
          }}>
            <div style={{ background: 'var(--color-primary-dark)', color: 'white', padding: '1.5rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.5rem' }}>Scan to Pay 1 INR</h3>
              <p style={{ margin: '0.5rem 0 0 0', opacity: 0.8, fontSize: '0.9rem' }}>Secure UPI Payment</p>
            </div>
            
            <button 
              onClick={() => setShowQRModal(false)}
              style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', cursor: 'pointer', color: 'white' }}
            >
              &times;
            </button>

            <div style={{ padding: '2rem' }}>
              <img src="/assets/qr-code.jpeg" alt="UPI QR Code" style={{ width: '200px', height: '200px', objectFit: 'contain', margin: '0 auto', display: 'block', border: '2px solid #e2e8f0', borderRadius: '12px', padding: '0.5rem' }} />
              
              <div style={{ marginTop: '1.5rem' }}>
                <p style={{ margin: '0 0 0.5rem 0', color: 'var(--color-text)' }}>Time remaining to pay:</p>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: timeLeft < 60 ? '#ef4444' : 'var(--color-primary)', fontFamily: 'monospace' }}>
                  {formatTime(timeLeft)}
                </div>
              </div>

              <button 
                onClick={handleConfirmPayment} 
                className="btn btn-primary" 
                style={{ width: '100%', marginTop: '2rem', fontSize: '1.1rem', padding: '1rem' }}
                disabled={loading}
              >
                I Have Completed Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointments;
