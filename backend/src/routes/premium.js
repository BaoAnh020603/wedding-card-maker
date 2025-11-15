const express = require('express');
const router = express.Router();
const premiumController = require('../controllers/premiumController');
const auth = require('../middleware/auth');

// Tất cả routes cần authentication
router.use(auth);

// Lấy thông tin premium
router.get('/status', premiumController.getPremiumStatus);

// Nâng cấp premium
router.post('/upgrade', premiumController.upgradeToPremium);

// Hủy premium
router.post('/cancel', premiumController.cancelPremium);

module.exports = router;