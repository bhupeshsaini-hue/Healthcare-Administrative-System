const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');

exports.getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({ isActive: { $ne: false } });
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addDoctor = async (req, res) => {
  try {
    const newDoctor = new Doctor(req.body);
    await newDoctor.save();
    res.status(201).json(newDoctor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    const hasAppointments = await Appointment.findOne({ doctorName: doctor.name });
    
    if (hasAppointments) {
      doctor.isActive = false;
      await doctor.save();
      return res.json({ message: 'Doctor archived (referenced by appointments)', archived: true });
    } else {
      await Doctor.findByIdAndDelete(req.params.id);
      return res.json({ message: 'Doctor deleted permanently', deleted: true });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

