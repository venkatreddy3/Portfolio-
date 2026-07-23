import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Project slug is required'],
      unique: true,
      lowercase: true,
      index: true,
    },
    tagLine: {
      type: String,
      required: [true, 'Tagline is required'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    longDescription: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      required: true,
      enum: ['Full Stack', 'Frontend', 'Backend', 'AI/ML', 'Mobile', 'DevOps'],
      default: 'Full Stack',
      index: true,
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    techStack: [
      {
        type: String,
        required: true,
      },
    ],
    imageBanner: {
      type: String,
      required: [true, 'Banner image URL is required'],
    },
    gallery: [
      {
        type: String,
      },
    ],
    liveUrl: {
      type: String,
      default: '',
    },
    githubUrl: {
      type: String,
      default: '',
    },
    priorityOrder: {
      type: Number,
      default: 0,
      index: true,
    },
    metrics: {
      stars: { type: Number, default: 0 },
      forks: { type: Number, default: 0 },
      performanceScore: { type: Number, default: 98 },
    },
  },
  { timestamps: true }
);

projectSchema.index({ category: 1, priorityOrder: -1 });

export const Project = mongoose.model('Project', projectSchema);
