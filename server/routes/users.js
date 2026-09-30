const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/profile', authMiddleware, userController.getUserProfile);
router.get('/', authMiddleware, adminMiddleware, userController.getUsers);
router.put('/:id/make-admin', authMiddleware, adminMiddleware, userController.makeAdmin);
router.put('/:id/revoke-admin', authMiddleware, adminMiddleware, userController.revokeAdmin);

module.exports = router;
