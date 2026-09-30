const mongoose = require('mongoose');

const loginHistorySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String },
  email: { type: String },
  role: { type: String },
  loginDate: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('LoginHistory', loginHistorySchema);
