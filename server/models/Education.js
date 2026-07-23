import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema(
  {
    degree: {
      type: String,
      required: [true, 'Degree title is required'],
      trim: true,
    },
    school: {
      type: String,
      required: [true, 'School name is required'],
      trim: true,
    },
    duration: {
      type: String,
      required: true,
    },
    details: {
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

export const Education = mongoose.model('Education', educationSchema);
