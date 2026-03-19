const Treatment = require('../models/Treatment');

exports.getAllTreatments = async (req, res) => {
  try {
    const treatments = await Treatment.find();
    res.json({ success: true, treatments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTreatmentBySlug = async (req, res) => {
  try {
    const treatment = await Treatment.findOne({ slug: req.params.slug });
    if (!treatment) return res.status(404).json({ message: 'Treatment not found' });
    res.json({ success: true, treatment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createTreatment = async (req, res) => {
  try {
    const treatment = await Treatment.create(req.body);
    res.status(201).json({ success: true, treatment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateTreatment = async (req, res) => {
  try {
    const treatment = await Treatment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, treatment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteTreatment = async (req, res) => {
  try {
    await Treatment.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Treatment deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};