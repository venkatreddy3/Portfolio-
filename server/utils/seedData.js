import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Experience } from '../models/Experience.js';
import { Education } from '../models/Education.js';
import { Certification } from '../models/Certification.js';
import { Achievement } from '../models/Achievement.js';
import { Blog } from '../models/Blog.js';
import { Testimonial } from '../models/Testimonial.js';
import { Service } from '../models/Service.js';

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
          ],
          techUsed: ['React 19', 'TypeScript', 'Node.js', 'MongoDB', 'TailwindCSS', 'GSAP'],
          priorityOrder: 10,
        },
      ]);
    }

    const eduCount = await Education.countDocuments();
    if (eduCount === 0) {
      console.log('[Seed] Seeding initial education...');
      await Education.insertMany([
        {
          degree: 'Master of Science in Computer Science & Distributed Platforms',
          school: 'Stanford University',
          duration: '2016 - 2018',
          details: 'Specialization in large-scale system designs, parallel computing models, and reactive frontend framework implementations.',
          priorityOrder: 10,
        },
        {
          degree: 'Bachelor of Technology in Software Engineering',
          school: 'Indian Institute of Technology (IIT)',
          duration: '2012 - 2016',
          details: 'Graduated with high honours. Focus on algorithms complexity, database indexing structures, and compiler design theories.',
          priorityOrder: 9,
        },
      ]);
    }

    const certCount = await Certification.countDocuments();
    if (certCount === 0) {
      console.log('[Seed] Seeding initial certifications...');
      await Certification.insertMany([
        {
          title: 'AWS Certified Solutions Architect – Professional',
          issuer: 'Amazon Web Services',
          date: '2025',
          verifyUrl: 'https://aws.amazon.com',
          credentialId: 'AWS-SAP-8902',
          priorityOrder: 10,
        },
        {
          title: 'Google Cloud Certified Professional Cloud Architect',
          issuer: 'Google Cloud Platform',
          date: '2024',
          verifyUrl: 'https://cloud.google.com',
          credentialId: 'GCP-PCA-4512',
          priorityOrder: 9,
        },
      ]);
    }

    const achCount = await Achievement.countDocuments();
    if (achCount === 0) {
      console.log('[Seed] Seeding initial achievements...');
      await Achievement.insertMany([
        {
          title: 'Top 1% Global Engineering Rank',
          details: 'Ranked in the top percentiles of HackerRank, Leetcode, and competitive metrics for system design.',
          badge: 'Global Scale',
          priorityOrder: 10,
        },
        {
          title: 'Winner - Next.js Global Hackathon',
          details: 'Led team of 3 to construct dynamic low-latency canvas dashboards using React Server Components.',
          badge: '1st Place',
          priorityOrder: 9,
        },
      ]);
    }

    const blogCount = await Blog.countDocuments();
    if (blogCount === 0) {
      console.log('[Seed] Seeding initial blogs...');
      await Blog.insertMany([
        {
          title: 'Optimizing React 19 Hydration Latency',
          slug: 'optimizing-react-19-hydration',
          excerpt: 'Deep dive into concurrent render scheduling, hydration path skips, and dynamic React Server Actions optimization.',
          content: 'This is the full publication layout body...',
          readTime: '6 min read',
          tags: ['React 19', 'Performance', 'Web Vitals'],
          imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600&auto=format&fit=crop',
        },
      ]);
    }

    const testCount = await Testimonial.countDocuments();
    if (testCount === 0) {
      console.log('[Seed] Seeding initial testimonials...');
      await Testimonial.insertMany([
        {
          quote: 'Venkat is a phenomenal UI Architect. He restructured our core dashboard using React Server Components, delivering a 40% performance gain and outstanding architectural integrity.',
          author: 'Elena Rostova',
          role: 'VP of Engineering at CloudScale Inc.',
          priorityOrder: 10,
        },
      ]);
    }

    const srvCount = await Service.countDocuments();
    if (srvCount === 0) {
      console.log('[Seed] Seeding initial services...');
      await Service.insertMany([
        {
          title: 'Frontend Architecture Consulting',
          description: 'Structure complex web apps using React 19, custom design tokens, micro-frontend orchestration, and decoupled stores.',
          iconName: 'FiLayers',
          features: ['React 19 Concurrent API Specs', 'Dynamic Code Splitting Layouts', 'State Architecture Design'],
          priorityOrder: 10,
        },
      ]);
    }
  } catch (error) {
    console.error('[Seed Error]:', error.message);
  }
};
