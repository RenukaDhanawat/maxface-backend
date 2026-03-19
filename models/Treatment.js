const mongoose = require('mongoose');

const treatmentSchema = new mongoose.Schema({
  title:        { type: String, required: true },
  slug:         { type: String, required: true, unique: true },
  description:  { type: String, required: true },
  benefits:     [{ type: String }],
  procedure:    [{ type: String }],
  costRange:    { type: String },
  recoveryTime: { type: String },
  image:        { type: String },
  faqs: [{
    question: String,
    answer:   String
  }]
}, { timestamps: true });

module.exports = mongoose.model('Treatment', treatmentSchema);