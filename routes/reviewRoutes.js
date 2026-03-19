const express = require('express');
const router = express.Router();
const { submitReview, getApprovedReviews, approveReview } = require('../controllers/reviewController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/',            submitReview);
router.get('/',             getApprovedReviews);
router.patch('/:id/approve', protect, adminOnly, approveReview);

module.exports = router;