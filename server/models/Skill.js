import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Frontend',
        'Backend',
        'Database',
        'DevOps & Tools',
        'Architecture & Design',
        'Programming',
        'Data & ML',
        'Frameworks & Tools',
        'Web Technologies',
        'Core Concepts',
        'Soft Skills',
      ],
      index: true,
    },
    iconName: {
      type: String,
      default: '',
    },
    proficiency: {
      type: Number,
      min: 0,
      max: 100,
      default: 90,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    priorityOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

skillSchema.index({ category: 1, priorityOrder: -1 });

export const Skill = mongoose.model('Skill', skillSchema);
