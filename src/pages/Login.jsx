import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  sendEmailVerification
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import emailjs from '@emailjs/browser';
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

  const handleRedirect = async (userId, userEmail) => {
    try {
      if (userEmail === 'bhupeshsaini112@gmail.com') {
        navigate('/admin');
        return;
      }
      
      const userDoc = await getDoc(doc(db, 'users', userId));
      if (userDoc.exists() && userDoc.data().role === 'admin') {
        navigate('/admin');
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
          setIsOtpSending(true);
          const otp = Math.floor(100000 + Math.random() * 900000).toString();
          setGeneratedOtp(otp);

          // --- EMAILJS CONFIGURATION ---
          const serviceId = 'service_ze44u8f';
          const templateId = 'template_244husc';
          const publicKey = 'ZMJwjqIQe37o7GM5C';
          // -----------------------------

          const templateParams = {
            to_name: fullName,
            to_email: email,
            otp: otp,
          };

          try {
            await emailjs.send(serviceId, templateId, templateParams, publicKey);
            setShowOtpScreen(true);
            alert('OTP sent to your email! Please check your inbox.');
          } catch (error) {
            console.error("Failed to send OTP:", error);
            alert("EmailJS Error: " + (error.text || error.message || JSON.stringify(error)));
          } finally {
            setIsOtpSending(false);
          }
          return;
        }

        // Phase 2: Verify OTP and create account
        if (userOtpInput === generatedOtp) {
          const userCredential = await createUserWithEmailAndPassword(auth, email, password);
          const user = userCredential.user;
          
          const defaultRole = email === 'bhupeshsaini112@gmail.com' ? 'admin' : 'user';

          await setDoc(doc(db, 'users', user.uid), {
            fullName,
            phone,
            email: user.email,
            photoURL: user.photoURL || '',
            provider: 'password',
            role: defaultRole,
            createdAt: serverTimestamp()
          });

          alert('Account created successfully!');
          sessionStorage.setItem('2fa_verified', 'true');
          navigate('/');
        } else {
          alert("Invalid OTP. Please try again.");
        }
      } else {
        if (!showOtpScreen) {
          // Phase 1 Login: Verify credentials and send OTP
          const userCredential = await signInWithEmailAndPassword(auth, email, password);
          
          setIsOtpSending(true);
          const otp = Math.floor(100000 + Math.random() * 900000).toString();
          setGeneratedOtp(otp);

          // --- EMAILJS CONFIGURATION ---
          const serviceId = 'service_ze44u8f';
          const templateId = 'template_244husc';
          const publicKey = 'ZMJwjqIQe37o7GM5C';
          // -----------------------------

          const templateParams = {
            to_name: userCredential.user.displayName || email,
            to_email: email,
            otp: otp,
          };

          try {
            await emailjs.send(serviceId, templateId, templateParams, publicKey);
            setShowOtpScreen(true);
            alert('OTP sent to your email! Please check your inbox.');
          } catch (error) {
            console.error("Failed to send OTP:", error);
            alert("Failed to send OTP. Have you configured EmailJS credentials in Login.jsx?");
          } finally {
            setIsOtpSending(false);
          }
          return;
        }

        // Phase 2 Login: Verify OTP
        if (userOtpInput === generatedOtp) {
          sessionStorage.setItem('2fa_verified', 'true');
          // Wait for auth state to be updated, then redirect based on role
          if (auth.currentUser) {
             await handleRedirect(auth.currentUser.uid, auth.currentUser.email);
          } else {
             navigate('/');
          }
        } else {
          alert("Invalid OTP. Please try again.");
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

      const userDocRef = doc(db, 'users', user.uid);
      const userDocSnap = await getDoc(userDocRef);

      if (!userDocSnap.exists()) {
        const defaultRole = user.email === 'bhupeshsaini112@gmail.com' ? 'admin' : 'user';
        
        // User does not exist, create a new doc with default role
        await setDoc(userDocRef, {
          fullName: user.displayName || '',
          phone: user.phoneNumber || '',
          email: user.email || '',
          photoURL: user.photoURL || '',
          provider: 'google',
          role: defaultRole,
          createdAt: serverTimestamp()
        });
      } else {
        // User exists, update fields but DO NOT overwrite role
        await setDoc(userDocRef, {
          fullName: user.displayName || userDocSnap.data().fullName || '',
          photoURL: user.photoURL || userDocSnap.data().photoURL || '',
        }, { merge: true });
      }

      await handleRedirect(user.uid, user.email);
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

