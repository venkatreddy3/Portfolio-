import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiFolder, FiExternalLink, FiGithub, FiMaximize2, FiStar } from 'react-icons/fi';
import { fetchProjects } from '../../../services/api';
import { useUIStore } from '../../../store/useUIStore';
import { FadeIn } from '../../animations/FadeIn';

const CATEGORIES = ['All', 'Full Stack', 'Frontend', 'Backend'];

export const ProjectsSection = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const { activeCategory, setActiveCategory, openProjectModal } = useUIStore();

  useEffect(() => {
    fetchProjects().then((data) => {
      setProjects(data);
      setLoading(false);
    });
  }, []);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold uppercase tracking-wider text-purple-400">
              <FiFolder className="w-4 h-4" />
              <span>Production Work & Engineering Case Studies</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-primary tracking-tight">
              Featured <span className="gradient-text">Architecture Projects</span>.
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-secondary text-base sm:text-lg">
              Explore high-impact applications engineered with React 19, GSAP, Lenis, and Node.js microservices. Click any project card to inspect deep architectural details.
            </p>
          </FadeIn>
        </div>

        {/* Category Filter Tabs */}
        <FadeIn delay={0.3}>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 scale-105'
                    : 'glass-panel text-secondary hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project._id || project.slug}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col group cursor-pointer border border-white/10"
                onClick={() => openProjectModal(project)}
              >
                {/* Image Banner Container */}
                <div className="relative h-56 w-full overflow-hidden bg-black/40">
                  <img
                    src={project.imageBanner}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider border border-white/10">
                      {project.category}
                    </span>
                    <div className="p-2 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/10 group-hover:bg-indigo-600 transition-colors">
                      <FiMaximize2 className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-heading font-extrabold text-xl text-primary group-hover:text-indigo-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-secondary line-clamp-2 leading-relaxed">
                      {project.tagLine || project.description}
                    </p>
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-white/5 text-[11px] font-semibold text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="px-2.5 py-1 rounded-lg bg-white/5 text-[11px] font-semibold text-indigo-400">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
