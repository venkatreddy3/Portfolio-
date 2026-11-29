import React, { useEffect } from 'react';
import { FiX, FiExternalLink, FiGithub, FiTerminal } from 'react-icons/fi';
import { useUIStore } from '../../../store/useUIStore';
import { ProjectArtwork } from './ProjectsSection';

export const ProjectModal = () => {
  const { activeProjectModal, closeProjectModal } = useUIStore();

  useEffect(() => {
    if (!activeProjectModal) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeProjectModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProjectModal, closeProjectModal]);

  if (!activeProjectModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div
        onClick={closeProjectModal}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
      />

      <div className="relative w-full max-w-2xl surface-card rounded-2xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col">
        <div className="relative aspect-[16/9] w-full overflow-hidden shrink-0 border-b border-hairline">
          <ProjectArtwork slug={activeProjectModal.slug} />

          <button
            onClick={closeProjectModal}
            aria-label="Close project modal"
            className="absolute top-4 right-4 p-2.5 rounded-xl bg-black/70 hover:bg-black text-white border border-white/15 transition-colors"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
          <div className="space-y-1.5">
            <span className="inline-block px-2.5 py-0.5 chamfer-card bg-lime-badge text-[11px] font-mono-code font-semibold">
              {activeProjectModal.category}
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink">
              {activeProjectModal.title}
            </h3>
          </div>

          <p className="text-sm sm:text-base text-muted leading-relaxed">
            {activeProjectModal.longDescription || activeProjectModal.description}
          </p>

          <div className="space-y-2.5">
            <h4 className="text-xs font-mono-code uppercase tracking-wider text-subtle">
              Architecture &amp; Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {activeProjectModal.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg surface-muted text-xs font-mono-code text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-hairline">
            {activeProjectModal.githubUrl && (
              <a
                href={activeProjectModal.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono-code font-semibold surface-interactive text-ink"
              >
                <FiGithub className="w-4 h-4 text-signal" />
                <span>GitHub Repo</span>
              </a>
            )}

            {activeProjectModal.liveUrl ? (
              <a
                href={activeProjectModal.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono-code font-semibold bg-signal"
              >
                <FiExternalLink className="w-3.5 h-3.5" />
                <span>Visit Website</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl surface-muted text-xs font-mono-code text-subtle">
                <FiTerminal className="w-3.5 h-3.5" />
                <span>Local Run (See Repo README)</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
