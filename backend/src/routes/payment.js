const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const auth = require('../middleware/auth');

// Protected routes
router.post('/create-checkout', auth, paymentController.createCheckout);
router.post('/create-portal', auth, paymentController.createPortal);
router.get('/history', auth, paymentController.getPaymentHistory);

// Webhook route (no auth needed, verified by signature)
router.post(
  '/webhook',
  express.raw({ type: 'application/json' }),
  paymentController.handleWebhook
);

module.exports = router;