const mongoose = require('mongoose');

const cardSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  templateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Template',
    required: true
  },
  title: {
    type: String,
    default: 'Thiệp Cưới Của Tôi'
  },
  customData: {
    backgroundColor: String,
    backgroundImage: String,
    textElements: [{
      id: String,
      text: String,
      x: Number,
      y: Number,
      fontSize: Number,
      fontFamily: String,
      color: String
    }],
    imageElements: [{
      id: String,
      imageUrl: String,
      x: Number,
      y: Number,
      width: Number,
      height: Number
    }],
    stickerElements: [{  // THÊM MỚI
      id: String,
      stickerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Sticker'
      },
      stickerUrl: String,
      x: Number,
      y: Number,
      width: Number,
      height: Number,
      rotation: {
        type: Number,
        default: 0
      },
      opacity: {
        type: Number,
        default: 1
      }
    }]
  },
  previewImage: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

cardSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Card', cardSchema);