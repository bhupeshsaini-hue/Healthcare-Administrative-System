const User = require('../models/User');

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getUserProfile = async (req, res) => {
  try {
    res.json(req.user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.makeAdmin = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    user.role = 'admin';
    await user.save();
    res.json({ message: 'User promoted to admin successfully', user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.revokeAdmin = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    // Safety check to not revoke self if there are no other admins
    const adminCount = await User.countDocuments({ role: 'admin' });
    if (adminCount <= 1 && user.role === 'admin') {
      return res.status(400).json({ message: 'Cannot revoke the last admin' });
    }
    
    user.role = 'user';
    await user.save();
    res.json({ message: 'Admin role revoked successfully', user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
