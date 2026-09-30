const Appointment = require('../models/Appointment');

exports.createAppointment = async (req, res) => {
  try {
    const newAppt = new Appointment({
      ...req.body,
      userId: req.user._id,
      email: req.user.email
    });
    await newAppt.save();
    res.status(201).json(newAppt);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getUserAppointments = async (req, res) => {
  try {
    const appts = await Appointment.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(appts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllAppointments = async (req, res) => {
  try {
    const appts = await Appointment.find().populate('userId', 'name email').sort({ createdAt: -1 });
    res.json(appts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateAppointmentStatus = async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;
    const updateData = {};
    if (status) updateData.status = status;
    if (paymentStatus) updateData.paymentStatus = paymentStatus;
    
    const appt = await Appointment.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(appt);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
