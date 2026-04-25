const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  distance: {
    type: Number,
    required: true
  },
  stroke: {
    type: String,
    required: true,
    enum: ['Libres', 'Espalda', 'Pecho', 'Mariposa', 'Combinado']
  },
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true
  },
  isRelay: {
    type: Boolean,
    default: false
  },
  relaySize: Number,
  gender: {
    type: String,
    enum: ['M', 'F', 'MIXTO']
  },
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

eventSchema.index({ code: 1 });
eventSchema.index({ stroke: 1 });
eventSchema.index({ distance: 1 });

module.exports = mongoose.model('Event', eventSchema);
