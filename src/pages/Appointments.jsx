import React, { useState, useEffect } from 'react';
import GlassCard from '../components/GlassCard';
import { useAuth } from '../context/AuthContext';
import { useLocation } from 'react-router-dom';
import { getServices, getDoctors, createAppointment } from '../data/mockData';

const DEFAULT_SPECIALIZATIONS = [
  'Cardiology',
  'Neurology',
  'Pediatrics',
  'Orthopedics',
  'Dermatology',
  'General Surgery',
  'Ophthalmology',
  'Gynecology',
  'ENT',
  'General Checkup'
];

const Appointments = () => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const [showQRModal, setShowQRModal] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);
  const [appointmentDataState, setAppointmentDataState] = useState(null);
  
  const [services, setServices] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loadingServices, setLoadingServices] = useState(true);

  // Read URL query params (e.g., from doctor card "Book Now")
  const urlParams = new URLSearchParams(location.search);
  const initialDept = urlParams.get('department') || urlParams.get('specialization') || '';
  const initialDoctor = urlParams.get('doctor') || '';

  const [selectedDepartment, setSelectedDepartment] = useState(initialDept);
  const [selectedDoctor, setSelectedDoctor] = useState(initialDoctor);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoadingServices(true);
        const [servicesData, doctorsData] = await Promise.all([
          getServices(),
          getDoctors()
        ]);
        setServices(servicesData || []);
        setDoctors(doctorsData || []);
      } catch (err) {
        console.error('Failed to load services or doctors:', err);
      } finally {
        setLoadingServices(false);
      }
    };
    fetchData();
  }, []);

  // Update selectedDepartment if URL params change
  useEffect(() => {
    if (initialDept) {
      setSelectedDepartment(initialDept);
    }
    if (initialDoctor) {
      setSelectedDoctor(initialDoctor);
    }
  }, [initialDept, initialDoctor]);

  // Combine services with standard specializations for a rich list
  const availableSpecializations = Array.from(new Set([
    ...services.map(s => s.title),
    ...doctors.map(d => d.spec).filter(Boolean),
    ...DEFAULT_SPECIALIZATIONS
  ])).filter(Boolean);

  // Matching doctors for the selected specialization
  const matchingDoctors = doctors.filter(doc => {
    if (!selectedDepartment) return true;
    const docSpec = (doc.spec || doc.department || '').toLowerCase();
    const target = selectedDepartment.toLowerCase();
    if (target.includes('general') || target.includes('checkup')) {
      return docSpec.includes('general') || docSpec.includes('checkup');
    }
    if (target.includes('x-ray') || target.includes('radiology')) {
      return docSpec.includes('x-ray') || docSpec.includes('radiology');
    }
    if (target.includes('laborat') || target.includes('patholog') || target.includes('test')) {
      return docSpec.includes('laborat') || docSpec.includes('patholog') || docSpec.includes('test');
    }
    if (target.includes('ent') || target.includes('ear') || target.includes('throat')) {
      return docSpec.includes('ent') || docSpec.includes('ear') || docSpec.includes('throat');
    }
    return docSpec.includes(target) || target.includes(docSpec);
  });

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

  const [bookingSuccessData, setBookingSuccessData] = useState(null);

  const handleConfirmPayment = async (customData = null) => {
    setLoading(true);
    setShowQRModal(false);
    
    // Guard against React SyntheticEvent being passed when called from onClick
    const isSyntheticEvent = customData && (customData.nativeEvent || customData._reactName || customData.target);
    const targetData = (!isSyntheticEvent && customData) ? customData : appointmentDataState;
    if (!targetData || !targetData.patientName) {
      console.warn('Invalid appointment target data:', targetData);
      setLoading(false);
      return;
    }

    try {
      const created = await createAppointment({
        ...targetData,
        userId: currentUser?.uid || null,
        email: targetData?.email || currentUser?.email || '',
        paymentStatus: 'paid',
        status: 'Scheduled'
      });
      setBookingSuccessData(created);
    } catch (apiError) {
      console.warn('Booking save error:', apiError);
    } finally {
      setLoading(false);
    }
  };

  const prepareAppointmentData = (formElement) => {
    const formData = new FormData(formElement);
    const dept = selectedDepartment || formData.get('department') || 'General Checkup';
    
    // Determine assigned doctor
    let assignedDoctor = selectedDoctor;
    if (!assignedDoctor && matchingDoctors.length > 0) {
      assignedDoctor = matchingDoctors[0].name;
    }
    if (!assignedDoctor) {
      const generalDoc = doctors.find(d => 
        (d.spec || '').toLowerCase().includes('general') || 
        (d.spec || '').toLowerCase().includes('checkup')
      );
      assignedDoctor = generalDoc ? generalDoc.name : (doctors[0]?.name || 'Dr. Rajesh Varma');
    }

    return {
      patientName: `${formData.get('firstName')} ${formData.get('lastName')}`,
      email: formData.get('email'),
      phone: formData.get('phone'),
      department: dept,
      specialization: dept,
      serviceName: dept,
      doctorName: assignedDoctor || '',
      date: formData.get('date'),
      time: formData.get('time'),
      message: formData.get('message') || '',
      paymentStatus: 'paid',
      amount: 1,
      createdAt: new Date().toISOString()
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const appt = prepareAppointmentData(e.target);
    setAppointmentDataState(appt);
    setTimeLeft(300);
    setShowQRModal(true);
  };

  const handleDirectBook = (e) => {
    e.preventDefault();
    const form = e.target.closest('form');
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const appt = prepareAppointmentData(form);
    handleConfirmPayment(appt);
  };

  const paymentStatus = urlParams.get('payment');

  return (
    <div style={{ minHeight: 'calc(100vh - 80px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2.5rem 1rem', background: 'var(--color-bg-light)' }}>
      <GlassCard animate className="appointment-card" style={{ width: '100%', maxWidth: '750px', padding: '2.5rem 2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '1.8rem', color: 'var(--color-primary-dark)' }}>Book an Appointment</h2>
          <p style={{ margin: 0, fontSize: '16px', color: 'var(--color-text-light)' }}>
            Select your medical specialization and we will connect you directly with the specialist doctor.
          </p>
        </div>

        {paymentStatus === 'success' && (
          <div style={{ padding: '0.85rem', marginBottom: '1.25rem', backgroundColor: '#d1fae5', color: '#065f46', borderRadius: '8px', textAlign: 'center', fontWeight: '500' }}>
            ✓ <strong>Payment Successful!</strong> Your appointment has been confirmed and routed to the specialist doctor's dashboard.
          </div>
        )}

        {paymentStatus === 'cancelled' && (
          <div style={{ padding: '0.85rem', marginBottom: '1.25rem', backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '8px', textAlign: 'center' }}>
            <strong>Payment Cancelled.</strong> Please try booking again.
          </div>
        )}
        
        {bookingSuccessData ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
            <div style={{ 
              width: '64px', height: '64px', borderRadius: '50%', background: '#dcfce7', color: '#166534',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 1.25rem auto'
            }}>
              ✓
            </div>
            <h2 style={{ fontSize: '1.75rem', color: '#166534', margin: '0 0 0.5rem 0' }}>
              Appointment Confirmed!
            </h2>
            <p style={{ fontSize: '15px', color: '#475569', marginBottom: '1.5rem' }}>
              Your appointment has been successfully scheduled and routed to the specialist doctor.
            </p>

            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.25rem', textAlign: 'left', maxWidth: '480px', margin: '0 auto 1.5rem auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', borderBottom: '1px solid #f1f5f9' }}>
                <span style={{ color: '#64748b', fontSize: '14px' }}>Patient:</span>
                <strong style={{ fontSize: '14.5px' }}>{bookingSuccessData.patientName}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', borderBottom: '1px solid #f1f5f9' }}>
                <span style={{ color: '#64748b', fontSize: '14px' }}>Specialization:</span>
                <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.15rem 0.5rem', borderRadius: '4px', fontWeight: 'bold', fontSize: '13px' }}>
                  {bookingSuccessData.specialization}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', borderBottom: '1px solid #f1f5f9' }}>
                <span style={{ color: '#64748b', fontSize: '14px' }}>Assigned Doctor:</span>
                <strong style={{ fontSize: '14.5px', color: '#0284c7' }}>{bookingSuccessData.doctorName || 'Assigned Specialist'}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0' }}>
                <span style={{ color: '#64748b', fontSize: '14px' }}>Date & Timing:</span>
                <strong style={{ fontSize: '14.5px' }}>{bookingSuccessData.date} at {bookingSuccessData.time}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button 
                onClick={() => window.location.href = '/doctorpanel'} 
                className="btn btn-primary"
                style={{ fontSize: '14.5px', padding: '0.6rem 1.25rem' }}
              >
                🩺 View in Doctor Panel
              </button>
              <button 
                onClick={() => setBookingSuccessData(null)} 
                className="btn btn-outline"
                style={{ fontSize: '14.5px', padding: '0.6rem 1.25rem' }}
              >
                + Book Another Appointment
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="firstName">First Name</label>
                <input type="text" id="firstName" name="firstName" className="form-control" required placeholder="John" />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="lastName">Last Name</label>
                <input type="text" id="lastName" name="lastName" className="form-control" required placeholder="Doe" />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" className="form-control" required placeholder="+91 9876543210" />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" className="form-control" required placeholder="john@example.com" />
              </div>
            </div>

            {/* Department / Specialization and Doctor Selector */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="department">
                  Specialization / Department <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <select 
                  id="department" 
                  name="department" 
                  className="form-control" 
                  required 
                  value={selectedDepartment}
                  onChange={(e) => {
                    setSelectedDepartment(e.target.value);
                    setSelectedDoctor(''); // reset doctor when specialization changes
                  }}
                >
                  <option value="" disabled>Select Specialization</option>
                  {loadingServices ? (
                    <option value="" disabled>Loading specializations...</option>
                  ) : (
                    availableSpecializations.map((spec, i) => (
                      <option key={i} value={spec}>{spec}</option>
                    ))
                  )}
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="doctorName">
                  Assigned Specialist Doctor
                </label>
                <select 
                  id="doctorName" 
                  name="doctorName" 
                  className="form-control"
                  value={selectedDoctor}
                  onChange={(e) => setSelectedDoctor(e.target.value)}
                >
                  <option value="">
                    {matchingDoctors.length > 0 
                      ? `Default: ${matchingDoctors[0].name} (${selectedDepartment || 'Specialist'})` 
                      : 'Any Available Specialist'}
                  </option>
                  {matchingDoctors.map((doc, i) => (
                    <option key={doc.id || doc._id || i} value={doc.name}>
                      {doc.name} {doc.experience ? `• ${doc.experience}` : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="date">Appointment Date</label>
                <input 
                  type="date" 
                  id="date" 
                  name="date" 
                  className="form-control" 
                  required 
                  min={new Date().toISOString().split('T')[0]} 
                />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="time">Preferred Time</label>
                <input type="time" id="time" name="time" className="form-control" required defaultValue="10:00" />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="message">Symptoms or Health Concern</label>
              <textarea id="message" name="message" className="form-control" rows="3" placeholder="Describe symptoms or medical requests for the doctor..."></textarea>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button 
                type="button" 
                onClick={handleDirectBook} 
                className="btn btn-primary" 
                style={{ padding: '0.85rem', fontSize: '15px' }} 
                disabled={loading}
              >
                {loading ? 'Booking...' : '⚡ Instant Confirm & Book'}
              </button>
              <button 
                type="submit" 
                className="btn btn-outline" 
                style={{ padding: '0.85rem', fontSize: '15px' }} 
                disabled={loading}
              >
                💳 Pay via QR (1 INR)
              </button>
            </div>
          </form>
        )}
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
              <h3 style={{ margin: 0, fontSize: '1.4rem' }}>Scan to Pay 1 INR</h3>
              <p style={{ margin: '0.4rem 0 0 0', opacity: 0.85, fontSize: '0.9rem' }}>
                Booking for {appointmentDataState?.specialization || 'Medical Consultation'}
              </p>
            </div>
            
            <button 
              onClick={() => setShowQRModal(false)}
              style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', cursor: 'pointer', color: 'white' }}
            >
              &times;
            </button>

            <div style={{ padding: '1.75rem' }}>
              <img src="/assets/qr-code.jpeg" alt="UPI QR Code" style={{ width: '190px', height: '190px', objectFit: 'contain', margin: '0 auto', display: 'block', border: '2px solid #e2e8f0', borderRadius: '12px', padding: '0.5rem' }} />
              
              <div style={{ marginTop: '1.25rem' }}>
                <p style={{ margin: '0 0 0.4rem 0', color: 'var(--color-text)', fontSize: '14px' }}>Time remaining to pay:</p>
                <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: timeLeft < 60 ? '#ef4444' : 'var(--color-primary)', fontFamily: 'monospace' }}>
                  {formatTime(timeLeft)}
                </div>
              </div>

              <div style={{ marginTop: '0.75rem', padding: '0.6rem', background: '#f8fafc', borderRadius: '8px', fontSize: '13px', color: '#475569' }}>
                Doctor: <strong>{appointmentDataState?.doctorName || 'Assigned Specialist'}</strong> ({appointmentDataState?.specialization})
              </div>

              <button 
                type="button"
                onClick={() => handleConfirmPayment()} 
                className="btn btn-primary" 
                style={{ width: '100%', marginTop: '1.25rem', fontSize: '1rem', padding: '0.85rem' }}
                disabled={loading}
              >
                {loading ? 'Confirming Booking...' : '✓ I Have Completed Payment'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointments;
