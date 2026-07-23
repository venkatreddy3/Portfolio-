import mongoose from 'mongoose';

const certificationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Certification title is required'],
      trim: true,
    },
    issuer: {
      type: String,
      required: [true, 'Issuer name is required'],
      trim: true,
    },
    date: {
      type: String,
      required: true,
    },
    verifyUrl: {
      type: String,
      default: '',
    },
    credentialId: {
      type: String,
      default: '',
    },
    priorityOrder: {
      type: Number,
      default: 0,
      index: true,
    },
  },
  { timestamps: true }
);

export const Certification = mongoose.model('Certification', certificationSchema);
