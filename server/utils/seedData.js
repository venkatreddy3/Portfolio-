import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Experience } from '../models/Experience.js';

export const seedInitialData = async () => {
  try {
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      console.log('[Seed] Seeding initial projects...');
      await Project.insertMany([
        {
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
          priorityOrder: 10,
          metrics: { stars: 142, forks: 28, performanceScore: 99 },
        },
        {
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
          priorityOrder: 9,
          metrics: { stars: 310, forks: 64, performanceScore: 98 },
        },
        {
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
          priorityOrder: 8,
          metrics: { stars: 89, forks: 15, performanceScore: 100 },
        },
      ]);
    }

    const skillCount = await Skill.countDocuments();
    if (skillCount === 0) {
      console.log('[Seed] Seeding initial skills...');
      await Skill.insertMany([
        { name: 'React 19 / Next.js', category: 'Frontend', iconName: 'SiReact', proficiency: 98, featured: true, priorityOrder: 10 },
        { name: 'JavaScript / TypeScript', category: 'Frontend', iconName: 'SiTypescript', proficiency: 96, featured: true, priorityOrder: 9 },
        { name: 'TailwindCSS', category: 'Frontend', iconName: 'SiTailwindcss', proficiency: 98, featured: true, priorityOrder: 8 },
        { name: 'GSAP & Framer Motion', category: 'Frontend', iconName: 'SiFramer', proficiency: 94, featured: true, priorityOrder: 7 },
        { name: 'Node.js & Express', category: 'Backend', iconName: 'SiNodedotjs', proficiency: 95, featured: true, priorityOrder: 10 },
        { name: 'MongoDB & Mongoose', category: 'Database', iconName: 'SiMongodb', proficiency: 92, featured: true, priorityOrder: 9 },
        { name: 'REST APIs & GraphQL', category: 'Backend', iconName: 'SiExpress', proficiency: 94, featured: true, priorityOrder: 8 },
        { name: 'System Architecture & Performance', category: 'Architecture & Design', iconName: 'SiDocker', proficiency: 93, featured: true, priorityOrder: 10 },
      ]);
    }

    const expCount = await Experience.countDocuments();
    if (expCount === 0) {
      console.log('[Seed] Seeding initial experiences...');
      await Experience.insertMany([
        {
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
          priorityOrder: 10,
        },
        {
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
          priorityOrder: 9,
        },
      ]);
    }
  } catch (error) {
    console.error('[Seed Error]:', error.message);
  }
};
