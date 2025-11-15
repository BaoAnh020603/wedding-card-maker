const express = require('express');
const router = express.Router();
const stickerController = require('../controllers/stickerController');

// Lấy tất cả stickers (public)
router.get('/', stickerController.getAllStickers);

// Lấy sticker theo ID (public)
router.get('/:id', stickerController.getStickerById);

// Tạo sticker mới (admin)
router.post('/', stickerController.createSticker);

module.exports = router;