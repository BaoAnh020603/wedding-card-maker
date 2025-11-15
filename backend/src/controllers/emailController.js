const Card = require('../models/Card');

// Mock email controller (bạn có thể thêm nodemailer sau)
exports.shareCardByEmail = async (req, res) => {
  try {
    const { cardId } = req.params;
    const { recipients, message } = req.body;

    const card = await Card.findOne({
      _id: cardId,
      userId: req.userId
    }).populate('userId');

    if (!card) {
      return res.status(404).json({ message: 'Không tìm thấy thiệp' });
    }

    // Mock: Giả lập gửi email thành công
    console.log('Sending card to:', recipients);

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

// Lấy thông tin card công khai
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