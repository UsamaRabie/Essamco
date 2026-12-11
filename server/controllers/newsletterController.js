const Subscriber = require('../models/Subscriber');
const validator = require('validator');

// @desc    Join the newsletter (public, rate limited)
// @route   POST /api/newsletter
exports.subscribe = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email || typeof email !== 'string' || !validator.isEmail(email.trim())) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
    }
    const clean = email.trim().toLowerCase();
    await Subscriber.updateOne(
      { email: clean },
      { $setOnInsert: { email: clean, source: 'footer' } },
      { upsert: true }
    );
    res.status(200).json({ success: true, message: 'Subscribed.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error saving subscription.' });
  }
};

// @desc    List subscribers (protected)
// @route   GET /api/newsletter
exports.listSubscribers = async (req, res) => {
  try {
    const subscribers = await Subscriber.find().sort({ createdAt: -1 }).limit(1000);
    res.status(200).json({ success: true, count: subscribers.length, data: subscribers });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error reading subscribers.' });
  }
};
