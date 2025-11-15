const mongoose = require('mongoose');

const stickerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['hearts', 'flowers', 'rings', 'decorations', 'frames', 'icons'],
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  thumbnail: String,
  isPremium: {
    type: Boolean,
    default: false
  },
  tags: [String],
  width: {
    type: Number,
    default: 50
  },
  height: {
    type: Number,
    default: 50
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Sticker', stickerSchema);