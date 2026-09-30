const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  patientName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  department: { type: String },
  doctorName: { type: String },
  serviceName: { type: String },
  date: { type: String, required: true },
  time: { type: String, required: true },
  message: { type: String },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'cancelled'], default: 'pending' },
  status: { type: String, enum: ['Scheduled', 'Completed', 'Pending', 'Cancelled'], default: 'Scheduled' },
  amount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);
