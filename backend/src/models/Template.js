const mongoose = require('mongoose');

const templateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  thumbnail: String,
  category: {
    type: String,
    enum: ['classic', 'modern', 'romantic', 'elegant', 'floral'],
    default: 'classic'
  },
  layout: {
    type: {
      type: String,
      enum: ['vertical', 'horizontal'],
      default: 'vertical'
    },
    backgroundColor: {
      type: String,
      default: '#ffffff'
    },
    backgroundImage: String,
    textAreas: [{
      id: String,
      type: {
        type: String,
        enum: ['title', 'names', 'date', 'location', 'message']
      },
      defaultText: String,
      x: Number,
      y: Number,
      width: Number,
      fontSize: Number,
      fontFamily: String,
      color: String,
      textAlign: String
    }],
    imageAreas: [{
      id: String,
      type: {
        type: String,
        enum: ['photo', 'decoration']
      },
      x: Number,
      y: Number,
      width: Number,
      height: Number,
      defaultImage: String
    }]
  },
  isPremium: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Template', templateSchema);