const mongoose = require('mongoose');

const competitionEventSchema = new mongoose.Schema({
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  categories: [String],
  scheduledDate: Date,
  scheduledTime: String
}, { _id: false });

const competitionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: String,
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  venue: String,
  city: {
    type: String,
    default: 'Tucumán'
  },
  poolLength: {
    type: Number,
    enum: [25, 50],
    default: 25
  },
  organizingClubId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Club'
  },
  status: {
    type: String,
    enum: ['upcoming', 'ongoing', 'completed', 'cancelled'],
    default: 'upcoming'
  },
  events: [competitionEventSchema],
  totalParticipants: {
    type: Number,
    default: 0
  },
  totalRaces: {
    type: Number,
    default: 0
  },
  meetManagerFileId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MeetManagerFile'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

competitionSchema.index({ status: 1 });
competitionSchema.index({ startDate: 1 });
competitionSchema.index({ endDate: 1 });

module.exports = mongoose.model('Competition', competitionSchema);
