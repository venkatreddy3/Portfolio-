import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Experience } from '../models/Experience.js';
import { Education } from '../models/Education.js';
import { Certification } from '../models/Certification.js';
import { Achievement } from '../models/Achievement.js';
import { Blog } from '../models/Blog.js';
import { Testimonial } from '../models/Testimonial.js';
import { Service } from '../models/Service.js';

// Content mirrors client/src/data/profile.js (taken from Venkatreddy_cv.pdf).
// Seeding only runs for empty collections. To replace old data, run: npm run reseed

const PROJECTS = [
  {
    title: 'AI-Assisted Expense Tracker',
    slug: 'ai-expense-tracker',
    tagLine: 'Auto-captures transactions from SMS/UPI notifications and turns them into savings insights',
    description:
      'An expense tracker that automatically captures transactions from SMS and UPI notifications, with one-tap categorization and real-time budget tracking.',
    longDescription:
      'Built an AI-assisted expense tracker that auto-captures transactions from SMS/UPI notifications, with one-tap categorization, real-time budget tracking, and LLM-generated savings insights via Firebase Cloud Functions and Ollama.',
    category: 'AI/ML',
    featured: true,
    techStack: ['Firebase', 'Cloud Functions', 'Ollama', 'LLM Integration', 'Data Categorization'],
    imageBanner: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop',
    gallery: [],
    liveUrl: '',
    githubUrl: 'https://github.com/venkatreddy3',
    priorityOrder: 10,
  },
  {
    title: 'Student Companion App',
    slug: 'student-companion-app',
    tagLine: 'Connecting college students across Hyderabad through community, AI support and meetups',
    description:
      'A platform to connect college students across Hyderabad with community interaction, AI chatbot support and offline meetups.',
    longDescription:
      'Built a platform to connect college students across Hyderabad with features like community interaction, AI chatbot support, and offline meetups to improve student engagement and well-being.',
    category: 'Full Stack',
    featured: true,
    techStack: ['AI Chatbot', 'Community Features', 'UI/UX'],
    imageBanner: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop',
    gallery: [],
    liveUrl: '',
    githubUrl: 'https://github.com/venkatreddy3',
    priorityOrder: 9,
  },
];

const SKILL_GROUPS = [
  { category: 'Programming', items: ['Python', 'Go', 'Java', 'C', 'JavaScript'] },
  { category: 'Data & ML', items: ['SQL', 'Pandas', 'NumPy', 'Machine Learning Fundamentals', 'LLM Integration (Ollama)'] },
  { category: 'Frameworks & Tools', items: ['Flutter', 'Firebase', 'Git', 'GitHub', 'VS Code', 'Chart.js'] },
  { category: 'Web Technologies', items: ['HTML', 'CSS', 'JavaScript'] },
  { category: 'Core Concepts', items: ['OOP', 'Data Structures (Basics)', 'UI/UX Basics', 'Technical Documentation'] },
  { category: 'Soft Skills', items: ['Problem Solving', 'Communication', 'Teamwork', 'Time Management', 'Quick Learner'] },
];

const SKILLS = SKILL_GROUPS.flatMap((group) =>
  group.items.map((name, idx) => ({
    name,
    category: group.category,
    featured: true,
    priorityOrder: group.items.length - idx,
  }))
);

const EXPERIENCES = [
  {
    company: 'Emertxe',
    role: 'Internet of Things (IoT) Intern',
    location: '',
    startDate: 'Mar 2026',
    endDate: 'Apr 2026',
    isCurrentRole: false,
    description: [
      'Hands-on with C and microcontroller programming.',
      'Built an IoT project following the software development life cycle (SDLC).',
    ],
    techUsed: ['C', 'Microcontrollers', 'IoT', 'SDLC'],
    priorityOrder: 10,
  },
];

const EDUCATION = [
  {
    degree: 'Bachelor of Technology – Computer Science Engineering (AI & ML)',
    school: 'Vardhaman College of Engineering',
    duration: '2024 – 2028',
    details: 'Currently pursuing.',
    priorityOrder: 10,
  },
  {
    degree: 'Intermediate (MPC)',
    school: 'Narayana Junior College, Hyderabad',
    duration: '2022 – 2024',
    details: 'Mathematics, Physics and Chemistry.',
    priorityOrder: 9,
  },
  {
    degree: 'Secondary School (Class II – X)',
    school: 'Sri Chaitanya School, Telangana',
    duration: '2013 – 2022',
    details: '',
    priorityOrder: 8,
  },
];

const CERTIFICATIONS = [
  { title: 'Software Engineer Intern', issuer: 'HackerRank', date: '', priorityOrder: 10 },
  { title: 'Blockchain 101', issuer: 'OnWingspan', date: 'Jan 2026', priorityOrder: 9 },
  { title: 'HTML & CSS', issuer: 'Vardhaman College of Engineering', date: '', priorityOrder: 8 },
  { title: 'Advanced Data Structures', issuer: 'Vardhaman College of Engineering', date: '', priorityOrder: 7 },
];

const INTERESTS = [
  { title: 'Artificial Intelligence & Machine Learning', details: 'Agentic AI systems that reason, plan and act on data autonomously.', badge: 'Interest', priorityOrder: 10 },
  { title: 'Data Analytics', details: 'Turning raw, messy data into structured pipelines and clear insights.', badge: 'Interest', priorityOrder: 9 },
  { title: 'Software Development & Full Stack', details: 'Building practical, user-focused apps end to end.', badge: 'Interest', priorityOrder: 8 },
  { title: 'Data Structures & Problem Solving', details: 'Strengthening fundamentals through practice and coursework.', badge: 'Interest', priorityOrder: 7 },
  { title: 'Blockchain & Emerging Technologies', details: 'Exploring new platforms and how they can be applied.', badge: 'Interest', priorityOrder: 6 },
];

const FOCUS_AREAS = [
  {
    title: 'Data Analysis',
    description: 'Cleaning, structuring and visualizing data to surface clear, actionable insights.',
    iconName: 'FiLayers',
    features: ['SQL, Pandas & NumPy', 'Data pipelines', 'Visualization with Chart.js'],
    priorityOrder: 10,
  },
  {
    title: 'AI / ML & LLM Integration',
    description: 'Adding machine learning and local LLMs to real products to automate analysis.',
    iconName: 'FiCpu',
    features: ['ML fundamentals', 'LLM integration with Ollama', 'Agentic AI exploration'],
    priorityOrder: 9,
  },
  {
    title: 'App & Web Development',
    description: 'Building user-focused mobile and web apps backed by cloud services.',
    iconName: 'FiMonitor',
    features: ['Flutter & Firebase', 'HTML, CSS & JavaScript', 'Git & GitHub workflow'],
    priorityOrder: 8,
  },
];

const seedIfEmpty = async (Model, label, docs) => {
  if (!docs.length) return;
  const count = await Model.countDocuments();
  if (count === 0) {
    console.log(`[Seed] Seeding ${label}...`);
    await Model.insertMany(docs);
  }
};

export const seedInitialData = async () => {
  try {
    await seedIfEmpty(Project, 'projects', PROJECTS);
    await seedIfEmpty(Skill, 'skills', SKILLS);
    await seedIfEmpty(Experience, 'experiences', EXPERIENCES);
    await seedIfEmpty(Education, 'education', EDUCATION);
    await seedIfEmpty(Certification, 'certifications', CERTIFICATIONS);
    await seedIfEmpty(Achievement, 'interests', INTERESTS);
    await seedIfEmpty(Service, 'focus areas', FOCUS_AREAS);
  } catch (error) {
    console.error('[Seed Error]:', error.message);
  }
};

// Removes all existing portfolio content (including old placeholder data) and seeds fresh.
export const reseedAllData = async () => {
  const models = [Project, Skill, Experience, Education, Certification, Achievement, Blog, Testimonial, Service];
  for (const Model of models) {
    await Model.deleteMany({});
  }
  console.log('[Seed] Cleared existing portfolio content.');
  await seedInitialData();
};
