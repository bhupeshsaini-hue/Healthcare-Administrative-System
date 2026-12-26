import React, { useState, useEffect } from 'react';
import GlassCard from '../../components/GlassCard';
import { useAuth } from '../../context/AuthContext';
import { 
  getAppointments, 
  isServiceAppointment, 
  updateAppointmentStatus, 
  deleteAppointment 
} from '../../data/mockData';

const AdminAppointments = () => {
  const [activeTab, setActiveTab] = useState('service'); // 'service' | 'doctor' | 'all'
  const [allApps, setAllApps] = useState([]);
  const [docApps, setDocApps] = useState([]);
  const [srvApps, setSrvApps] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  const fetchApps = async () => {
    try {
      setLoading(true);
      const data = await getAppointments();
      const sApps = data.filter(isServiceAppointment);
      const dApps = data.filter(a => !isServiceAppointment(a));
      setAllApps(data || []);
      setSrvApps(sApps || []);
      setDocApps(dApps || []);
    } catch (error) {
      console.error('Error fetching appointments from Firestore:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApps();

    // Auto-refresh when an appointment is updated or booked
    const handleSync = () => {
      fetchApps();
    };

    window.addEventListener('medicare_appointment_updated', handleSync);
    window.addEventListener('storage', handleSync);
    window.addEventListener('focus', handleSync);

    return () => {
      window.removeEventListener('medicare_appointment_updated', handleSync);
      window.removeEventListener('storage', handleSync);
      window.removeEventListener('focus', handleSync);
    };
  }, [currentUser]);

  const handleUpdateStatus = async (appointmentId, newStatus) => {
    try {
      await updateAppointmentStatus(appointmentId, newStatus);
      fetchApps();
    } catch (err) {
      console.error('Failed to update status:', err);
      alert('Failed to update appointment status.');
    }
  };

  const handleDelete = async (appointmentId) => {
    if (!window.confirm('Delete this appointment permanently?')) return;
    try {
      await deleteAppointment(appointmentId);
      fetchApps();
    } catch (err) {
      console.error('Failed to delete appointment:', err);
      alert('Failed to delete appointment.');
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Completed': 
        return { bg: '#dcfce7', color: '#166534', label: 'Completed' };
      case 'Scheduled': 
        return { bg: '#e0f2fe', color: '#0369a1', label: 'Scheduled' };
      case 'Cancelled': 
        return { bg: '#fee2e2', color: '#991b1b', label: 'Cancelled' };
      default: 
        return { bg: '#fef3c7', color: '#b45309', label: status || 'Pending' };
    }
  };

  const getDisplayedList = () => {
    let list = [];
    if (activeTab === 'service') list = srvApps;
    else if (activeTab === 'doctor') list = docApps;
    else list = allApps;

    if (!searchTerm.trim()) return list;

    const term = searchTerm.toLowerCase();
    return list.filter(a => 
      (a.patientName || '').toLowerCase().includes(term) ||
      (a.department || '').toLowerCase().includes(term) ||
      (a.specialization || '').toLowerCase().includes(term) ||
      (a.doctorName || '').toLowerCase().includes(term) ||
      (a.phone || '').includes(term)
    );
  };

  const renderTable = (apps, type) => (
    <div style={{ overflowX: 'auto' }}>
      {apps.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
          <p style={{ color: 'var(--color-text-light)', fontSize: '16px', margin: 0 }}>
            {searchTerm ? `No appointments matching "${searchTerm}".` : `No ${type === 'doctor' ? 'doctor' : type === 'service' ? 'service' : ''} appointments found.`}
          </p>
          {type === 'service' && (
            <p style={{ color: '#94a3b8', fontSize: '13.5px', marginTop: '0.5rem' }}>
              Appointments booked under <strong>X-Ray & Radiology</strong>, <strong>General Checkup</strong>, <strong>ENT</strong>, and <strong>Laboratory Tests</strong> will appear here automatically.
            </p>
          )}
        </div>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--color-primary-light)', fontSize: '14px' }}>
              <th style={{ padding: '0.85rem 1rem', color: 'var(--color-primary-dark)' }}>Patient Name</th>
              <th style={{ padding: '0.85rem 1rem', color: 'var(--color-primary-dark)' }}>
                {type === 'doctor' ? 'Medical Specialization' : 'Service / Department'}
              </th>
              <th style={{ padding: '0.85rem 1rem', color: 'var(--color-primary-dark)' }}>
                {type === 'doctor' ? 'Doctor Assigned' : 'Assigned Incharge / Specialist'}
              </th>
              <th style={{ padding: '0.85rem 1rem', color: 'var(--color-primary-dark)' }}>Date & Time</th>
              <th style={{ padding: '0.85rem 1rem', color: 'var(--color-primary-dark)' }}>Contact Details</th>
              <th style={{ padding: '0.85rem 1rem', color: 'var(--color-primary-dark)' }}>Status</th>
              <th style={{ padding: '0.85rem 1rem', color: 'var(--color-primary-dark)' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {apps.map((app, idx) => {
              const badge = getStatusBadge(app.status);
              const deptName = app.specialization || app.department || app.serviceName || 'General Consultation';
              return (
                <tr key={app.id || app._id || idx} style={{ borderBottom: '1px solid #f1f5f9', fontSize: '14.5px' }}>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    <div style={{ fontWeight: '600', color: '#1e293b' }}>{app.patientName}</div>
                    {app.message && (
                      <small style={{ color: '#64748b', fontStyle: 'italic', display: 'block', maxWidth: '220px' }}>
                        "{app.message}"
                      </small>
                    )}
                  </td>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    <span style={{ 
                      background: type === 'service' ? '#f0fdf4' : '#e0f2fe', 
                      color: type === 'service' ? '#166534' : '#0369a1', 
                      padding: '0.25rem 0.65rem', 
                      borderRadius: '6px', 
                      fontSize: '13px', 
                      fontWeight: '600',
                      border: type === 'service' ? '1px solid #bbf7d0' : '1px solid #bae6fd'
                    }}>
                      {deptName}
                    </span>
                  </td>
                  <td style={{ padding: '0.85rem 1rem', color: 'var(--color-text)' }}>
                    <strong>{app.doctorName || (type === 'service' ? 'General Hospital Staff' : 'Unassigned')}</strong>
                  </td>
                  <td style={{ padding: '0.85rem 1rem', whiteSpace: 'nowrap' }}>
                    <div>📅 {app.date}</div>
                    <small style={{ color: '#0369a1', fontWeight: '600' }}>⏰ {app.time}</small>
                  </td>
                  <td style={{ padding: '0.85rem 1rem', fontSize: '13.5px', color: '#64748b' }}>
                    <div>📞 {app.phone || 'N/A'}</div>
                    <div>✉️ {app.email || 'N/A'}</div>
                  </td>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    <span style={{ 
                      padding: '0.2rem 0.55rem', 
                      borderRadius: '4px', 
                      fontSize: '12.5px', 
                      fontWeight: '600',
                      background: badge.bg,
                      color: badge.color
                    }}>
                      {badge.label}
                    </span>
                  </td>
                  <td style={{ padding: '0.85rem 1rem', whiteSpace: 'nowrap' }}>
                    <div style={{ display: 'flex', gap: '5px' }}>
                      {app.status !== 'Completed' && (
                        <button 
                          onClick={() => handleUpdateStatus(app.id || app._id, 'Completed')}
                          style={{ background: '#10b981', color: 'white', border: 'none', padding: '0.25rem 0.55rem', borderRadius: '4px', fontSize: '12px', cursor: 'pointer', fontWeight: '600' }}
                          title="Mark as Completed"
                        >
                          ✓ Done
                        </button>
                      )}
                      {app.status !== 'Cancelled' && (
                        <button 
                          onClick={() => handleUpdateStatus(app.id || app._id, 'Cancelled')}
                          style={{ background: '#ef4444', color: 'white', border: 'none', padding: '0.25rem 0.55rem', borderRadius: '4px', fontSize: '12px', cursor: 'pointer', fontWeight: '600' }}
                          title="Mark as Cancelled"
                        >
                          ✕ Cancel
                        </button>
                      )}
                      <button 
                        onClick={() => handleDelete(app.id || app._id)}
                        style={{ background: '#f1f5f9', color: '#64748b', border: '1px solid #cbd5e1', padding: '0.25rem 0.45rem', borderRadius: '4px', fontSize: '12px', cursor: 'pointer' }}
                        title="Delete permanently"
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
    </div>
  );

  const displayedList = getDisplayedList();

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ color: 'var(--color-primary-dark)', margin: '0 0 0.35rem 0', fontSize: '1.8rem' }}>
            Appointments Roster
          </h1>
          <p style={{ margin: 0, color: '#64748b', fontSize: '14.5px' }}>
            Manage doctor clinical consultations and hospital service bookings.
          </p>
        </div>

        <button 
          onClick={fetchApps}
          className="btn btn-outline"
          style={{ fontSize: '14px', padding: '0.45rem 1rem', background: 'white' }}
        >
          🔄 Refresh
        </button>
      </div>
      
      {/* Category Tabs */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setActiveTab('service')} 
            className={activeTab === 'service' ? "btn btn-primary" : "btn btn-outline"}
            style={{ fontSize: '14.5px', padding: '0.45rem 1.1rem' }}
          >
            🏥 Service Appointments ({srvApps.length})
          </button>
          <button 
            onClick={() => setActiveTab('doctor')} 
            className={activeTab === 'doctor' ? "btn btn-primary" : "btn btn-outline"}
            style={{ fontSize: '14.5px', padding: '0.45rem 1.1rem' }}
          >
            🩺 Doctor Consultations ({docApps.length})
          </button>
          <button 
            onClick={() => setActiveTab('all')} 
            className={activeTab === 'all' ? "btn btn-primary" : "btn btn-outline"}
            style={{ fontSize: '14.5px', padding: '0.45rem 1.1rem' }}
          >
            📋 All Appointments ({allApps.length})
          </button>
        </div>

        {/* Quick Search */}
        <input 
          type="text"
          placeholder="Search by patient, service, doctor..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="form-control"
          style={{ maxWidth: '280px', padding: '0.45rem 0.85rem', fontSize: '14px' }}
        />
      </div>

      {/* Services Category Scope Notice */}
      {activeTab === 'service' && (
        <div style={{ 
          background: '#f0fdf4', 
          border: '1px solid #bbf7d0', 
          borderRadius: '8px', 
          padding: '0.65rem 1rem', 
          marginBottom: '1rem', 
          fontSize: '13.5px', 
          color: '#166534',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          flexWrap: 'wrap'
        }}>
          <strong>Included Hospital Services:</strong>
          <span style={{ background: '#dcfce7', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>X-Ray & Radiology</span>
          <span style={{ background: '#dcfce7', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>General Checkup</span>
          <span style={{ background: '#dcfce7', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>ENT</span>
          <span style={{ background: '#dcfce7', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>Laboratory Tests</span>
        </div>
      )}

      <GlassCard style={{ padding: '1.5rem' }}>
        {loading ? (
          <p style={{ textAlign: 'center', padding: '2rem' }}>Loading appointments from Firebase...</p>
        ) : (
          renderTable(displayedList, activeTab)
        )}
      </GlassCard>
    </div>
  );
};

export default AdminAppointments;
