const mongoose = require('mongoose');

const personalBestSchema = new mongoose.Schema({
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  eventName: String,
  time: {
    type: Number,
    required: true
  },
  competitionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Competition'
  },
  competitionName: String,
  date: Date,
  category: String
}, { _id: false });

const swimmerSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  dateOfBirth: {
    type: Date,
    required: true
  },
  gender: {
    type: String,
    enum: ['M', 'F'],
    required: true
  },
  clubId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Club',
    required: true
  },
  currentCategory: String,
  profileImage: String,
  bio: String,
  totalCompetitions: {
    type: Number,
    default: 0
  },
  totalEvents: {
    type: Number,
    default: 0
  },
  personalBests: [personalBestSchema],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

swimmerSchema.index({ clubId: 1 });
swimmerSchema.index({ gender: 1 });
swimmerSchema.index({ currentCategory: 1 });
swimmerSchema.index({ lastName: 1, firstName: 1 });

swimmerSchema.virtual('age').get(function() {
  if (!this.dateOfBirth) return null;
  const today = new Date();
  const birthDate = new Date(this.dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
});

swimmerSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

swimmerSchema.set('toJSON', { virtuals: true });
swimmerSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Swimmer', swimmerSchema);
