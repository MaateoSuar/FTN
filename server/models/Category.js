const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true
  },
  ageMin: {
    type: Number,
    required: true
  },
  ageMax: {
    type: Number,
    required: true
  },
  gender: {
    type: String,
    enum: ['M', 'F', 'BOTH'],
    default: 'BOTH'
  },
  description: String,
  order: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

categorySchema.index({ code: 1 });
categorySchema.index({ name: 1 });

module.exports = mongoose.model('Category', categorySchema);
