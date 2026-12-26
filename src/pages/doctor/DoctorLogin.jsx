import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { auth } from '../../firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword 
} from 'firebase/auth';
import { syncUserProfile } from '../../services/firestoreService';
import '../../styles/Login.css';

const DoctorLogin = () => {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [specialization, setSpecialization] = useState('Cardiology');
  const [loading, setLoading] = useState(false);

  const specializations = [
    'Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 
    'Dermatology', 'General Surgery', 'Ophthalmology', 'Gynecology', 'ENT'
  ];

  const handleDoctorSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isSignUp) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        const formattedName = doctorName.startsWith('Dr.') ? doctorName : `Dr. ${doctorName}`;
        
        // Save doctor profile
        await syncUserProfile(user, { 
          customName: formattedName, 
          role: 'doctor',
          spec: specialization 
        });

        sessionStorage.setItem('medicare_doctor_name', formattedName);
        sessionStorage.setItem('medicare_doctor_spec', specialization);
        navigate('/doctorpanel');
      } else {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const name = userCredential.user.displayName || userCredential.user.email.split('@')[0];
        const formattedName = name.startsWith('Dr.') ? name : `Dr. ${name}`;
        sessionStorage.setItem('medicare_doctor_name', formattedName);
        navigate('/doctorpanel');
      }
    } catch (error) {
      console.error('Doctor Login error:', error);
      alert(error.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const demoDoctors = [
    { name: 'Dr. Arjun Mehta', spec: 'Cardiology' },
    { name: 'Dr. Rajesh Varma', spec: 'General Checkup' },
    { name: 'Dr. Vikram Malhotra', spec: 'X-Ray & Radiology' },
    { name: 'Dr. Neha Gupta', spec: 'Laboratory Tests' },
    { name: 'Dr. Rohan Mehra', spec: 'ENT' },
    { name: 'Dr. Ananya Sharma', spec: 'Neurology' },
    { name: 'Dr. Priya Nair', spec: 'Pediatrics' },
    { name: 'Dr. Rahul Kapoor', spec: 'Orthopedics' },
    { name: 'Dr. Kavya Iyer', spec: 'Dermatology' }
  ];

  const handleQuickDemoAccess = (doc = demoDoctors[0]) => {
    sessionStorage.setItem('medicare_doctor_name', doc.name);
    sessionStorage.setItem('medicare_doctor_spec', doc.spec);
    navigate('/doctorpanel');
  };

  return (
    <div className="login-container" style={{ minHeight: '100vh', background: 'var(--color-bg-light)', padding: '2rem 1rem' }}>
      <div className="login-form-wrapper" style={{ maxWidth: '480px', margin: '0 auto' }}>
        <div className="login-card" style={{ padding: '2rem' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div style={{ 
              width: '60px', 
              height: '60px', 
              borderRadius: '50%', 
              background: '#e0f2fe', 
              color: 'var(--color-primary)',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 1rem auto',
              fontSize: '1.8rem'
            }}>
              🩺
            </div>
            <h2 style={{ fontSize: '1.75rem', color: 'var(--color-primary-dark)', margin: '0 0 0.35rem 0' }}>
              Doctor Portal Login
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--color-text-light)', margin: 0 }}>
              Access your appointments, patient roster, and professional profile.
            </p>
          </div>

          <form onSubmit={handleDoctorSubmit} className="login-form">
            {isSignUp && (
              <>
                <div className="form-group">
                  <label className="form-label" htmlFor="doctorName">Doctor Name</label>
                  <input 
                    type="text" 
                    id="doctorName" 
                    className="form-control" 
                    required 
                    placeholder="e.g. Arjun Mehta" 
                    value={doctorName} 
                    onChange={(e) => setDoctorName(e.target.value)} 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="specialization">Department / Specialization</label>
                  <select 
                    id="specialization" 
                    className="form-control" 
                    value={specialization} 
                    onChange={(e) => setSpecialization(e.target.value)}
                  >
                    {specializations.map(spec => (
                      <option key={spec} value={spec}>{spec}</option>
                    ))}
                  </select>
                </div>
              </>
            )}

            <div className="form-group">
              <label className="form-label" htmlFor="email">Doctor Email</label>
              <input 
                type="email" 
                id="email" 
                className="form-control" 
                required 
                placeholder="doctor@hospital.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <input 
                type="password" 
                id="password" 
                className="form-control" 
                required 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={loading}>
              {loading ? 'Authenticating...' : (isSignUp ? 'Register Doctor Account' : 'Sign In to Doctor Panel')}
            </button>
          </form>

          <div style={{ margin: '1.25rem 0', textAlign: 'center', position: 'relative' }}>
            <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0' }} />
            <span style={{ position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)', background: '#ffffff', padding: '0 10px', fontSize: '13px', color: '#94a3b8' }}>
              OR QUICK ACCESS
            </span>
          </div>

          {/* 1-Click Access for convenience */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <span style={{ fontSize: '13px', color: '#64748b', textAlign: 'center' }}>
              Quick Enter as Specialist:
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              {demoDoctors.map((doc, i) => (
                <button 
                  key={i}
                  type="button" 
                  onClick={() => handleQuickDemoAccess(doc)} 
                  className="btn btn-outline" 
                  style={{ fontSize: '13px', padding: '0.45rem 0.5rem', textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                >
                  ⚡ {doc.spec}
                </button>
              ))}
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '14.5px' }}>
            <span style={{ color: 'var(--color-text-light)' }}>
              {isSignUp ? 'Already registered?' : "New Doctor?"}{' '}
            </span>
            <button 
              type="button" 
              onClick={() => setIsSignUp(!isSignUp)} 
              style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontWeight: 'bold', cursor: 'pointer', padding: 0 }}
            >
              {isSignUp ? 'Sign In here' : 'Create Doctor Account'}
            </button>
          </div>

          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <Link to="/" style={{ fontSize: '14px', color: '#64748b' }}>
              &larr; Back to Patient Portal
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DoctorLogin;
