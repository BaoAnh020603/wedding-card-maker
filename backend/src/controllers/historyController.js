const History = require('../models/History');
const Card = require('../models/Card');

// Tạo history entry
exports.createHistory = async (userId, cardId, action, description, snapshot = null, metadata = null) => {
  try {
    const history = new History({
      userId,
      cardId,
      action,
      description,
      snapshot,
      metadata
    });
    
    await history.save();
    return history;
  } catch (error) {
    console.error('Create history error:', error);
    throw error;
  }
};

// Lấy lịch sử của một card
exports.getCardHistory = async (req, res) => {
  try {
    const { cardId } = req.params;
    const { limit = 50, skip = 0 } = req.query;

    // Kiểm tra quyền truy cập card
    const card = await Card.findOne({
      _id: cardId,
      userId: req.userId
    });

    if (!card) {
      return res.status(404).json({ message: 'Không tìm thấy thiệp' });
    }

    const histories = await History.find({
      cardId,
      userId: req.userId
    })
      .sort({ timestamp: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip))
      .select('-snapshot'); // Không trả về snapshot để tiết kiệm bandwidth

    const total = await History.countDocuments({
      cardId,
      userId: req.userId
    });

    res.json({
      histories,
      total,
      hasMore: total > parseInt(skip) + histories.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Lấy tất cả lịch sử của user
exports.getUserHistory = async (req, res) => {
  try {
    const { limit = 100, skip = 0 } = req.query;

    const histories = await History.find({ userId: req.userId })
      .sort({ timestamp: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip))
      .populate('cardId', 'title')
      .select('-snapshot');

    const total = await History.countDocuments({ userId: req.userId });

    res.json({
      histories,
      total,
      hasMore: total > parseInt(skip) + histories.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Khôi phục từ snapshot
exports.restoreFromHistory = async (req, res) => {
  try {
    const { historyId } = req.params;

    const history = await History.findOne({
      _id: historyId,
      userId: req.userId
    });

    if (!history) {
      return res.status(404).json({ message: 'Không tìm thấy lịch sử' });
    }

    if (!history.snapshot) {
      return res.status(400).json({ message: 'Snapshot không tồn tại' });
    }

    // Cập nhật card với snapshot
    const card = await Card.findOneAndUpdate(
      { _id: history.cardId, userId: req.userId },
      { 
        customData: history.snapshot,
        updatedAt: Date.now()
      },
      { new: true }
    );

    if (!card) {
      return res.status(404).json({ message: 'Không tìm thấy thiệp' });
    }

    // Tạo history entry mới cho việc restore
    await exports.createHistory(
      req.userId,
      history.cardId,
      'restored',
      `Khôi phục từ ${new Date(history.timestamp).toLocaleString('vi-VN')}`,
      card.customData
    );

    res.json({
      message: 'Khôi phục thành công',
      card
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Xóa lịch sử cũ (cleanup)
exports.cleanupOldHistory = async (req, res) => {
  try {
    const daysToKeep = 90; // Giữ lịch sử 90 ngày
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

    const result = await History.deleteMany({
      userId: req.userId,
      timestamp: { $lt: cutoffDate }
    });

    res.json({
      message: 'Xóa lịch sử cũ thành công',
      deletedCount: result.deletedCount
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

module.exports = exports;