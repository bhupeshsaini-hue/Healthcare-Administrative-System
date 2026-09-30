const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.post('/', authMiddleware, appointmentController.createAppointment);
router.get('/my-appointments', authMiddleware, appointmentController.getUserAppointments);
router.get('/', authMiddleware, adminMiddleware, appointmentController.getAllAppointments);
router.put('/:id', authMiddleware, adminMiddleware, appointmentController.updateAppointmentStatus);

module.exports = router;
