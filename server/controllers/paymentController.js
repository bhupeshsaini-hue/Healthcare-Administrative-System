const Payment = require('../models/Payment');
const User = require('../models/User');

exports.getPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate('userId', 'name email').sort({ paymentDate: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.registerPayment = async (req, res) => {
  try {
    const { paymentId, amount, purpose } = req.body;
    
    const payment = new Payment({
      userId: req.user._id,
      paymentId,
      amount,
      purpose,
      status: 'paid'
    });
    
    await payment.save();
    
    if (purpose === 'registration') {
      req.user.registrationFeePaid = true;
      req.user.registrationPaymentId = paymentId;
      await req.user.save();
    }
    
    res.status(201).json({ message: 'Payment registered successfully', payment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.checkRegistrationFeeStatus = async (req, res) => {
  try {
    res.json({ registrationFeePaid: req.user.registrationFeePaid });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
