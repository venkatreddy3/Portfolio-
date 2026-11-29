import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi';
import { PROFILE } from '../../data/profile';

export const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-hairline pt-14 pb-10 surface-muted border-x-0 border-b-0">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-ink">
              VENKAT <span className="font-editorial font-normal text-signal">REDDY</span>
            </div>
            <p className="text-xs font-mono-code text-muted">
              {PROFILE.headline} · {PROFILE.location}
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl surface-card text-xs font-mono-code text-ink hover:border-[var(--accent)] transition-colors"
          >
            <span>Back to top</span>
            <FiArrowUp className="w-3.5 h-3.5 text-signal" />
          </button>
        </div>

        <div className="pt-6 border-t border-hairline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted">
          <p>© {new Date().getFullYear()} {PROFILE.name}</p>

          <div className="flex items-center gap-5 font-mono-code">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
            >
              <FiGithub className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
            >
              <FiLinkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
            >
              <FiMail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
