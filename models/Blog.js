const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title:    { type: String, required: true },
  slug:     { type: String, required: true, unique: true },
  content:  { type: String, required: true },
  excerpt:  { type: String },
  author:   { type: String, default: 'Dr. MaxFace' },
  image:    { type: String },
  category: { type: String },
  tags:     [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('Blog', blogSchema);