import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, 'Company name is required'],
    },
    role: {
      type: String,
      required: [true, 'Role title is required'],
    },
    location: {
      type: String,
      default: 'Remote',
    },
    startDate: {
      type: String,
      required: true,
    },
    endDate: {
      type: String,
      default: 'Present',
    },
    isCurrentRole: {
      type: Boolean,
      default: false,
    },
    description: [
      {
        type: String,
        required: true,
      },
    ],
    techUsed: [
      {
        type: String,
      },
    ],
    priorityOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

experienceSchema.index({ priorityOrder: -1 });

export const Experience = mongoose.model('Experience', experienceSchema);
