const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firebaseUid: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  registrationFeePaid: { type: Boolean, default: false },
  registrationPaymentId: { type: String },
  photoURL: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
