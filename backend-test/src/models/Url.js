const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
  originalUrl:  { type: String, required: true },
  shortCode:    { type: String, required: true, unique: true },
  expiry:       { type: Date, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Url', urlSchema);
