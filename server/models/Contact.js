const mongoose = require('mongoose');

const ContactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide your name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide your email'],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      default: '',
      trim: true,
    },
    subject: {
      type: String,
      default: 'Contact page message',
      trim: true,
    },
    company: {
      // The contact page asks for the visitor's company; it used to be dropped
      // on the floor because the schema had no field for it.
      type: String,
      default: '',
      trim: true,
    },
    source: {
      // Which form produced the message (contact page, landing page, ...).
      type: String,
      default: 'contact-page',
      trim: true,
    },
    message: {
      type: String,
      required: [true, 'Please provide your message'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['unread', 'read', 'replied'],
      default: 'unread',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Contact', ContactSchema);
