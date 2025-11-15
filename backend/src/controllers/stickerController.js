const Sticker = require('../models/Sticker');
const User = require('../models/User');

// Lấy tất cả stickers
exports.getAllStickers = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    
    const stickers = await Sticker.find(filter).sort({ createdAt: -1 });
    
    // Nếu user không premium, chỉ trả về free stickers
    if (req.userId) {
      const user = await User.findById(req.userId);
      if (!user.isPremiumActive()) {
        const freeStickers = stickers.filter(s => !s.isPremium);
        return res.json({ stickers: freeStickers });
      }
    }
    
    res.json({ stickers });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Lấy sticker theo ID
exports.getStickerById = async (req, res) => {
  try {
    const sticker = await Sticker.findById(req.params.id);
    
    if (!sticker) {
      return res.status(404).json({ message: 'Không tìm thấy sticker' });
    }

    // Kiểm tra premium
    if (sticker.isPremium && req.userId) {
      const user = await User.findById(req.userId);
      if (!user.isPremiumActive()) {
        return res.status(403).json({ 
          message: 'Sticker này yêu cầu tài khoản Premium'
        });
      }
    }
    
    res.json({ sticker });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Tạo sticker mới (admin)
exports.createSticker = async (req, res) => {
  try {
    const sticker = new Sticker(req.body);
    await sticker.save();
    
    res.status(201).json({
      message: 'Tạo sticker thành công',
      sticker
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

module.exports = exports;