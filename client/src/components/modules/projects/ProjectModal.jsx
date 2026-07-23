import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiExternalLink, FiGithub, FiZap, FiStar, FiGitBranch } from 'react-icons/fi';
import { useUIStore } from '../../../store/useUIStore';

export const ProjectModal = () => {
  const { activeProjectModal, closeProjectModal } = useUIStore();

  if (!activeProjectModal) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeProjectModal}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl glass-panel rounded-3xl overflow-hidden border border-white/20 shadow-2xl z-10 max-h-[90vh] flex flex-col"
        >
          {/* Header Banner */}
          <div className="relative h-64 sm:h-80 w-full overflow-hidden shrink-0">
            <img
              src={activeProjectModal.imageBanner}
              alt={activeProjectModal.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end p-6 sm:p-8">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full bg-indigo-500/80 text-white text-xs font-bold uppercase tracking-wider">
                  {activeProjectModal.category}
                </span>
                <h3 className="font-heading font-extrabold text-2xl sm:text-4xl text-white tracking-tight">
                  {activeProjectModal.title}
                </h3>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={closeProjectModal}
              aria-label="Close project modal"
              className="absolute top-4 right-4 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/20 transition-all hover:scale-110"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
            <p className="text-base sm:text-lg text-secondary leading-relaxed font-normal">
              {activeProjectModal.longDescription || activeProjectModal.description}
            </p>

            {/* Performance & Metrics Row */}
            {activeProjectModal.metrics && (
              <div className="flex flex-wrap items-center gap-4 py-3 border-y border-white/10 text-xs sm:text-sm font-semibold">
                <div className="flex items-center gap-1.5 text-amber-400">
                  <FiStar className="w-4 h-4" />
                  <span>{activeProjectModal.metrics.stars} GitHub Stars</span>
                </div>
                <div className="flex items-center gap-1.5 text-indigo-400">
                  <FiGitBranch className="w-4 h-4" />
                  <span>{activeProjectModal.metrics.forks} Forks</span>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-400">
                  <FiZap className="w-4 h-4" />
                  <span>Lighthouse: {activeProjectModal.metrics.performanceScore}/100</span>
                </div>
              </div>
            )}

            {/* Tech Stack Chips */}
            <div className="space-y-2">
              <h4 className="font-heading font-bold text-sm text-primary uppercase tracking-wider">
                Technologies & Architecture
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeProjectModal.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Links */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              {activeProjectModal.liveUrl && (
                <a
                  href={activeProjectModal.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg flex items-center gap-2 transition-all hover:scale-105"
                >
                  <span>Launch Live Demo</span>
                  <FiExternalLink className="w-4 h-4" />
                </a>
              )}

              {activeProjectModal.githubUrl && (
                <a
                  href={activeProjectModal.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 rounded-xl glass-panel text-primary text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all hover:scale-105"
                >
                  <FiGithub className="w-4 h-4" />
                  <span>View Repository</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
