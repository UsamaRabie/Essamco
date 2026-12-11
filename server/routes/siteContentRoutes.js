const express = require('express');
const router = express.Router();
const { getSiteContent, updateSiteContent } = require('../controllers/siteContentController');
const { protect, authorize } = require('../middleware/auth');
const { apiLimiter, contentLimiter } = require('../middleware/rateLimiter');

router.get('/', contentLimiter, getSiteContent);
router.put('/', apiLimiter, protect, authorize('superadmin', 'admin'), updateSiteContent);

module.exports = router;
