const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientId:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  patientName:   { type: String, required: true },
  phone:         { type: String, required: true },
  email:         { type: String, required: true },
  treatmentType: { type: String, required: true },
  date:          { type: Date, required: true },
  timeSlot:      { type: String, required: true },
  status:        { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
  notes:         { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);