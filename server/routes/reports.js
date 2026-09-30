const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/users', authMiddleware, adminMiddleware, reportController.exportUsers);
router.get('/appointments', authMiddleware, adminMiddleware, reportController.exportAppointments);
router.get('/doctors', authMiddleware, adminMiddleware, reportController.exportDoctors);
router.get('/services', authMiddleware, adminMiddleware, reportController.exportServices);
router.get('/login-history', authMiddleware, adminMiddleware, reportController.exportLoginHistory);
router.get('/payments', authMiddleware, adminMiddleware, reportController.exportPayments);

module.exports = router;
