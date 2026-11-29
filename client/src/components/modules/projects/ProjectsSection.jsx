import React, { useState, useEffect } from 'react';
import { FiArrowUpRight, FiGithub, FiExternalLink, FiTerminal } from 'react-icons/fi';
import { fetchProjects } from '../../../services/api';
import { useUIStore } from '../../../store/useUIStore';
import { FadeIn } from '../../animations/FadeIn';

export const ProjectArtwork = ({ slug }) => {
  switch (slug) {
    case 'fintrack-finance-agent':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full" fill="none" aria-hidden="true">
          <rect width="400" height="220" fill="var(--bg-muted)" />
          <path d="M0 175 Q 90 135, 180 150 T 360 85 L 400 72" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="180" cy="150" r="5" fill="var(--lime)" />
          <circle cx="360" cy="85" r="5" fill="var(--accent)" />
          <rect x="34" y="34" width="128" height="148" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <path d="M52 58h64M52 76h88M52 94h54M52 122h82" stroke="var(--text-tertiary)" strokeWidth="2" strokeLinecap="round" />
          <rect x="52" y="142" width="56" height="18" rx="6" fill="var(--accent)" fillOpacity="0.2" stroke="var(--accent)" strokeWidth="1.2" />
          <circle cx="292" cy="108" r="46" stroke="var(--border-strong)" strokeWidth="10" />
          <circle cx="292" cy="108" r="46" stroke="var(--lime)" strokeWidth="10" strokeDasharray="145 290" strokeLinecap="round" transform="rotate(-90 292 108)" />
          <circle cx="292" cy="108" r="46" stroke="var(--accent)" strokeWidth="10" strokeDasharray="85 290" strokeDashoffset="-155" strokeLinecap="round" transform="rotate(-90 292 108)" />
          <text x="292" y="112" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontFamily="monospace" fontWeight="700">50/30/20</text>
        </svg>
      );

    case 'swarmrescue':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full" fill="none" aria-hidden="true">
          <rect width="400" height="220" fill="var(--bg-muted)" />
          <g stroke="var(--border-hairline)" strokeWidth="1">
            <path d="M40 30v160M100 30v160M160 30v160M220 30v160M280 30v160M340 30v160" />
            <path d="M25 55h350M25 110h350M25 165h350" />
          </g>
          <path d="M68 158 C 110 140, 130 70, 190 88 C 235 102, 245 148, 308 112" stroke="var(--lime)" strokeWidth="2.2" strokeDasharray="6 5" />
          <path d="M90 60 C 150 65, 195 145, 295 108" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="312" cy="108" r="14" stroke="var(--accent)" strokeWidth="1.5" />
          <circle cx="312" cy="108" r="28" stroke="var(--accent)" strokeWidth="1.2" strokeOpacity="0.55" strokeDasharray="4 4" />
          <circle cx="312" cy="108" r="42" stroke="var(--accent)" strokeWidth="1" strokeOpacity="0.3" />
          <circle cx="312" cy="108" r="5" fill="var(--accent)" />
          <rect x="58" y="148" width="20" height="20" rx="5" fill="var(--bg-elevated)" stroke="var(--lime)" strokeWidth="2" />
          <rect x="80" y="50" width="20" height="20" rx="5" fill="var(--bg-elevated)" stroke="var(--text-primary)" strokeWidth="1.8" />
          <rect x="180" y="78" width="20" height="20" rx="5" fill="var(--bg-elevated)" stroke="var(--lime)" strokeWidth="2" />
        </svg>
      );

    case 'emotion-detect':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full" fill="none" aria-hidden="true">
          <rect width="400" height="220" fill="var(--bg-muted)" />
          <rect x="60" y="34" width="136" height="152" rx="14" stroke="var(--accent)" strokeWidth="2" strokeDasharray="8 4" />
          <circle cx="128" cy="106" r="44" stroke="var(--text-primary)" strokeWidth="1.8" />
          <circle cx="111" cy="96" r="4" fill="var(--lime)" />
          <circle cx="145" cy="96" r="4" fill="var(--lime)" />
          <path d="M110 122 Q 128 138, 146 122" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="228" y="54" width="136" height="114" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="244" y="78" fill="var(--text-secondary)" fontSize="10" fontFamily="monospace">CNN_INFERENCE</text>
          <rect x="244" y="92" width="98" height="8" rx="4" fill="var(--lime)" />
          <rect x="244" y="114" width="64" height="8" rx="4" fill="var(--accent)" />
          <rect x="244" y="136" width="38" height="8" rx="4" fill="var(--border-strong)" />
        </svg>
      );

    case 'ourspace':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full" fill="none" aria-hidden="true">
          <rect width="400" height="220" fill="var(--bg-muted)" />
          <rect x="44" y="42" width="142" height="132" rx="14" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" transform="rotate(-4 115 108)" />
          <rect x="192" y="36" width="160" height="116" rx="14" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" transform="rotate(3 272 94)" />
          <circle cx="115" cy="88" r="18" stroke="var(--lime)" strokeWidth="2" />
          <path d="M214 74h96M214 92h72" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round" />
          <rect x="132" y="148" width="150" height="38" rx="19" fill="var(--bg-elevated)" stroke="var(--lime)" strokeWidth="1.8" />
          <circle cx="154" cy="167" r="6" fill="var(--accent)" />
          <circle cx="166" cy="167" r="6" fill="var(--lime)" />
          <text x="184" y="171" fill="var(--text-primary)" fontSize="11" fontFamily="monospace" fontWeight="700">PAIR // LIVE</text>
        </svg>
      );

    case 'ndecms':
    default:
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full" fill="none" aria-hidden="true">
          <rect width="400" height="220" fill="var(--bg-muted)" />
          <rect x="38" y="72" width="84" height="76" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
          <rect x="158" y="72" width="84" height="76" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
          <rect x="278" y="72" width="84" height="76" rx="10" fill="var(--bg-elevated)" stroke="var(--lime)" strokeWidth="1.8" />
          <path d="M122 110h36M242 110h36" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="184" y="96" width="32" height="26" rx="5" stroke="var(--accent)" strokeWidth="1.8" />
          <path d="M191 96v-7a9 9 0 0 1 18 0v7" stroke="var(--accent)" strokeWidth="1.8" />
          <text x="80" y="114" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="monospace">AES-256</text>
          <text x="320" y="114" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="monospace">BNS // HASH</text>
        </svg>
      );
  }
};

export const ProjectsSection = () => {
  const [projects, setProjects] = useState([]);
  const { activeCategory, setActiveCategory, openProjectModal } = useUIStore();

  useEffect(() => {
    fetchProjects().then(setProjects);
  }, []);

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 sm:py-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <FadeIn>
            <div className="space-y-2">
              <span className="text-xs font-mono-code uppercase tracking-widest text-signal">
                02 // Selected Work
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight">
                Featured <span className="font-editorial font-normal text-signal">Projects</span>
              </h2>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 chamfer-card text-xs font-mono-code transition-all ${
                      active
                        ? 'bg-signal font-semibold'
                        : 'surface-card text-muted hover:text-ink'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {filteredProjects.map((project, idx) => {
            const spanClass =
              filteredProjects.length === 5
                ? idx < 2
                  ? 'lg:col-span-3'
                  : 'lg:col-span-2'
                : 'lg:col-span-3';

            return (
              <FadeIn key={project._id || project.slug} delay={0.06 * idx} className={spanClass}>
                <article
                  onClick={() => openProjectModal(project)}
                  className="surface-interactive rounded-2xl overflow-hidden flex flex-col h-full cursor-pointer group relative"
                >
                  <div className="p-3 pb-0">
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-hairline">
                      <ProjectArtwork slug={project.slug} />

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="px-3 py-1 chamfer-card text-[11px] font-mono-code bg-lime-badge font-semibold">
                          {project.category}
                        </span>
                        <span className="px-2.5 py-1 rounded-md surface-card font-display font-extrabold text-xs text-ink">
                          0{idx + 1}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display font-bold text-lg sm:text-xl text-ink group-hover:text-signal transition-colors">
                          {project.title}
                        </h3>
                        <FiArrowUpRight className="w-4 h-4 text-muted group-hover:text-signal shrink-0 mt-1 transition-colors" />
                      </div>
                      <p className="text-sm text-muted leading-relaxed">
                        {project.tagLine || project.description}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md surface-muted text-[11px] font-mono-code text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-hairline">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg surface-muted hover:border-[var(--accent)] text-xs font-mono-code text-ink transition-colors"
                        >
                          <FiGithub className="w-3.5 h-3.5 text-signal" />
                          <span>Repo</span>
                        </a>

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-signal text-xs font-mono-code font-semibold transition-all"
                          >
                            <FiExternalLink className="w-3.5 h-3.5" />
                            <span>Live Site</span>
                          </a>
                        ) : (
                          <span
                            onClick={(e) => {
                              e.stopPropagation();
                              openProjectModal(project);
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg surface-card text-[11px] font-mono-code text-subtle"
                            title="Runs locally via repository instructions"
                          >
                            <FiTerminal className="w-3 h-3" />
                            <span>Local App</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};
