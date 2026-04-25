const mongoose = require('mongoose');

const clubSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  shortName: {
    type: String,
    trim: true
  },
  logo: String,
  colors: {
    primary: {
      type: String,
      default: '#1e40af'
    },
    secondary: {
      type: String,
      default: '#3b82f6'
    }
  },
  address: String,
  city: {
    type: String,
    default: 'Tucumán'
  },
  phone: String,
  email: String,
  website: String,
  totalSwimmers: {
    type: Number,
    default: 0
  },
  totalMedals: {
    gold: {
      type: Number,
      default: 0
    },
    silver: {
      type: Number,
      default: 0
    },
    bronze: {
      type: Number,
      default: 0
    }
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

clubSchema.index({ name: 1 });

module.exports = mongoose.model('Club', clubSchema);
