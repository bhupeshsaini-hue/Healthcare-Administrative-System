import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import GlassCard from '../../components/GlassCard';
import { 
  getDoctors, 
  addDoctor, 
  updateDoctor, 
  getAppointments, 
  updateAppointmentStatus, 
  deleteAppointment,
  uploadImage 
} from '../../data/mockData';

const DoctorPanel = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('appointments'); // 'appointments' | 'profile'
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [doctorsList, setDoctorsList] = useState([]);
  const [currentDoctorDoc, setCurrentDoctorDoc] = useState(null);
  
  // Stored or active doctor identity
  const [doctorName, setDoctorName] = useState(
    sessionStorage.getItem('medicare_doctor_name') || 'Dr. Arjun Mehta'
  );

  // Profile Form State
  const [profileForm, setProfileForm] = useState({
    name: 'Dr. Arjun Mehta',
    spec: 'Cardiology',
    experience: '15+ Years',
    education: 'MBBS - AIIMS New Delhi, MD (Cardiology)',
    achievements: 'National Medical Excellence Award (2021), 500+ bypass surgeries',
    patientsTreated: '10,000+',
    desc: 'Expert in adult cardiology, coronary interventions, and preventive heart care with extensive clinical experience.',
    timings: '09:00 AM - 05:00 PM',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400'
  });

  const [selectedPhotoFile, setSelectedPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(profileForm.image);

  // Appointments State
  const [appointments, setAppointments] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'today'

  const specializations = [
    'Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 
    'Dermatology', 'General Surgery', 'Ophthalmology', 'Gynecology', 'ENT', 'General Checkup'
  ];

  const loadDoctorData = async () => {
    setLoading(true);
    try {
      const [docs, appts] = await Promise.all([
        getDoctors(),
        getAppointments()
      ]);
      
      setDoctorsList(docs || []);
      
      // Find matching doctor record in Firestore
      const found = docs?.find(d => 
        d.name?.toLowerCase().includes(doctorName.toLowerCase()) || 
        doctorName.toLowerCase().includes(d.name?.toLowerCase())
      );

      if (found) {
        setCurrentDoctorDoc(found);
        setProfileForm({
          name: found.name || doctorName,
          spec: found.spec || 'Cardiology',
          experience: found.experience || '10+ Years',
          education: found.education || 'MBBS, MD',
          achievements: found.achievements || 'Excellence in Healthcare',
          patientsTreated: found.patientsTreated || '5,000+',
          desc: found.desc || 'Committed to delivering compassionate patient care.',
          timings: found.timings || '09:00 AM - 05:00 PM',
          image: found.image || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400'
        });
        setPhotoPreview(found.image || '');
      } else {
        // If first time, use current profile form
        setProfileForm(prev => ({ ...prev, name: doctorName }));
      }

      setAppointments(appts || []);
    } catch (err) {
      console.error('Error loading doctor data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Load doctor profile and appointments from Firestore
  useEffect(() => {
    loadDoctorData();

    // Auto-refresh when an appointment is booked in another tab or component
    const handleAutoSync = () => {
      getAppointments().then(appts => {
        if (appts) setAppointments(appts);
      });
    };

    window.addEventListener('medicare_appointment_updated', handleAutoSync);
    window.addEventListener('storage', handleAutoSync);
    window.addEventListener('focus', handleAutoSync);

    return () => {
      window.removeEventListener('medicare_appointment_updated', handleAutoSync);
      window.removeEventListener('storage', handleAutoSync);
      window.removeEventListener('focus', handleAutoSync);
    };
  }, [doctorName]);

  // Handle switching doctor identity (if multiple doctors)
  const handleSelectDoctorIdentity = (selectedName) => {
    setDoctorName(selectedName);
    sessionStorage.setItem('medicare_doctor_name', selectedName);
    
    const found = doctorsList.find(d => 
      d.name?.toLowerCase() === selectedName.toLowerCase() ||
      selectedName.toLowerCase().includes(d.name?.toLowerCase())
    );

    if (found) {
      setCurrentDoctorDoc(found);
      setProfileForm({
        name: found.name,
        spec: found.spec || 'Cardiology',
        experience: found.experience || '10+ Years',
        education: found.education || 'MBBS, MD',
        achievements: found.achievements || 'Excellence in Healthcare',
        patientsTreated: found.patientsTreated || '5,000+',
        desc: found.desc || 'Committed to delivering compassionate patient care.',
        timings: found.timings || '09:00 AM - 05:00 PM',
        image: found.image || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400'
      });
      setPhotoPreview(found.image || '');
      sessionStorage.setItem('medicare_doctor_spec', found.spec || 'Cardiology');
    }
  };

  // Photo Upload Handler
  const handlePhotoSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        return alert('File size too large. Please select an image under 5MB.');
      }
      setSelectedPhotoFile(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  // Save Profile Handler (Updates or Creates in Firestore)
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      let finalImageUrl = profileForm.image;

      if (selectedPhotoFile) {
        const uploadRes = await uploadImage(selectedPhotoFile);
        if (uploadRes && uploadRes.url) {
          finalImageUrl = uploadRes.url;
        }
      }

      const formattedName = profileForm.name.startsWith('Dr.') ? profileForm.name : `Dr. ${profileForm.name}`;
      
      const payload = {
        ...profileForm,
        name: formattedName,
        image: finalImageUrl,
        isActive: true,
        updatedAt: new Date().toISOString()
      };

      if (currentDoctorDoc && (currentDoctorDoc.id || currentDoctorDoc._id)) {
        const docId = currentDoctorDoc.id || currentDoctorDoc._id;
        await updateDoctor(docId, payload);
        alert('Doctor Profile updated successfully in Firebase!');
      } else {
        const newDoc = await addDoctor(payload);
        setCurrentDoctorDoc(newDoc);
        alert('Doctor Profile registered and saved successfully in Firebase!');
      }

      setDoctorName(formattedName);
      sessionStorage.setItem('medicare_doctor_name', formattedName);
      setProfileForm(payload);
      setPhotoPreview(finalImageUrl);
      setSelectedPhotoFile(null);
    } catch (err) {
      console.error('Failed to save doctor profile:', err);
      alert('Error saving profile: ' + (err.message || 'Please try again.'));
    } finally {
      setSavingProfile(false);
    }
  };

  // Status Update Handler
  const handleUpdateStatus = async (appointmentId, newStatus) => {
    try {
      await updateAppointmentStatus(appointmentId, newStatus);
      setAppointments(prev => prev.map(a => 
        (a.id === appointmentId || a._id === appointmentId) 
          ? { ...a, status: newStatus } 
          : a
      ));
    } catch (err) {
      console.error('Failed to update status:', err);
      alert('Failed to update appointment status.');
    }
  };

  // Delete Appointment Handler
  const handleDeleteAppointment = async (appointmentId) => {
    if (!window.confirm('Delete this appointment record?')) return;
    try {
      await deleteAppointment(appointmentId);
      setAppointments(prev => prev.filter(a => a.id !== appointmentId && a._id !== appointmentId));
    } catch (err) {
      console.error('Failed to delete appointment:', err);
      alert('Failed to delete appointment.');
    }
  };

  // CSV Export Handler
  const handleDownloadCSV = () => {
    const relevantAppointments = filteredAppointments;

    if (relevantAppointments.length === 0) {
      return alert('No appointments available to export.');
    }

    const headers = [
      'Patient Name',
      'Appointment Date',
      'Appointment Time',
      'Doctor Name',
      'Department / Service',
      'Phone Number',
      'Email Address',
      'Status',
      'Payment Status',
      'Notes'
    ];

    const rows = relevantAppointments.map(a => [
      `"${(a.patientName || 'N/A').replace(/"/g, '""')}"`,
      `"${a.date || 'N/A'}"`,
      `"${a.time || 'N/A'}"`,
      `"${(a.doctorName || doctorName).replace(/"/g, '""')}"`,
      `"${(a.serviceName || a.department || 'General').replace(/"/g, '""')}"`,
      `"${(a.phone || 'N/A').replace(/"/g, '""')}"`,
      `"${(a.email || 'N/A').replace(/"/g, '""')}"`,
      `"${a.status || 'Scheduled'}"`,
      `"${a.paymentStatus || 'pending'}"`,
      `"${(a.message || 'None').replace(/"/g, '""')}"`
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Doctor_Appointments_${doctorName.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Today's Date String YYYY-MM-DD
  const todayStr = new Date().toISOString().split('T')[0];

  // Doctor's active specialization & name
  const currentDoctorSpec = (profileForm.spec || sessionStorage.getItem('medicare_doctor_spec') || '').trim().toLowerCase();
  const currentDoctorName = (doctorName || '').trim().toLowerCase();

  // Filtered Appointments for this doctor's specialization or direct doctor name assignment
  const doctorAppointments = appointments.filter(a => {
    const apptSpec = (a.specialization || a.department || a.serviceName || '').trim().toLowerCase();
    const apptDoc = (a.doctorName || '').trim().toLowerCase();

    // Match if doctor name matches
    const isDocMatch = currentDoctorName && apptDoc && (
      apptDoc.includes(currentDoctorName) || currentDoctorName.includes(apptDoc)
    );

    // Match if department or specialization matches doctor's specialization
    const isSpecMatch = currentDoctorSpec && apptSpec && (
      apptSpec.includes(currentDoctorSpec) || currentDoctorSpec.includes(apptSpec) ||
      ((apptSpec.includes('general') || apptSpec.includes('checkup')) && 
       (currentDoctorSpec.includes('general') || currentDoctorSpec.includes('checkup'))) ||
      ((apptSpec.includes('x-ray') || apptSpec.includes('radiology')) && 
       (currentDoctorSpec.includes('x-ray') || currentDoctorSpec.includes('radiology'))) ||
      ((apptSpec.includes('laborat') || apptSpec.includes('patholog') || apptSpec.includes('test')) && 
       (currentDoctorSpec.includes('laborat') || currentDoctorSpec.includes('patholog') || currentDoctorSpec.includes('test'))) ||
      ((apptSpec.includes('ent') || apptSpec.includes('ear')) && 
       (currentDoctorSpec.includes('ent') || currentDoctorSpec.includes('ear')))
    );

    return isDocMatch || isSpecMatch;
  });

  const todayAppointments = doctorAppointments.filter(a => a.date === todayStr);

  const generalAppointments = appointments.filter(a => {
    const spec = (a.specialization || a.department || a.serviceName || '').toLowerCase();
    return spec.includes('general') || spec.includes('checkup');
  });

  const filteredAppointments = 
    statusFilter === 'today' ? todayAppointments : 
    statusFilter === 'general' ? generalAppointments :
    statusFilter === 'all_hospital' ? appointments : 
    doctorAppointments;

  const handleLogout = () => {
    sessionStorage.removeItem('medicare_doctor_name');
    sessionStorage.removeItem('medicare_doctor_spec');
    navigate('/doctorpanellogin');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', display: 'flex', flexDirection: 'column' }}>
      
      {/* Top Doctor Navigation Bar */}
      <nav style={{ 
        background: '#0077b6', 
        color: 'white', 
        padding: '0.85rem 1.5rem', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '1.6rem' }}>🩺</span>
          <div>
            <h2 style={{ color: 'white', margin: 0, fontSize: '1.25rem', lineHeight: '1.2' }}>
              Doctor Portal
            </h2>
            <small style={{ color: '#90e0ef', fontSize: '13px' }}>MediCare+ Clinical Operations</small>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <img 
              src={photoPreview || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100'} 
              alt="Doctor Avatar" 
              style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover', border: '2px solid white' }}
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100'; }}
            />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontWeight: '600', fontSize: '14.5px', color: 'white', lineHeight: '1.2' }}>{doctorName}</span>
              <span style={{ fontSize: '12px', color: '#bde0fe', fontWeight: '500' }}>
                {profileForm.spec} Specialist
              </span>
            </div>
          </div>
          <Link to="/" style={{ color: 'white', background: 'rgba(255,255,255,0.15)', padding: '0.35rem 0.85rem', borderRadius: '6px', fontSize: '14px', textDecoration: 'none' }}>
            Public Site
          </Link>
          <button 
            onClick={handleLogout} 
            style={{ 
              background: '#ef4444', 
              color: 'white', 
              border: 'none', 
              padding: '0.35rem 0.85rem', 
              borderRadius: '6px', 
              cursor: 'pointer', 
              fontWeight: '600', 
              fontSize: '14px' 
            }}
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main Workspace Container */}
      <div className="container" style={{ padding: '2rem 1.25rem', flex: 1 }}>
        
        {/* Switch Doctor Profile Bar */}
        {doctorsList.length > 0 && (
          <div style={{ 
            background: '#ffffff', 
            padding: '0.85rem 1.25rem', 
            borderRadius: '10px', 
            marginBottom: '1.5rem', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
            border: '1px solid #e2e8f0',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '14px', color: '#64748b', fontWeight: '500' }}>Active Doctor & Specialization:</span>
              <select 
                value={doctorName} 
                onChange={(e) => handleSelectDoctorIdentity(e.target.value)}
                style={{ padding: '0.4rem 0.85rem', borderRadius: '6px', border: '1.5px solid #0284c7', fontSize: '14.5px', fontWeight: '600', color: '#0369a1', background: '#f0f9ff' }}
              >
                {doctorsList.map((d, i) => (
                  <option key={d.id || d._id || i} value={d.name}>{d.name} — {d.spec}</option>
                ))}
              </select>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.25rem 0.65rem', borderRadius: '6px', fontSize: '13px', fontWeight: '600' }}>
                Specialization: {profileForm.spec}
              </span>
              <span style={{ background: '#dcfce7', color: '#166534', padding: '0.25rem 0.65rem', borderRadius: '6px', fontSize: '13px', fontWeight: '600' }}>
                ● Online
              </span>
            </div>
          </div>
        )}

        {/* Tab Navigation Buttons */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button 
              onClick={() => setActiveTab('appointments')} 
              className={activeTab === 'appointments' ? "btn btn-primary" : "btn btn-outline"}
              style={{ fontSize: '15px', padding: '0.45rem 1.1rem' }}
            >
              📅 Schedule & Appointments ({doctorAppointments.length})
            </button>
            <button 
              onClick={() => setActiveTab('profile')} 
              className={activeTab === 'profile' ? "btn btn-primary" : "btn btn-outline"}
              style={{ fontSize: '15px', padding: '0.45rem 1.1rem' }}
            >
              👤 Doctor Profile & Credentials
            </button>
          </div>

          {activeTab === 'appointments' && (
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button 
                onClick={loadDoctorData}
                className="btn btn-outline"
                style={{ fontSize: '14px', padding: '0.45rem 1rem', background: 'white' }}
                title="Reload latest appointments"
              >
                🔄 Refresh
              </button>
              <button 
                onClick={handleDownloadCSV}
                className="btn btn-primary"
                style={{ background: '#059669', borderColor: '#059669', fontSize: '14px', padding: '0.45rem 1.1rem', gap: '6px' }}
              >
                📥 Download Appointments CSV Report
              </button>
            </div>
          )}
        </div>

        {/* TAB 1: APPOINTMENTS & SCHEDULE */}
        {activeTab === 'appointments' && (
          <div>
            {/* Quick Metrics Bar */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
              <GlassCard style={{ padding: '1rem' }}>
                <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '600' }}>TODAY'S APPOINTMENTS</span>
                <h3 style={{ margin: '0.25rem 0', color: '#0077b6', fontSize: '1.75rem' }}>{todayAppointments.length}</h3>
                <small style={{ color: '#059669' }}>Date: {todayStr}</small>
              </GlassCard>

              <GlassCard style={{ padding: '1rem' }}>
                <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '600' }}>{profileForm.spec?.toUpperCase()} APPOINTMENTS</span>
                <h3 style={{ margin: '0.25rem 0', color: 'var(--color-primary-dark)', fontSize: '1.75rem' }}>{doctorAppointments.length}</h3>
                <small style={{ color: '#64748b' }}>Matching {profileForm.spec}</small>
              </GlassCard>

              <GlassCard style={{ padding: '1rem' }}>
                <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '600' }}>PATIENTS TREATED</span>
                <h3 style={{ margin: '0.25rem 0', color: '#059669', fontSize: '1.75rem' }}>{profileForm.patientsTreated || '10,000+'}</h3>
                <small style={{ color: '#64748b' }}>Recorded in Profile</small>
              </GlassCard>
            </div>

            {/* Filter Toggle */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <button 
                onClick={() => setStatusFilter('all')} 
                style={{ 
                  padding: '0.35rem 0.85rem', 
                  borderRadius: '20px', 
                  border: '1px solid #cbd5e1', 
                  background: statusFilter === 'all' ? '#0077b6' : 'white', 
                  color: statusFilter === 'all' ? 'white' : '#475569',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600'
                }}
              >
                🩺 {profileForm.spec} Appointments ({doctorAppointments.length})
              </button>
              <button 
                onClick={() => setStatusFilter('general')} 
                style={{ 
                  padding: '0.35rem 0.85rem', 
                  borderRadius: '20px', 
                  border: '1px solid #cbd5e1', 
                  background: statusFilter === 'general' ? '#0077b6' : 'white', 
                  color: statusFilter === 'general' ? 'white' : '#475569',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                🩺 General Checkups ({generalAppointments.length})
              </button>
              <button 
                onClick={() => setStatusFilter('today')} 
                style={{ 
                  padding: '0.35rem 0.85rem', 
                  borderRadius: '20px', 
                  border: '1px solid #cbd5e1', 
                  background: statusFilter === 'today' ? '#0077b6' : 'white', 
                  color: statusFilter === 'today' ? 'white' : '#475569',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                🌟 Today's Only ({todayAppointments.length})
              </button>
              <button 
                onClick={() => setStatusFilter('all_hospital')} 
                style={{ 
                  padding: '0.35rem 0.85rem', 
                  borderRadius: '20px', 
                  border: '1px solid #cbd5e1', 
                  background: statusFilter === 'all_hospital' ? '#0077b6' : 'white', 
                  color: statusFilter === 'all_hospital' ? 'white' : '#475569',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                🏥 All Hospital Appointments ({appointments.length})
              </button>
            </div>

            {/* Appointments Table */}
            <GlassCard style={{ padding: '1.5rem', overflowX: 'auto' }}>
              {loading ? (
                <p style={{ textAlign: 'center', padding: '2rem' }}>Loading appointments from Firebase...</p>
              ) : filteredAppointments.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                  <p style={{ fontSize: '16px', color: '#64748b', margin: 0 }}>
                    {statusFilter === 'today' 
                      ? `No ${profileForm.spec} appointments scheduled for today.` 
                      : `No appointments currently found for ${profileForm.spec}.`}
                  </p>
                  <p style={{ fontSize: '13.5px', color: '#94a3b8', marginTop: '0.5rem' }}>
                    When a patient books an appointment for {profileForm.spec}, it will immediately appear here.
                  </p>
                </div>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #e2e8f0', color: 'var(--color-primary-dark)', fontSize: '14px' }}>
                      <th style={{ padding: '0.75rem 1rem' }}>Patient Name</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Timing</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Date</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Specialization</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Doctor</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Contact</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Status</th>
                      <th style={{ padding: '0.75rem 1rem' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAppointments.map((appt, idx) => {
                      const isToday = appt.date === todayStr;
                      const apptSpecialization = appt.specialization || appt.department || appt.serviceName || profileForm.spec;
                      return (
                        <tr key={appt.id || appt._id || idx} style={{ borderBottom: '1px solid #f1f5f9', background: isToday ? '#f0fdf4' : 'transparent' }}>
                          <td style={{ padding: '0.75rem 1rem' }}>
                            <div style={{ fontWeight: '600', color: '#1e293b', fontSize: '15px' }}>{appt.patientName}</div>
                            {appt.message && (
                              <small style={{ color: '#64748b', fontStyle: 'italic', display: 'block', maxWidth: '200px' }}>
                                "{appt.message}"
                              </small>
                            )}
                          </td>
                          <td style={{ padding: '0.75rem 1rem' }}>
                            <span style={{ 
                              background: '#e0f2fe', 
                              color: '#0369a1', 
                              padding: '0.25rem 0.6rem', 
                              borderRadius: '4px', 
                              fontSize: '13px', 
                              fontWeight: '600' 
                            }}>
                              ⏰ {appt.time}
                            </span>
                          </td>
                          <td style={{ padding: '0.75rem 1rem', fontSize: '14px', whiteSpace: 'nowrap' }}>
                            {appt.date} {isToday && <span style={{ color: '#059669', fontWeight: 'bold' }}>(Today)</span>}
                          </td>
                          <td style={{ padding: '0.75rem 1rem' }}>
                            <span style={{
                              background: '#e0e7ff',
                              color: '#3730a3',
                              padding: '0.25rem 0.65rem',
                              borderRadius: '6px',
                              fontSize: '13px',
                              fontWeight: '600',
                              display: 'inline-block'
                            }}>
                              {apptSpecialization}
                            </span>
                          </td>
                          <td style={{ padding: '0.75rem 1rem', fontSize: '13.5px', color: '#334155' }}>
                            <strong>{appt.doctorName || doctorName}</strong>
                          </td>
                          <td style={{ padding: '0.75rem 1rem', fontSize: '13.5px', color: '#64748b' }}>
                            <div>📞 {appt.phone || 'N/A'}</div>
                            <div>✉️ {appt.email || 'N/A'}</div>
                          </td>
                          <td style={{ padding: '0.75rem 1rem' }}>
                            <span style={{ 
                              padding: '0.2rem 0.55rem', 
                              borderRadius: '4px', 
                              fontSize: '12.5px', 
                              fontWeight: '600',
                              background: appt.status === 'Completed' ? '#dcfce7' : (appt.status === 'Cancelled' ? '#fee2e2' : '#fef3c7'),
                              color: appt.status === 'Completed' ? '#166534' : (appt.status === 'Cancelled' ? '#991b1b' : '#b45309')
                            }}>
                              {appt.status || 'Scheduled'}
                            </span>
                          </td>
                          <td style={{ padding: '0.75rem 1rem', whiteSpace: 'nowrap' }}>
                            <div style={{ display: 'flex', gap: '4px' }}>
                              {appt.status !== 'Completed' && (
                                <button 
                                  onClick={() => handleUpdateStatus(appt.id || appt._id, 'Completed')}
                                  style={{ background: '#10b981', color: 'white', border: 'none', padding: '0.25rem 0.55rem', borderRadius: '4px', fontSize: '12px', cursor: 'pointer', fontWeight: '600' }}
                                >
                                  ✓ Done
                                </button>
                              )}
                              {appt.status !== 'Cancelled' && (
                                <button 
                                  onClick={() => handleUpdateStatus(appt.id || appt._id, 'Cancelled')}
                                  style={{ background: '#ef4444', color: 'white', border: 'none', padding: '0.25rem 0.55rem', borderRadius: '4px', fontSize: '12px', cursor: 'pointer', fontWeight: '600' }}
                                >
                                  ✕ Cancel
                                </button>
                              )}
                              <button 
                                onClick={() => handleDeleteAppointment(appt.id || appt._id)}
                                style={{ background: '#f1f5f9', color: '#64748b', border: '1px solid #cbd5e1', padding: '0.25rem 0.45rem', borderRadius: '4px', fontSize: '12px', cursor: 'pointer' }}
                                title="Delete appointment"
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </GlassCard>
          </div>
        )}

        {/* TAB 2: DOCTOR PROFILE & CREDENTIALS FORM */}
        {activeTab === 'profile' && (
          <GlassCard style={{ padding: '2rem', maxWidth: '850px', margin: '0 auto' }}>
            <div style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', color: 'var(--color-primary-dark)', margin: '0 0 0.35rem 0' }}>
                Doctor Credentials & Profile Details
              </h2>
              <p style={{ fontSize: '14.5px', color: '#64748b', margin: 0 }}>
                Fill and update your profile photo, medical achievements, specialization, and clinical experience. This updates directly in Firebase Firestore.
              </p>
            </div>

            <form onSubmit={handleSaveProfile}>
              
              {/* Photo Upload Section */}
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1.5rem', 
                marginBottom: '1.75rem', 
                background: '#f8fafc', 
                padding: '1.25rem', 
                borderRadius: '12px',
                border: '1px solid #e2e8f0'
              }}>
                <div style={{ 
                  width: '90px', 
                  height: '90px', 
                  borderRadius: '50%', 
                  overflow: 'hidden', 
                  border: '3px solid #0077b6', 
                  flexShrink: 0,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}>
                  <img 
                    src={photoPreview} 
                    alt="Preview" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200'; }}
                  />
                </div>
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '16px' }}>Doctor Profile Photo</h4>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '13.5px', color: '#64748b' }}>
                    Upload a high-resolution professional medical headshot (JPG, PNG, WebP).
                  </p>
                  <label 
                    className="btn btn-outline" 
                    style={{ padding: '0.35rem 0.85rem', fontSize: '13.5px', cursor: 'pointer', display: 'inline-block' }}
                  >
                    📁 Choose Photo File
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handlePhotoSelect} 
                      style={{ display: 'none' }} 
                    />
                  </label>
                  {selectedPhotoFile && (
                    <small style={{ display: 'block', marginTop: '4px', color: '#059669' }}>
                      Selected: {selectedPhotoFile.name}
                    </small>
                  )}
                </div>
              </div>

              {/* Grid 1: Name and Specialization */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" htmlFor="docNameInput">Doctor Name</label>
                  <input 
                    type="text" 
                    id="docNameInput"
                    className="form-control" 
                    required 
                    placeholder="e.g. Dr. Arjun Mehta"
                    value={profileForm.name} 
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} 
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" htmlFor="specInput">Department / Specialization</label>
                  <select 
                    id="specInput"
                    className="form-control" 
                    value={profileForm.spec} 
                    onChange={(e) => setProfileForm({ ...profileForm, spec: e.target.value })}
                  >
                    {specializations.map(spec => (
                      <option key={spec} value={spec}>{spec}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Grid 2: Experience & Treated Patients */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" htmlFor="expInput">Clinical Experience</label>
                  <input 
                    type="text" 
                    id="expInput"
                    className="form-control" 
                    placeholder="e.g. 15+ Years"
                    value={profileForm.experience} 
                    onChange={(e) => setProfileForm({ ...profileForm, experience: e.target.value })} 
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" htmlFor="patientsInput">No. of Treated Patients</label>
                  <input 
                    type="text" 
                    id="patientsInput"
                    className="form-control" 
                    placeholder="e.g. 10,000+ Patients"
                    value={profileForm.patientsTreated} 
                    onChange={(e) => setProfileForm({ ...profileForm, patientsTreated: e.target.value })} 
                  />
                </div>
              </div>

              {/* Grid 3: Education & Timings */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" htmlFor="eduInput">Medical Education & Degrees</label>
                  <input 
                    type="text" 
                    id="eduInput"
                    className="form-control" 
                    placeholder="e.g. MBBS - AIIMS, MD (Cardiology)"
                    value={profileForm.education} 
                    onChange={(e) => setProfileForm({ ...profileForm, education: e.target.value })} 
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" htmlFor="timingsInput">Consultation Timings</label>
                  <input 
                    type="text" 
                    id="timingsInput"
                    className="form-control" 
                    placeholder="e.g. 09:00 AM - 05:00 PM"
                    value={profileForm.timings} 
                    onChange={(e) => setProfileForm({ ...profileForm, timings: e.target.value })} 
                  />
                </div>
              </div>

              {/* Achievements */}
              <div className="form-group">
                <label className="form-label" htmlFor="achieveInput">Medical Achievements & Awards</label>
                <input 
                  type="text" 
                  id="achieveInput"
                  className="form-control" 
                  placeholder="e.g. National Healthcare Excellence Award (2022)"
                  value={profileForm.achievements} 
                  onChange={(e) => setProfileForm({ ...profileForm, achievements: e.target.value })} 
                />
              </div>

              {/* Bio / Description */}
              <div className="form-group">
                <label className="form-label" htmlFor="descInput">Professional Bio / Description</label>
                <textarea 
                  id="descInput"
                  className="form-control" 
                  rows="3" 
                  placeholder="Summarize your clinical focus, patient philosophy, and specialties..."
                  value={profileForm.desc} 
                  onChange={(e) => setProfileForm({ ...profileForm, desc: e.target.value })}
                ></textarea>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ flex: 1, padding: '0.65rem' }} 
                  disabled={savingProfile}
                >
                  {savingProfile ? 'Saving to Firebase...' : '💾 Save Doctor Profile'}
                </button>
                <button 
                  type="button" 
                  onClick={() => setActiveTab('appointments')} 
                  className="btn btn-outline" 
                  style={{ flex: 1 }}
                >
                  Cancel
                </button>
              </div>

            </form>
          </GlassCard>
        )}

      </div>
    </div>
  );
};

export default DoctorPanel;
