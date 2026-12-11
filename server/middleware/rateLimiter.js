const rateLimit = require('express-rate-limit');

// General API rate limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: Number(process.env.API_RATE_LIMIT_MAX) || 300, // 300 per 15 minutes by default
  standardHeaders: true,
  legacyHeaders: false,
  // The public site content read is fetched by every page view, so it must never be
  // the request that rate-limits a visitor out of the quote form. It has its own
  // limit below instead.
  skip: (req) => {
    if (req.method !== 'GET') return false;
    const path = req.originalUrl.split('?')[0].replace(/\/$/, '');
    // Public catalogue and content reads are what a page view costs; they get the
    // generous publicReadLimiter instead so a visitor is never locked out of the site.
    return ['/site-content', '/products', '/categories', '/brands'].some((p) => path.endsWith(`/api${p}`) || path.endsWith(p));
  },
  message: {
    success: false,
    message: 'Too many requests from this IP address, please try again after 15 minutes.',
  },
});

// Strict rate limiter for authentication endpoints (anti-brute-force)
// Tracks both client IP and target account email to prevent distributed credential stuffing
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: Number(process.env.AUTH_RATE_LIMIT_MAX) || 10, // Max 10 attempts per IP/account window
  standardHeaders: true,
  legacyHeaders: false,
  validate: { keyGeneratorIpFallback: false },
  keyGenerator: (req) => {
    const email =
      req.body && typeof req.body.email === 'string'
        ? req.body.email.trim().toLowerCase()
        : '';
    return `${req.ip}_${email}`;
  },
  message: {
    success: false,
    message: 'Too many login attempts. Rate limit exceeded. Please try again after 15 minutes.',
  },
});

// Rate limiter for public inquiries and contact submissions (anti-spam / anti-flood)
const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: Number(process.env.INQUIRY_RATE_LIMIT_MAX) || 15, // Max 15 submissions per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many submissions from this IP address. Please wait before submitting again.',
  },
});

// Rate limiter for image uploads (resource exhaustion defense)
const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 25, // Max 25 uploads per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Upload quota exceeded for this IP. Please try again after 15 minutes.',
  },
});

// Generous limiter for the public read payloads (site content, catalogue). Read-only.
const contentLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: Number(process.env.CONTENT_RATE_LIMIT_MAX) || 6000, // 6000 per 15 minutes
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP address, please try again after 15 minutes.',
  },
});

module.exports = {
  apiLimiter,
  contentLimiter,
  authLimiter,
  inquiryLimiter,
  uploadLimiter,
};
