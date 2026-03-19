const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  name:           { type: String, required: true },
  specialization: { type: String, required: true },
  experience:     { type: Number, required: true },
  qualification:  { type: String, required: true },
  profileImage:   { type: String },
  bio:            { type: String },
  available:      { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Doctor', doctorSchema);