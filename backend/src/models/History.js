const mongoose = require('mongoose');

const historySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  cardId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Card',
    required: true,
    index: true
  },
  action: {
    type: String,
    enum: [
      'created',
      'updated_text',
      'updated_image',
      'added_sticker',
      'removed_sticker',
      'changed_background',
      'saved',
      'downloaded',
      'shared',
      'restored'
    ],
    required: true
  },
  description: {
    type: String,
    required: true
  },
  snapshot: {
    type: mongoose.Schema.Types.Mixed, // Lưu state của card tại thời điểm đó
    required: false
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed, // Thông tin bổ sung
    required: false
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  }
});

// Index để tìm kiếm nhanh
historySchema.index({ userId: 1, cardId: 1, timestamp: -1 });

module.exports = mongoose.model('History', historySchema);