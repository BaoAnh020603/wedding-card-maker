const express = require('express');
const router = express.Router();
const historyController = require('../controllers/historyController');
const auth = require('../middleware/auth');

// Tất cả routes cần authentication
router.use(auth);

// Lấy lịch sử của một card
router.get('/card/:cardId', historyController.getCardHistory);

// Lấy tất cả lịch sử của user
router.get('/user', historyController.getUserHistory);

// Khôi phục từ snapshot
router.post('/restore/:historyId', historyController.restoreFromHistory);

// Xóa lịch sử cũ
router.delete('/cleanup', historyController.cleanupOldHistory);

module.exports = router;