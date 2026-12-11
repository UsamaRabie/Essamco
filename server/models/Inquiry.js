const mongoose = require('mongoose');

const InquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Please provide your full name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide your email address'],
      trim: true,
      lowercase: true,
    },
    phone: {
      // Optional: the public quote and contact forms let a visitor leave it blank,
      // and the API accepts that rather than failing the whole submission.
      type: String,
      default: '',
      trim: true,
    },
    company: {
      type: String,
      trim: true,
      default: 'Individual / Not specified',
    },
    productName: {
      type: String,
      default: 'General Product Inquiry',
    },
    productId: {
      type: String,
      default: '',
    },
    sector: {
      // The application sector the visitor picked in the quote form. Stored on its
      // own field so the dashboard can show and filter it instead of it only
      // surviving as text inside the message body.
      type: String,
      default: '',
      trim: true,
    },
    quantityNeeded: {
      type: String,
      default: 'Bulk / Commercial',
    },
    message: {
      type: String,
      required: [true, 'Please provide inquiry details'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['pending', 'contacted', 'quoted', 'completed'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

// Index to prevent unindexed queries on admin dashboard filters
InquirySchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model('Inquiry', InquirySchema);
