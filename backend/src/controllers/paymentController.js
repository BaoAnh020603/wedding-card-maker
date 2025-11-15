const Payment = require('../models/Payment');
const User = require('../models/User');

// Temporary mock implementation (thay bằng Stripe thật sau)
exports.createCheckout = async (req, res) => {
  try {
    const { plan } = req.body;
    
    if (!['monthly', 'yearly'].includes(plan)) {
      return res.status(400).json({ message: 'Gói không hợp lệ' });
    }

    // Mock checkout session
    res.json({
      sessionId: 'mock_session_' + Date.now(),
      url: `${process.env.FRONTEND_URL}/payment/success?session_id=mock`
    });
  } catch (error) {
    console.error('Create checkout error:', error);
    res.status(500).json({ message: 'Lỗi tạo checkout', error: error.message });
  }
};

exports.createPortal = async (req, res) => {
  try {
    res.json({
      url: `${process.env.FRONTEND_URL}/settings/billing`
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi tạo portal', error: error.message });
  }
};

exports.handleWebhook = async (req, res) => {
  res.json({ received: true });
};

exports.getPaymentHistory = async (req, res) => {
  try {
    const payments = await Payment.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ payments });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

module.exports = exports;