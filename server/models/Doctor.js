const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  spec: { type: String, required: true },
  experience: { type: String, required: true },
  education: { type: String },
  desc: { type: String },
  achievements: { type: String },
  image: { type: String },
  patientsTreated: { type: String },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Doctor', doctorSchema);
