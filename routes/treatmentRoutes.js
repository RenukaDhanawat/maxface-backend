const express = require('express');
const router = express.Router();
const {
  getAllTreatments, getTreatmentBySlug,
  createTreatment, updateTreatment, deleteTreatment
} = require('../controllers/treatmentController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/',          getAllTreatments);
router.get('/:slug',     getTreatmentBySlug);
router.post('/',         protect, adminOnly, createTreatment);
router.put('/:id',       protect, adminOnly, updateTreatment);
router.delete('/:id',    protect, adminOnly, deleteTreatment);

module.exports = router;