const { createObjectCsvStringifier } = require('csv-writer');
const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Service = require('../models/Service');
const Appointment = require('../models/Appointment');
const LoginHistory = require('../models/LoginHistory');
const Payment = require('../models/Payment');

exports.exportUsers = async (req, res) => {
  try {
    const users = await User.find();
    const csvStringifier = createObjectCsvStringifier({
      header: [
        { id: 'name', title: 'User Name' },
        { id: 'email', title: 'Email' },
        { id: 'phone', title: 'Phone' },
        { id: 'role', title: 'Role' },
        { id: 'registrationDate', title: 'Registration Date' },
      ]
    });

    const records = users.map(user => ({
      name: user.name,
      email: user.email,
      phone: user.phone || 'N/A',
      role: user.role,
      registrationDate: new Date(user.createdAt).toLocaleDateString()
    }));

    const csvString = csvStringifier.getHeaderString() + csvStringifier.stringifyRecords(records);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=users.csv');
    res.status(200).send(csvString);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.exportAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find();
    const csvStringifier = createObjectCsvStringifier({
      header: [
        { id: 'patientName', title: 'Patient Name' },
        { id: 'serviceName', title: 'Service/Department' },
        { id: 'doctorName', title: 'Doctor' },
        { id: 'appointmentDate', title: 'Appointment Date' },
        { id: 'appointmentTime', title: 'Appointment Time' },
        { id: 'paymentStatus', title: 'Payment Status' },
        { id: 'appointmentStatus', title: 'Appointment Status' },
      ]
    });

    const records = appointments.map(appt => ({
      patientName: appt.patientName,
      serviceName: appt.serviceName || appt.department || 'N/A',
      doctorName: appt.doctorName || 'N/A',
      appointmentDate: appt.date,
      appointmentTime: appt.time,
      paymentStatus: appt.paymentStatus,
      appointmentStatus: appt.status
    }));

    const csvString = csvStringifier.getHeaderString() + csvStringifier.stringifyRecords(records);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=appointments.csv');
    res.status(200).send(csvString);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.exportDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    const csvStringifier = createObjectCsvStringifier({
      header: [
        { id: 'name', title: 'Name' },
        { id: 'spec', title: 'Specialization' },
        { id: 'experience', title: 'Experience' },
        { id: 'patientsTreated', title: 'Patients Treated' }
      ]
    });

    const csvString = csvStringifier.getHeaderString() + csvStringifier.stringifyRecords(doctors);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=doctors.csv');
    res.status(200).send(csvString);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.exportServices = async (req, res) => {
  try {
    const services = await Service.find();
    const csvStringifier = createObjectCsvStringifier({
      header: [
        { id: 'title', title: 'Service Name' },
        { id: 'desc', title: 'Description' }
      ]
    });

    const records = services.map(s => ({
      title: s.title,
      desc: s.desc
    }));

    const csvString = csvStringifier.getHeaderString() + csvStringifier.stringifyRecords(records);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=services.csv');
    res.status(200).send(csvString);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.exportLoginHistory = async (req, res) => {
  try {
    const history = await LoginHistory.find().sort({ loginDate: -1 });
    const csvStringifier = createObjectCsvStringifier({
      header: [
        { id: 'name', title: 'User Name' },
        { id: 'email', title: 'Email' },
        { id: 'role', title: 'Role' },
        { id: 'loginDate', title: 'Login Date' }
      ]
    });

    const records = history.map(h => ({
      name: h.name,
      email: h.email,
      role: h.role,
      loginDate: new Date(h.loginDate).toLocaleString()
    }));

    const csvString = csvStringifier.getHeaderString() + csvStringifier.stringifyRecords(records);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=login_history.csv');
    res.status(200).send(csvString);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.exportPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate('userId', 'name email').sort({ paymentDate: -1 });
    const csvStringifier = createObjectCsvStringifier({
      header: [
        { id: 'name', title: 'User Name' },
        { id: 'email', title: 'Email' },
        { id: 'amount', title: 'Amount' },
        { id: 'status', title: 'Status' },
        { id: 'purpose', title: 'Purpose' },
        { id: 'paymentDate', title: 'Payment Date' }
      ]
    });

    const records = payments.map(p => ({
      name: p.userId ? p.userId.name : 'Unknown',
      email: p.userId ? p.userId.email : 'Unknown',
      amount: p.amount,
      status: p.status,
      purpose: p.purpose,
      paymentDate: new Date(p.paymentDate).toLocaleString()
    }));

    const csvString = csvStringifier.getHeaderString() + csvStringifier.stringifyRecords(records);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=payments.csv');
    res.status(200).send(csvString);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
