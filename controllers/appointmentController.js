const Appointment = require('../models/Appointment');

// ✅ Book appointment (public)
exports.bookAppointment = async (req, res) => {
  try {
    const { patientName, phone, email, treatmentType, date, timeSlot, notes } = req.body;

    const appointment = await Appointment.create({
      patientName, phone, email,
      treatmentType, date, timeSlot,
      notes: notes || ''
    });

    res.status(201).json({ success: true, appointment });
  } catch (error) {
    console.error('Appointment error:', error);
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get all appointments (admin)
exports.getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.json({ success: true, appointments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get my appointments (patient)
exports.getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ email: req.user.email })
      .sort({ date: -1 });
    res.json({ success: true, appointments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update appointment status (admin)
exports.updateStatus = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json({ success: true, appointment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Delete appointment (admin)
exports.deleteAppointment = async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Appointment deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};