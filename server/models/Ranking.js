const mongoose = require('mongoose');

const rankingEntrySchema = new mongoose.Schema({
  position: Number,
  swimmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Swimmer'
  },
  swimmerName: String,
  clubId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Club'
  },
  clubName: String,
  totalPoints: Number,
  totalEvents: Number,
  bestTime: Number,
  averageTime: Number,
  medals: {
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
  previousPosition: Number,
  positionChange: Number
}, { _id: false });

const rankingSchema = new mongoose.Schema({
  season: {
    type: Number,
    required: true
  },
  period: {
    type: String,
    enum: ['annual', 'semester', 'monthly'],
    default: 'annual'
  },
  startDate: Date,
  endDate: Date,
  rankingType: {
    type: String,
    enum: ['overall', 'category', 'club', 'event'],
    required: true
  },
  category: String,
  gender: {
    type: String,
    enum: ['M', 'F', 'ALL']
  },
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event'
  },
  clubId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Club'
  },
  rankings: [rankingEntrySchema],
  lastCalculated: Date,
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

rankingSchema.index({ season: 1 });
rankingSchema.index({ rankingType: 1 });
rankingSchema.index({ category: 1 });
rankingSchema.index({ isActive: 1 });

module.exports = mongoose.model('Ranking', rankingSchema);
