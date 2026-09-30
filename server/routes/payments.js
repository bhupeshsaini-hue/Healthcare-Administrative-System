const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/', authMiddleware, adminMiddleware, paymentController.getPayments);
router.post('/register', authMiddleware, paymentController.registerPayment);
router.get('/status', authMiddleware, paymentController.checkRegistrationFeeStatus);

module.exports = router;
