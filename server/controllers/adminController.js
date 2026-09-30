const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Service = require('../models/Service');
const Appointment = require('../models/Appointment');
const LoginHistory = require('../models/LoginHistory');

exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalAdmins = await User.countDocuments({ role: 'admin' });
    const totalDoctors = await Doctor.countDocuments();
    const totalServices = await Service.countDocuments();
    const totalAppointments = await Appointment.countDocuments();
    const paidUsers = await User.countDocuments({ registrationFeePaid: true });
    
    const recentAppointments = await Appointment.find().sort({ createdAt: -1 }).limit(5);
    const recentLogins = await LoginHistory.find().sort({ loginDate: -1 }).limit(5);

    res.json({
      totalUsers,
      totalAdmins,
      totalDoctors,
      totalServices,
      totalAppointments,
      paidUsers,
      recentAppointments,
      recentLogins
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
