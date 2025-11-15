const Card = require('../models/Card');
const { sendCardEmail } = require('../config/email');
const { validationResult } = require('express-validator');

// Gửi thiệp qua email
exports.shareCardByEmail = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { cardId } = req.params;
    const { recipients, message } = req.body;

    // Lấy thông tin card
    const card = await Card.findOne({
      _id: cardId,
      userId: req.userId
    }).populate('userId');

    if (!card) {
      return res.status(404).json({ message: 'Không tìm thấy thiệp' });
    }

    // Gửi email cho từng người nhận
    const emailPromises = recipients.map(email => 
      sendCardEmail(email, card, card.userId.name, message)
    );

    await Promise.all(emailPromises);

    res.json({
      message: 'Đã gửi thiệp qua email thành công',
      sentTo: recipients
    });
  } catch (error) {
    console.error('Share card error:', error);
    res.status(500).json({ 
      message: 'Không thể gửi email', 
      error: error.message 
    });
  }
};

// Lấy thông tin card công khai (không cần auth)
exports.getPublicCard = async (req, res) => {
  try {
    const card = await Card.findById(req.params.cardId)
      .populate('templateId')
      .populate('userId', 'name');
    
    if (!card) {
      return res.status(404).json({ message: 'Không tìm thấy thiệp' });
    }
    
    res.json({ card });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};