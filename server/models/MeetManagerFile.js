const mongoose = require('mongoose');

const parsedResultSchema = new mongoose.Schema({
  position: Number,
  swimmerName: String,
  club: String,
  time: String,
  heat: Number,
  lane: Number
}, { _id: false });

const parsedEventSchema = new mongoose.Schema({
  eventName: String,
  category: String,
  gender: String,
  results: [parsedResultSchema]
}, { _id: false });

const meetManagerFileSchema = new mongoose.Schema({
  originalFileName: {
    type: String,
    required: true
  },
  fileUrl: {
    type: String,
    required: true
  },
  fileSize: Number,
  mimeType: String,
  competitionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Competition'
  },
  parseStatus: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed'],
    default: 'pending'
  },
  parseError: String,
  parsedData: {
    competitionName: String,
    date: Date,
    venue: String,
    totalEvents: Number,
    totalResults: Number,
    events: [parsedEventSchema]
  },
  processedAt: Date,
  resultsImported: {
    type: Boolean,
    default: false
  },
  importedResultsCount: {
    type: Number,
    default: 0
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

meetManagerFileSchema.index({ competitionId: 1 });
meetManagerFileSchema.index({ parseStatus: 1 });
meetManagerFileSchema.index({ uploadedBy: 1 });
meetManagerFileSchema.index({ createdAt: 1 });

module.exports = mongoose.model('MeetManagerFile', meetManagerFileSchema);
