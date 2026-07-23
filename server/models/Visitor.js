import mongoose from 'mongoose';

const visitorSchema = new mongoose.Schema(
  {
    path: {
      type: String,
      required: true,
    },
    referrer: {
      type: String,
      default: '',
    },
    userAgent: {
      type: String,
      default: '',
    },
    ipAddress: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

export const Visitor = mongoose.model('Visitor', visitorSchema);
