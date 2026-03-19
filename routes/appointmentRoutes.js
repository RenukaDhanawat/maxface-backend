const express = require('express');
const router = express.Router();
const {
  bookAppointment, getAllAppointments,
  getMyAppointments, updateStatus, deleteAppointment
} = require('../controllers/appointmentController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/',              bookAppointment);
router.get('/',               protect, adminOnly, getAllAppointments);
router.get('/my',             protect, getMyAppointments);
router.patch('/:id/status',   protect, adminOnly, updateStatus);
router.delete('/:id',         protect, adminOnly, deleteAppointment);

module.exports = router;