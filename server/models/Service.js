import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Service title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    iconName: {
      type: String,
      default: 'FiLayers',
    },
    features: [
      {
        type: String,
      },
    ],
    priorityOrder: {
      type: Number,
      default: 0,
      index: true,
    },
  },
  { timestamps: true }
);

export const Service = mongoose.model('Service', serviceSchema);
