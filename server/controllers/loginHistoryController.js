const LoginHistory = require('../models/LoginHistory');

exports.getLoginHistory = async (req, res) => {
  try {
    const history = await LoginHistory.find().sort({ loginDate: -1 }).limit(100);
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
