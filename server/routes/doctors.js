const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/doctorController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/', doctorController.getDoctors);
router.get('/:id', doctorController.getDoctorById);
router.post('/', authMiddleware, adminMiddleware, doctorController.addDoctor);
router.put('/:id', authMiddleware, adminMiddleware, doctorController.updateDoctor);
router.delete('/:id', authMiddleware, adminMiddleware, doctorController.deleteDoctor);

module.exports = router;
