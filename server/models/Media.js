import mongoose from 'mongoose';

const mediaSchema = new mongoose.Schema(
  {
    filename: {
      type: String,
      required: true,
    },
    contentType: {
      type: String,
      required: true,
      default: 'image/webp',
    },
    data: {
      type: Buffer,
      required: true,
    },
  },
  { timestamps: true }
);

export const Media = mongoose.model('Media', mediaSchema);
