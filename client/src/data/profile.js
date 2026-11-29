// Single source of truth for portfolio content.
// Edit this file to update what the site shows (taken from Venkatreddy_cv.pdf).
import resumePdf from '../assets/Venkatreddy_cv.pdf';

export const PROFILE = {
  name: 'Dubba Sai Venkat Reddy',
  shortName: 'Venkat Reddy',
  headline: 'CSE (AI & ML) Student',
  tagline: 'Seeking AI/ML & Data Analyst Opportunities',
  summary:
    'Computer Science Engineering (AI & ML) student who turns raw, messy data into structured pipelines and clear insights. Hands-on experience building data-driven products, from capture and categorization to visualization and LLM-assisted analysis, with a growing interest in agentic AI systems that reason, plan and act on data.',
  about:
    'I enjoy building practical, user-focused digital solutions. My recent work spans an AI-assisted expense tracker powered by Firebase Cloud Functions and Ollama, and a student companion platform for colleges across Hyderabad. I collaborate well in teams, communicate ideas clearly, and pick up new tools quickly.',
  email: 'Dubbasaivenkatreddy@gmail.com',
  location: 'Hyderabad, Telangana, India',
  github: 'https://github.com/venkatreddy3',
  githubHandle: 'venkatreddy3',
  linkedin: 'https://www.linkedin.com/in/venkat-reddy-aaa16132a',
  resumeUrl: resumePdf,
};

export const QUICK_FACTS = [
  { value: 'B.Tech', label: 'CSE (AI & ML), 2024 – 2028' },
  { value: '5', label: 'Featured GitHub Projects' },
  { value: '5', label: 'Certifications' },
  { value: '1', label: 'IoT Internship (Emertxe)' },
];

export const PROJECTS = [
  {
    _id: 'p1',
    title: 'FinTrack — Local AI Finance Agent',
    slug: 'fintrack-finance-agent',
    tagLine: 'Offline-first personal financial assistant powered by local multi-agent LLMs via Ollama, Flutter & FastAPI.',
    description:
      'A private personal finance ecosystem that analyzes spending velocity, enforces 50/30/20 budgets, scans receipts, and runs automated audits locally.',
    longDescription:
      'Built an offline-first multi-agent financial assistant powered by local LLMs via Ollama, combining a Flutter client, FastAPI backend, and SQLModel/SQLite database for automated categorization, receipt scanning, budget tracking, and forensic spending audits.',
    category: 'AI/ML',
    featured: true,
    techStack: ['Python', 'Ollama', 'FastAPI', 'Flutter', 'SQLModel'],
    liveUrl: '',
    githubUrl: 'https://github.com/venkatreddy3/FiananceAgent',
  },
  {
    _id: 'p2',
    title: 'SwarmRescue',
    slug: 'swarmrescue',
    tagLine: 'Decentralized ant-pheromone multi-robot exploration for disaster zone search & rescue with PSO tuning.',
    description:
      'Multi-robot disaster search simulation where autonomous agents navigate collapsed zones using pheromone trails, short-range radio links, and acoustic pings.',
    longDescription:
      'Engineered a decentralized swarm robotics simulation using digital pheromone trails, short-range radio sharing, acoustic survivor pings, Particle Swarm Optimisation (PSO) weight tuning, and a rule-based Mission Advisor with an interactive web demo.',
    category: 'AI/ML',
    featured: true,
    techStack: ['Python', 'PSO', 'Swarm AI', 'Streamlit', 'CI/Tests'],
    liveUrl: 'https://swarmrescue-web.vercel.app',
    githubUrl: 'https://github.com/venkatreddy3/swarmrescue',
  },
  {
    _id: 'p3',
    title: 'EmotionDetect',
    slug: 'emotion-detect',
    tagLine: 'Real-time facial emotion recognition using Deep CNNs, FastAPI inference, and a React + TypeScript UI.',
    description:
      'End-to-end deep learning system for real-time facial expression analysis and emotion classification with training pipelines and CI.',
    longDescription:
      'Built a modular deep convolutional neural network pipeline for real-time facial emotion recognition, complete with training scripts, FastAPI inference backend, React + Vite + TypeScript frontend, and automated CI tests.',
    category: 'AI/ML',
    featured: true,
    techStack: ['Python', 'Deep CNN', 'FastAPI', 'React', 'TypeScript'],
    liveUrl: '',
    githubUrl: 'https://github.com/venkatreddy3/EmotionDetect',
  },
  {
    _id: 'p4',
    title: 'OurSpace',
    slug: 'ourspace',
    tagLine: 'A private shared space for two with invite-code pairing, pinboard, memory timeline, playlist & live notes.',
    description:
      'Real-time shared dashboard built with TypeScript, React, and Firebase/Firestore featuring live sync, photo gallery, and mini-games.',
    longDescription:
      'Developed a full-stack shared space web application where partners pair via an invite code to access a unified pinboard, memory timeline, photo gallery, shared playlist, mini-games, and live notes backed by Firebase/Firestore and a custom Node server.',
    category: 'Full Stack',
    featured: true,
    techStack: ['TypeScript', 'React', 'Firebase', 'Firestore', 'Vite'],
    liveUrl: 'https://our-space-kiri10.vercel.app',
    githubUrl: 'https://github.com/venkatreddy3/OurSpace',
  },
  {
    _id: 'p5',
    title: 'NDECMS — Digital Evidence System',
    slug: 'ndecms',
    tagLine: 'Tamper-proof digital evidence & case management combining AES-256-GCM encryption and blockchain notarization.',
    description:
      'Secure evidence custody platform with cryptographic verification and automatic legal classification under Bharatiya Nyaya Sanhita (BNS).',
    longDescription:
      'Built the National Digital Evidence Case Management System (NDECMS) using Next.js, TypeScript, Hardhat smart contracts, AES-256-GCM encryption, and automated BNS legal classification to maintain a verifiable, tamper-proof chain of custody.',
    category: 'Full Stack',
    featured: true,
    techStack: ['Next.js', 'TypeScript', 'Hardhat', 'AES-256-GCM', 'Blockchain'],
    liveUrl: '',
    githubUrl: 'https://github.com/venkatreddy3/National-Digital-Evidence-Case-Management-System-NDECMS-',
  },
];

export const SKILLS = [
  {
    category: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'Dart', 'SQL', 'C', 'Java', 'Go'],
  },
  {
    category: 'AI, ML & Data',
    items: ['Ollama (Local LLMs)', 'Multi-Agent AI', 'Deep CNNs', 'OpenCV', 'NumPy', 'Pandas', 'PSO', 'Chart.js'],
  },
  {
    category: 'Web & Mobile',
    items: ['React', 'Next.js', 'Flutter', 'FastAPI', 'Node.js / Express', 'Vite', 'Tailwind CSS', 'Socket.IO'],
  },
  {
    category: 'Databases & Cloud',
    items: ['Firebase / Firestore', 'Supabase', 'MongoDB', 'SQLite / SQLModel', 'REST APIs', 'Vercel / Render'],
  },
  {
    category: 'Platforms, Security & IoT',
    items: ['Salesforce Agentforce', 'Hardhat / Blockchain', 'AES-256-GCM', 'GitHub Actions (CI)', 'Git & GitHub', 'Microcontrollers (IoT)'],
  },
  {
    category: 'Core & Soft Skills',
    items: ['Data Structures & OOP', 'UI/UX & Prototyping', 'SDLC', 'Problem Solving', 'Teamwork', 'Communication'],
  },
];

export const EXPERIENCES = [
  {
    _id: 'e1',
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
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Technology – Computer Science Engineering (AI & ML)',
    school: 'Vardhaman College of Engineering',
    duration: '2024 – 2028',
    details: 'Currently pursuing.',
  },
  {
    degree: 'Intermediate (MPC)',
    school: 'Narayana Junior College, Hyderabad',
    duration: '2022 – 2024',
    details: 'Mathematics, Physics and Chemistry.',
  },
  {
    degree: 'Secondary School (Class II – X)',
    school: 'Sri Chaitanya School, Telangana',
    duration: '2013 – 2022',
    details: '',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Agentforce Specialist',
    issuer: 'Salesforce',
    date: 'Oct 2026',
    credentialId: '8199879',
    verifyUrl: 'https://sforce.co/verifycerts',
  },
  { title: 'Software Engineer Intern', issuer: 'HackerRank', date: '' },
  { title: 'Blockchain 101', issuer: 'OnWingspan', date: 'Jan 2026' },
  { title: 'HTML & CSS', issuer: 'Vardhaman College of Engineering', date: '' },
  { title: 'Advanced Data Structures', issuer: 'Vardhaman College of Engineering', date: '' },
];

export const INTERESTS = [
  { title: 'Artificial Intelligence & Machine Learning', details: 'Agentic AI systems that reason, plan and act on data autonomously.' },
  { title: 'Data Analytics', details: 'Turning raw, messy data into structured pipelines and clear insights.' },
  { title: 'Software Development & Full Stack', details: 'Building practical, user-focused apps end to end.' },
  { title: 'Data Structures & Problem Solving', details: 'Strengthening fundamentals through practice and coursework.' },
  { title: 'Blockchain & Emerging Technologies', details: 'Exploring new platforms and how they can be applied.' },
];

export const SPECIALITIES = [
  {
    id: 'salesforce',
    title: 'Salesforce',
    subtitle: 'Agentforce & CRM Automation',
    description:
      'Salesforce Certified Agentforce Specialist building AI-assisted workflows, prompt-driven agents, and structured CRM data solutions.',
    tags: ['Agentforce', 'Prompt Builder', 'CRM Flows', 'Certified'],
  },
  {
    id: 'app-dev',
    title: 'App Development',
    subtitle: 'Cross-Platform & Real-Time',
    description:
      'Building responsive mobile experiences backed by Flutter, Firebase Cloud Functions, and automated notification pipelines.',
    tags: ['Flutter', 'Firebase', 'Cloud Functions', 'Android / iOS'],
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    subtitle: 'Modern Frontend & Full Stack',
    description:
      'Crafting fast, interactive web applications with React, JavaScript, HTML/CSS, and clean API integrations.',
    tags: ['React', 'JavaScript', 'HTML & CSS', 'REST APIs'],
  },
  {
    id: 'ui-ux',
    title: 'UI / UX Design',
    subtitle: 'Interfaces & Product Flows',
    description:
      'Designing intuitive layouts, wireframes, and interactive user journeys that make complex data simple to explore.',
    tags: ['Wireframing', 'Design Systems', 'Prototyping', 'Usability'],
  },
  {
    id: 'db-mgmt',
    title: 'Database Management',
    subtitle: 'SQL, NoSQL & Pipelines',
    description:
      'Structuring relational schemas, writing analytical SQL queries, and managing cloud & document stores cleanly.',
    tags: ['SQL', 'MongoDB', 'Firebase', 'Data Modeling'],
  },
];

export const FOCUS_AREAS = [
  {
    title: 'AI, ML & Multi-Agent Systems',
    description: 'Building local LLM agents, computer-vision CNN pipelines, and swarm optimization models.',
    features: ['Ollama & Multi-Agent AI', 'Deep CNNs & OpenCV', 'PSO & Data Analytics'],
  },
  {
    title: 'Full-Stack Web & Mobile',
    description: 'Shipping end-to-end applications across Flutter, React, Next.js, and FastAPI.',
    features: ['React, Next.js & TypeScript', 'Flutter & FastAPI', 'Real-time Firebase & Socket.IO'],
  },
  {
    title: 'Salesforce, Cloud & Security',
    description: 'Designing structured databases, Agentforce workflows, and tamper-proof cryptographic systems.',
    features: ['Salesforce Agentforce', 'SQL, Supabase & MongoDB', 'AES-256-GCM & Hardhat'],
  },
];
