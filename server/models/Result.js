const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  competitionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Competition',
    required: true
  },
  competitionName: String,
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  eventName: String,
  swimmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Swimmer',
    required: true
  },
  swimmerName: String,
  clubId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Club',
    required: true
  },
  clubName: String,
  category: {
    type: String,
    required: true
  },
  gender: {
    type: String,
    required: true,
    enum: ['M', 'F']
  },
  time: {
    type: Number,
    required: true
  },
  timeFormatted: String,
  heat: Number,
  lane: Number,
  position: Number,
  points: {
    type: Number,
    default: 0
  },
  isPersonalBest: {
    type: Boolean,
    default: false
  },
  isSeasonBest: {
    type: Boolean,
    default: false
  },
  isRecord: {
    type: Boolean,
    default: false
  },
  recordType: String,
  isDisqualified: {
    type: Boolean,
    default: false
  },
  disqualificationReason: String,
  date: {
    type: Date,
    required: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

resultSchema.index({ competitionId: 1 });
resultSchema.index({ swimmerId: 1 });
resultSchema.index({ eventId: 1 });
resultSchema.index({ category: 1 });
resultSchema.index({ clubId: 1 });
resultSchema.index({ date: 1 });
resultSchema.index({ swimmerId: 1, eventId: 1 });
resultSchema.index({ eventId: 1, category: 1, gender: 1 });

module.exports = mongoose.model('Result', resultSchema);
