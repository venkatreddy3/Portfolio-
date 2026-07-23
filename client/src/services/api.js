import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 8000,
});

// Fallback Mock Data for Zero Downtime Client Rendering
const MOCK_PROJECTS = [
  {
    _id: '1',
    title: 'Nexus Cloud Architecture Dashboard',
    slug: 'nexus-cloud-dashboard',
    tagLine: 'Real-time multi-cloud observability platform built with React 19, GSAP, and Node microservices',
    description:
      'A high-performance observability suite enabling engineers to visualize multi-cloud node topology, monitor real-time WebSocket metrics, and configure alert policies dynamically.',
    longDescription:
      'Nexus Cloud provides high-density telemetry visualization with custom WebGL graphs, interactive topology layout powered by GSAP, and sub-10ms metrics ingestion pipelines. Engineered with dynamic code splitting, custom memory caching layer, and optimized state management.',
    category: 'Full Stack',
    featured: true,
    techStack: ['React 19', 'Node.js', 'Express', 'MongoDB', 'GSAP', 'TailwindCSS', 'WebSocket'],
    imageBanner: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1200&auto=format&fit=crop',
    ],
    liveUrl: 'https://example.com/nexus',
    githubUrl: 'https://github.com/example/nexus-cloud',
    metrics: { stars: 142, forks: 28, performanceScore: 99 },
  },
  {
    _id: '2',
    title: 'Aura AI - Generative Workspace Engine',
    slug: 'aura-ai-workspace',
    tagLine: 'AI-assisted collaborative workspace with real-time markdown streaming and dynamic canvas',
    description:
      'An intelligent productivity suite integrating LLM function calling, canvas-based node execution, and seamless dark mode glassmorphism interfaces.',
    longDescription:
      'Aura AI fuses Framer Motion layout animations with fluid responsive design to provide a frictionless workspace. Features streaming AI response buffers, indexedDB offline caching, and automated cloud sync.',
    category: 'Full Stack',
    featured: true,
    techStack: ['React 19', 'Vite', 'TailwindCSS', 'Framer Motion', 'Zustand', 'MongoDB'],
    imageBanner: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    ],
    liveUrl: 'https://example.com/aura',
    githubUrl: 'https://github.com/example/aura-ai',
    metrics: { stars: 310, forks: 64, performanceScore: 98 },
  },
  {
    _id: '3',
    title: 'Hyperion E-Commerce Core',
    slug: 'hyperion-ecommerce-core',
    tagLine: 'Sub-second headless e-commerce store with dynamic inventory & micro-interactions',
    description:
      'Headless e-commerce platform built for maximum conversion rates with custom checkout flows, Lenis smooth scroll product showcases, and instant search.',
    longDescription:
      'Designed with strict Core Web Vitals optimization in mind. Features automated WebP dynamic image rendering, skeleton loading states, and state-driven shopping cart persistence.',
    category: 'Frontend',
    featured: true,
    techStack: ['React 19', 'Lenis', 'TailwindCSS', 'Zustand', 'Swiper', 'Express'],
    imageBanner: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    ],
    liveUrl: 'https://example.com/hyperion',
    githubUrl: 'https://github.com/example/hyperion-ecommerce',
    metrics: { stars: 89, forks: 15, performanceScore: 100 },
  },
];

const MOCK_SKILLS = [
  { _id: 's1', name: 'React 19 / Next.js', category: 'Frontend', iconName: 'SiReact', proficiency: 98 },
  { _id: 's2', name: 'JavaScript / TypeScript', category: 'Frontend', iconName: 'SiTypescript', proficiency: 96 },
  { _id: 's3', name: 'TailwindCSS', category: 'Frontend', iconName: 'SiTailwindcss', proficiency: 98 },
  { _id: 's4', name: 'GSAP & Framer Motion', category: 'Frontend', iconName: 'SiFramer', proficiency: 94 },
  { _id: 's5', name: 'Node.js & Express', category: 'Backend', iconName: 'SiNodedotjs', proficiency: 95 },
  { _id: 's6', name: 'MongoDB & Mongoose', category: 'Database', iconName: 'SiMongodb', proficiency: 92 },
  { _id: 's7', name: 'REST APIs & WebSockets', category: 'Backend', iconName: 'SiExpress', proficiency: 94 },
  { _id: 's8', name: 'System Architecture & Docker', category: 'Architecture & Design', iconName: 'SiDocker', proficiency: 93 },
];

const MOCK_EXPERIENCES = [
  {
    _id: 'e1',
    company: 'Apex Tech Solutions',
    role: 'Senior Staff Software Engineer',
    location: 'San Francisco, CA (Remote)',
    startDate: '2023',
    endDate: 'Present',
    isCurrentRole: true,
    description: [
      'Architected micro-frontend architecture powering 2M+ active monthly developer users.',
      'Led web vitals optimization campaign, improving LCP by 45% and reducing bundle payload by 320KB.',
      'Mentored junior engineers and instituted rigid CI/CD automated linting & performance budgets.',
    ],
    techUsed: ['React 19', 'TypeScript', 'Node.js', 'MongoDB', 'TailwindCSS', 'GSAP'],
  },
  {
    _id: 'e2',
    company: 'Vanguard Systems',
    role: 'Full Stack Engineer & UI Architect',
    location: 'New York, NY',
    startDate: '2021',
    endDate: '2023',
    isCurrentRole: false,
    description: [
      'Engineered real-time financial trading dashboards using WebSockets, dynamic canvas, and Express.',
      'Created unified internal design system used across 8 enterprise web properties.',
    ],
    techUsed: ['React', 'Express', 'MongoDB', 'Framer Motion', 'TailwindCSS'],
  },
];

export const fetchProjects = async () => {
  try {
    const res = await apiClient.get('/projects');
    return res.data.data;
  } catch (error) {
    console.warn('[API Warning] Using fallback project data:', error.message);
    return MOCK_PROJECTS;
  }
};

export const fetchSkills = async () => {
  try {
    const res = await apiClient.get('/skills');
    return res.data.data;
  } catch (error) {
    console.warn('[API Warning] Using fallback skill data:', error.message);
    return MOCK_SKILLS;
  }
};

export const fetchExperiences = async () => {
  try {
    const res = await apiClient.get('/experiences');
    return res.data.data;
  } catch (error) {
    console.warn('[API Warning] Using fallback experience data:', error.message);
    return MOCK_EXPERIENCES;
  }
};

export const submitContact = async (data) => {
  try {
    const res = await apiClient.post('/contact', data);
    return res.data;
  } catch (error) {
    console.warn('[API Warning] Contact endpoint unreachable, returning client success state.');
    return { success: true, message: 'Message sent successfully! (Demo mode active)' };
  }
};
