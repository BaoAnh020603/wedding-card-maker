const Card = require('../models/Card');
const cloudinary = require('cloudinary').v2;
const { createHistory } = require('./historyController');

// Tạo card mới
exports.createCard = async (req, res) => {
  try {
    const { templateId, title, customData } = req.body;
    
    const card = new Card({
      userId: req.userId,
      templateId,
      title,
      customData
    });
    
    await card.save();
    await card.populate('templateId');

    // Tạo history entry
    await createHistory(
      req.userId,
      card._id,
      'created',
      `Tạo thiệp mới: ${title}`,
      customData
    );
    
    res.status(201).json({
      message: 'Tạo thiệp thành công',
      card
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Cập nhật card
exports.updateCard = async (req, res) => {
  try {
    const { title, customData } = req.body;
    
    const oldCard = await Card.findOne({
      _id: req.params.id,
      userId: req.userId
    });

    if (!oldCard) {
      return res.status(404).json({ message: 'Không tìm thấy thiệp' });
    }

    // Xác định loại thay đổi
    let action = 'saved';
    let description = 'Lưu thiệp';

    if (customData.textElements?.length !== oldCard.customData.textElements?.length) {
      action = 'updated_text';
      description = 'Cập nhật văn bản';
    } else if (customData.imageElements?.length !== oldCard.customData.imageElements?.length) {
      action = 'updated_image';
      description = 'Cập nhật hình ảnh';
    } else if (customData.stickerElements?.length > oldCard.customData.stickerElements?.length) {
      action = 'added_sticker';
      description = 'Thêm sticker';
    } else if (customData.stickerElements?.length < oldCard.customData.stickerElements?.length) {
      action = 'removed_sticker';
      description = 'Xóa sticker';
    } else if (customData.backgroundColor !== oldCard.customData.backgroundColor) {
      action = 'changed_background';
      description = 'Thay đổi màu nền';
    }

    const card = await Card.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { title, customData, updatedAt: Date.now() },
      { new: true }
    ).populate('templateId');

    // Tạo history entry với snapshot
    await createHistory(
      req.userId,
      card._id,
      action,
      description,
      customData
    );
    
    res.json({
      message: 'Cập nhật thành công',
      card
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Upload ảnh
exports.uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Vui lòng chọn ảnh' });
    }
    
    res.json({
      message: 'Upload thành công',
      imageUrl: req.file.path
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Lấy tất cả cards của user
exports.getUserCards = async (req, res) => {
  try {
    const cards = await Card.find({ userId: req.userId })
      .populate('templateId')
      .sort({ updatedAt: -1 });
    
    res.json({ cards });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Lấy card theo ID
exports.getCardById = async (req, res) => {
  try {
    const card = await Card.findOne({
      _id: req.params.id,
      userId: req.userId
    }).populate('templateId');
    
    if (!card) {
      return res.status(404).json({ message: 'Không tìm thấy thiệp' });
    }
    
    res.json({ card });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Cập nhật card
exports.updateCard = async (req, res) => {
  try {
    const { title, customData } = req.body;
    
    const card = await Card.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { title, customData, updatedAt: Date.now() },
      { new: true }
    ).populate('templateId');
    
    if (!card) {
      return res.status(404).json({ message: 'Không tìm thấy thiệp' });
    }
    
    res.json({
      message: 'Cập nhật thành công',
      card
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Xóa card
exports.deleteCard = async (req, res) => {
  try {
    const card = await Card.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });
    
    if (!card) {
      return res.status(404).json({ message: 'Không tìm thấy thiệp' });
    }
    
    res.json({ message: 'Xóa thiệp thành công' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Upload ảnh
exports.uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Vui lòng chọn ảnh' });
    }
    
    res.json({
      message: 'Upload thành công',
      imageUrl: req.file.path
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};