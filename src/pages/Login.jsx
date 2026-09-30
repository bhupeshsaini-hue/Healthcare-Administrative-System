import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";
import '../styles/Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [showOtpScreen, setShowOtpScreen] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [userOtpInput, setUserOtpInput] = useState('');
  const [isOtpSending, setIsOtpSending] = useState(false);

  const getErrorMessage = (error) => {
    switch (error.code) {
      case 'auth/email-already-in-use':
        return 'An account with this email already exists.';
      case 'auth/invalid-credential':
        return 'Invalid email or password. If you are a new user, please click "Sign Up" below to create an account first.';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/popup-closed-by-user':
        return 'Google sign-in was cancelled.';
      case 'auth/too-many-requests':
        return 'Too many attempts. Please try again later.';
      default:
        return error.message;
    }
  };

  const handleRedirect = async (userId, user, customName = '', customPhone = '') => {
    try {
      const token = await user.getIdToken();
      const response = await fetch('http://localhost:5000/api/auth/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          firebaseUid: user.uid,
          name: customName || user.displayName || user.email.split('@')[0],
          email: user.email,
          phone: customPhone || user.phoneNumber || '',
          photoURL: user.photoURL || ''
        })
      });
      
      if (response.ok) {
        const mongoUser = await response.json();
        if (mongoUser.role === 'admin') {
          navigate('/admin');
        } else {
          // If first-time user and hasn't paid, we could route to payment, but for now just go home
          navigate('/');
        }
      } else {
        navigate('/');
      }
    } catch (error) {
      navigate('/');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isSignUp) {
        if (!showOtpScreen) {
          // Phase 1: Generate OTP and send via EmailJS
          try {
            const res = await fetch('http://localhost:5000/api/auth/send-otp', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ email, name: fullName })
            });
            if (res.ok) {
              setShowOtpScreen(true);
              alert('OTP sent to your email! Please check your inbox.');
            } else {
              const errorData = await res.json();
              alert(errorData.error || 'Failed to send OTP.');
            }
          } catch (error) {
            console.error("Failed to send OTP:", error);
            alert("Network Error: Failed to send OTP.");
          } finally {
            setIsOtpSending(false);
          }
          return;
        }

        // Phase 2: Verify OTP and create account
        try {
          const res = await fetch('http://localhost:5000/api/auth/verify-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, otp: userOtpInput })
          });
          
          if (!res.ok) {
            const errorData = await res.json();
            alert(errorData.error || "Invalid OTP. Please try again.");
            return;
          }

          const userCredential = await createUserWithEmailAndPassword(auth, email, password);
          const user = userCredential.user;
          
          alert('Account created successfully!');
          sessionStorage.setItem('2fa_verified', 'true');
          await handleRedirect(user.uid, user, fullName, phone);
        } catch (error) {
          console.error(error.code || error, error.message || "");
          if (error.code) alert(getErrorMessage(error));
          else alert("Failed to verify OTP.");
        }
      } else {
        if (!showOtpScreen) {
          // Phase 1 Login: Verify credentials and send OTP
          const userCredential = await signInWithEmailAndPassword(auth, email, password);
          
          setIsOtpSending(true);
          try {
            const res = await fetch('http://localhost:5000/api/auth/send-otp', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ email, name: userCredential.user.displayName || email })
            });
            if (res.ok) {
              setShowOtpScreen(true);
              alert('OTP sent to your email! Please check your inbox.');
            } else {
              const errorData = await res.json();
              alert(errorData.error || 'Failed to send OTP.');
            }
          } catch (error) {
            console.error("Failed to send OTP:", error);
            alert("Network Error: Failed to send OTP.");
          } finally {
            setIsOtpSending(false);
          }
          return;
        }

        // Phase 2 Login: Verify OTP
        try {
          const res = await fetch('http://localhost:5000/api/auth/verify-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, otp: userOtpInput })
          });
          
          if (!res.ok) {
            const errorData = await res.json();
            alert(errorData.error || "Invalid OTP. Please try again.");
            return;
          }

          sessionStorage.setItem('2fa_verified', 'true');
          if (auth.currentUser) {
             await handleRedirect(auth.currentUser.uid, auth.currentUser);
          } else {
             navigate('/');
          }
        } catch (error) {
          console.error(error);
          alert("Failed to verify OTP.");
        }
      }
    } catch (error) {
      console.error(error.code, error.message);
      alert(getErrorMessage(error));
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      await handleRedirect(user.uid, user);
    } catch (error) {
      console.error(error.code, error.message);
      alert(getErrorMessage(error));
    }
  };

  const toggleForm = (e) => {
    e.preventDefault();
    setIsSignUp(!isSignUp);
    setShowOtpScreen(false);
    setUserOtpInput('');
  };

  return (
    <div className="login-container">
      <div className="animate-on-scroll visible login-form-wrapper">
        <div className="login-card">
          <img src="/assets/logo.png" alt="MediCare+ Logo" className="login-logo" />
          <h2 className="login-heading">
            {isSignUp ? 'Create an Account' : 'Welcome Back'}
          </h2>
          <p className="login-subheading">
            {isSignUp ? 'Please fill in the details to register.' : 'Please enter your details to sign in.'}
          </p>
          
          <form onSubmit={handleSubmit} className="login-form">
            {isSignUp && !showOtpScreen && (
              <>
                <div className="form-group">
                  <label className="form-label" htmlFor="fullName">Full Name</label>
                  <input type="text" id="fullName" className="form-control" required placeholder="John Doe" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" className="form-control" required placeholder="+1 (555) 000-0000" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
              </>
            )}

            {showOtpScreen ? (
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label className="form-label" htmlFor="otp">Enter 6-digit OTP</label>
                <input 
                  type="text" 
                  id="otp" 
                  className="form-control" 
                  required 
                  placeholder="123456"
                  maxLength="6"
                  value={userOtpInput}
                  onChange={(e) => setUserOtpInput(e.target.value)} 
                />
              </div>
            ) : (
              <>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="form-control" 
                    required 
                    placeholder="patient@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)} 
                  />
                </div>
                <div className="form-group" style={{ marginBottom: isSignUp ? '1.5rem' : '0.5rem' }}>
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
              </>
            )}
            
            {!isSignUp && (
              <Link to="/forgot-password" className="forgot-password-link">Forgot Password?</Link>
            )}
            
            <button type="submit" className="btn btn-primary login-submit-btn" disabled={isOtpSending}>
              {isOtpSending ? 'Sending OTP...' : (showOtpScreen ? (isSignUp ? 'Verify & Sign Up' : 'Verify & Sign In') : (isSignUp ? 'Continue' : 'Sign In'))}
            </button>

            <div className="login-divider">
              <div className="divider-line"></div>
              <span className="divider-text">OR</span>
              <div className="divider-line"></div>
            </div>

            <button 
              type="button" 
              onClick={handleGoogleLogin}
              className="google-btn"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="google-btn-icon" />
              Continue with Google
            </button>
            
            <div className="toggle-form-text">
              {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
              <a href="#" onClick={toggleForm} className="toggle-form-link">
                {isSignUp ? 'Sign In' : 'Sign Up'}
              </a>
            </div>
          </form>
          
          <Link to="/" className="back-home-link">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;

