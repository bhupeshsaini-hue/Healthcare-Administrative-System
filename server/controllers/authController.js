const admin = require('firebase-admin');
const { getAuth } = require('firebase-admin/auth');
const nodemailer = require('nodemailer');
const User = require('../models/User');
const LoginHistory = require('../models/LoginHistory');
const Otp = require('../models/Otp');

exports.syncUser = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided' });
    }
    const idToken = authHeader.split('Bearer ')[1];
    const decodedToken = await getAuth().verifyIdToken(idToken);
    
    // We trust decodedToken.uid and decodedToken.email
    const firebaseUid = decodedToken.uid;
    const email = decodedToken.email;
    const { name, phone, photoURL } = req.body;
    
    let user = await User.findOne({ firebaseUid });
    
    // First user check for hardcoded admin email to bootstrap
    const defaultRole = email === 'bhupeshsaini112@gmail.com' ? 'admin' : 'user';

    if (!user) {
      user = new User({
        firebaseUid,
        name,
        email,
        phone,
        photoURL,
        role: defaultRole
      });
      await user.save();
    } else {
      // Update fields if they changed, except role
      user.name = name || user.name;
      user.photoURL = photoURL || user.photoURL;
      if (phone) user.phone = phone;
      await user.save();
    }

    // Log the login history
    const loginHist = new LoginHistory({
      userId: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    });
    await loginHist.save();

    res.status(200).json(user);
  } catch (error) {
    console.error('Error syncing user:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.sendOtp = async (req, res) => {
  try {
    const { email, name } = req.body;
    
    // Generate a 6-digit OTP
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();

    // Store in DB, will expire in 5 mins
    await Otp.findOneAndUpdate(
      { email }, 
      { otp: generatedOtp, createdAt: Date.now() }, 
      { upsert: true, new: true }
    );

    // Setup Nodemailer transport
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD
      }
    });

    const mailOptions = {
      from: `"MediCare+" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Your MediCare+ Verification Code',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>MediCare+ Registration</h2>
          <p>Hi ${name || 'User'},</p>
          <p>Your one-time verification code is:</p>
          <h1 style="color: #10b981; letter-spacing: 5px;">${generatedOtp}</h1>
          <p>This code will expire in 5 minutes.</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'OTP sent successfully' });

  } catch (error) {
    console.error('Error sending OTP:', error);
    res.status(500).json({ error: 'Failed to send OTP. Please check backend configuration.' });
  }
};

exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const otpRecord = await Otp.findOne({ email });

    if (!otpRecord) {
      return res.status(400).json({ error: 'OTP expired or not found. Please request a new one.' });
    }

    if (otpRecord.otp !== otp) {
      return res.status(400).json({ error: 'Invalid OTP.' });
    }

    // OTP matched, delete it so it can't be reused
    await Otp.deleteOne({ email });

    res.status(200).json({ message: 'OTP verified successfully' });

  } catch (error) {
    console.error('Error verifying OTP:', error);
    res.status(500).json({ error: error.message });
  }
};
