const mongoose = require('mongoose');

const previousRecordSchema = new mongoose.Schema({
  swimmerId: mongoose.Schema.Types.ObjectId,
  swimmerName: String,
  time: Number,
  date: Date
}, { _id: false });

const recordSchema = new mongoose.Schema({
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  eventName: String,
  category: {
    type: String,
    required: true
  },
  gender: {
    type: String,
    required: true,
    enum: ['M', 'F']
  },
  recordType: {
    type: String,
    enum: ['provincial', 'national'],
    default: 'provincial'
  },
  swimmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Swimmer',
    required: true
  },
  swimmerName: String,
  clubId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Club'
  },
  clubName: String,
  time: {
    type: Number,
    required: true
  },
  timeFormatted: String,
  competitionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Competition'
  },
  competitionName: String,
  date: {
    type: Date,
    required: true
  },
  venue: String,
  previousRecord: previousRecordSchema,
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

recordSchema.index({ eventId: 1, category: 1, gender: 1, recordType: 1 }, { unique: true });
recordSchema.index({ swimmerId: 1 });
recordSchema.index({ date: 1 });

module.exports = mongoose.model('Record', recordSchema);
