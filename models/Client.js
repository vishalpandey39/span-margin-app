const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
  clientId: {
    type: String,
    required: true,
    unique: true
  },
  clientName: {
    type: String,
    required: true
  },
  totalMargin: {
    type: Number,
    default: 0
  },
  availableMargin: {
    type: Number,
    default: 0
  },
  shortfall: {
    type: Number,
    default: 0
  },
  isAtRisk: {
    type: Boolean,
    default: false
  },
  positions: [{
    symbol: String,
    quantity: Number,
    price: Number,
    value: Number
  }],
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Client', clientSchema);
