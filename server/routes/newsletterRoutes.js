const express = require('express');
const router = express.Router();
const { subscribe, listSubscribers } = require('../controllers/newsletterController');
const { protect, authorize } = require('../middleware/auth');
const { inquiryLimiter } = require('../middleware/rateLimiter');

router
  .route('/')
  .post(inquiryLimiter, subscribe)
  .get(protect, authorize('superadmin', 'admin'), listSubscribers);

module.exports = router;
