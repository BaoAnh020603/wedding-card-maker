const express = require('express');
const router = express.Router();
const cardController = require('../controllers/cardController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// Tất cả routes đều cần authentication
router.use(auth);

// Tạo card mới
router.post('/', cardController.createCard);

// Lấy tất cả cards của user
router.get('/', cardController.getUserCards);

// Lấy card theo ID
router.get('/:id', cardController.getCardById);

// Cập nhật card
router.put('/:id', cardController.updateCard);

// Xóa card
router.delete('/:id', cardController.deleteCard);

// Upload ảnh
router.post('/upload', upload.single('image'), cardController.uploadImage);

module.exports = router;