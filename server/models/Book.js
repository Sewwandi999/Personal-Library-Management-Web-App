const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  googleBookId: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: ''
  },
  authors: {
    type: [String],
    default: []
  },
  description: {
    type: String,
    default: ''
  },
  thumbnail: {
    type: String,
    default: ''
  },
  googleBooksLink: {
    type: String,
    default: ''
  },
  publishedDate: {
    type: String,
    default: ''
  },
  pageCount: {
    type: Number,
    default: 0
  },
  categories: {
    type: [String],
    default: []
  },
  // User-specific fields
  status: {
    type: String,
    enum: ['Want to Read', 'Reading', 'Completed'],
    default: 'Want to Read'
  },
  personalReview: {
    type: String,
    default: ''
  },
  savedAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Create compound index to prevent duplicate saves
bookSchema.index({ userId: 1, googleBookId: 1 }, { unique: true });

// Update the updatedAt timestamp before saving
bookSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Book', bookSchema);
