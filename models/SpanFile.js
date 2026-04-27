const mongoose = require('mongoose');

const spanFileSchema = new mongoose.Schema({
  filename: {
    type: String,
    required: true
  },
  originalName: {
    type: String,
    required: true
  },
  filePath: {
    type: String,
    required: true
  },
  fileSize: {
    type: Number,
    required: true
  },
  uploadDate: {
    type: Date,
    default: Date.now
  },
  processed: {
    type: Boolean,
    default: false
  },
  totalClients: {
    type: Number,
    default: 0
  },
  clientsAtRisk: {
    type: Number,
    default: 0
  },
  totalShortfall: {
    type: Number,
    default: 0
  },
  totalPositions: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('SpanFile', spanFileSchema);
