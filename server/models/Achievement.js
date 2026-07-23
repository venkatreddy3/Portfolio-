import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Achievement title is required'],
      trim: true,
    },
    details: {
      type: String,
      required: [true, 'Details are required'],
    },
    badge: {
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

export const Achievement = mongoose.model('Achievement', achievementSchema);
