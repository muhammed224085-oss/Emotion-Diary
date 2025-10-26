const mongoose = require('mongoose');

const EntrySchema = new mongoose.Schema({
  date: { type: String, required: true },
  text: { type: String, required: true },
  emotion: { type: String, required: true },
  score: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Entry', EntrySchema);