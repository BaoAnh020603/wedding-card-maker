const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const emailController = require('../controllers/emailController');
const auth = require('../middleware/auth');

// Chia sẻ thiệp qua email (cần auth)
router.post(
  '/share/:cardId',
  auth,
  [
    body('recipients')
      .isArray({ min: 1 })
      .withMessage('Phải có ít nhất 1 người nhận'),
    body('recipients.*')
      .isEmail()
      .withMessage('Email không hợp lệ'),
    body('message')
      .optional()
      .isLength({ max: 500 })
      .withMessage('Lời nhắn tối đa 500 ký tự')
  ],
  emailController.shareCardByEmail
);

// Xem thiệp công khai (không cần auth)
router.get('/public/:cardId', emailController.getPublicCard);

module.exports = router;