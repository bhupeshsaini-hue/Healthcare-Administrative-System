const express = require('express');
const router = express.Router();
const loginHistoryController = require('../controllers/loginHistoryController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/', authMiddleware, adminMiddleware, loginHistoryController.getLoginHistory);

module.exports = router;
