const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  beforeImage:   { type: String, required: true },
  afterImage:    { type: String, required: true },
  treatmentType: { type: String, required: true,
    enum: ['implants', 'whitening', 'braces', 'smile-makeover', 'other']
  },
  description:   { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Gallery', gallerySchema);