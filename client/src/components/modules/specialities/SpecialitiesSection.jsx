import React from 'react';
import { SiFlutter, SiFirebase, SiReact, SiHtml5, SiFigma, SiPostgresql, SiMongodb } from 'react-icons/si';
import { FadeIn } from '../../animations/FadeIn';
import { SPECIALITIES } from '../../../data/profile';

const DOODLE_VISUALS = {
  salesforce: {
    badges: () => (
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 rounded-xl bg-[#00A1E0]/15 border border-[#00A1E0]/35 flex items-center justify-center text-[#00A1E0]">
          <svg viewBox="0 0 36 26" className="w-6 h-6" fill="currentColor" aria-hidden="true">
            <path d="M15 4.2a6.2 6.2 0 0 1 5.6 3.5A4.8 4.8 0 0 1 28 11a4.5 4.5 0 0 1-.4 8.9H9.5A5.5 5.5 0 0 1 8.8 9a6.2 6.2 0 0 1 6.2-4.8Z" />
          </svg>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-lime-badge text-[10px] font-mono-code font-semibold">
          CERTIFIED
        </span>
      </div>
    ),
    doodle: () => (
      <svg
        viewBox="0 0 140 80"
        className="w-32 h-20 text-subtle opacity-75 group-hover:opacity-100 group-hover:text-signal transition-all"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M26 56h72c10 0 17-7 17-16 0-8-6-15-14-16-2-10-11-17-22-17-8 0-15 4-19 10-3-2-7-3-11-3-10 0-18 8-18 18 0 1 0 2 .3 3C22 37 16 43 16 50c0 4 4 6 10 6Z" strokeDasharray="4 3" />
        <path d="M58 34l3-7 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" stroke="var(--accent)" />
        <path d="M108 18l1.5-4 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5Z" stroke="var(--lime)" />
      </svg>
    ),
  },
  'app-dev': {
    badges: () => (
      <div className="flex items-center gap-2">
        <span className="w-9 h-9 rounded-xl surface-muted flex items-center justify-center text-[#38bdf8]" title="Flutter">
          <SiFlutter className="w-4 h-4" />
        </span>
        <span className="w-9 h-9 rounded-xl surface-muted flex items-center justify-center text-[#f59e0b]" title="Firebase">
          <SiFirebase className="w-4 h-4" />
        </span>
      </div>
    ),
    doodle: () => (
      <svg
        viewBox="0 0 120 80"
        className="w-28 h-20 text-subtle opacity-75 group-hover:opacity-100 group-hover:text-signal transition-all"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="38" y="8" width="40" height="64" rx="8" />
        <path d="M52 14h12" />
        <circle cx="58" cy="64" r="2.2" fill="currentColor" />
        <path d="M46 28h24M46 36h18M46 46h24" stroke="var(--accent)" />
        <path d="M22 24c-5 6-5 16 0 22M94 24c5 6 5 16 0 22" strokeDasharray="3 3" />
      </svg>
    ),
  },
  'web-dev': {
    badges: () => (
      <div className="flex items-center gap-2">
        <span className="w-9 h-9 rounded-xl surface-muted flex items-center justify-center text-[#61dafb]" title="React">
          <SiReact className="w-4 h-4" />
        </span>
        <span className="w-9 h-9 rounded-xl surface-muted flex items-center justify-center text-[#f97316]" title="HTML5">
          <SiHtml5 className="w-4 h-4" />
        </span>
      </div>
    ),
    doodle: () => (
      <svg
        viewBox="0 0 120 80"
        className="w-28 h-20 text-subtle opacity-75 group-hover:opacity-100 group-hover:text-signal transition-all"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="14" y="14" width="92" height="54" rx="8" />
        <path d="M14 26h92" />
        <circle cx="23" cy="20" r="1.5" fill="currentColor" />
        <circle cx="30" cy="20" r="1.5" fill="currentColor" />
        <path d="M44 41l-8 7 8 7M76 41l8 7-8 7M64 38l-8 20" stroke="var(--accent)" />
      </svg>
    ),
  },
  'ui-ux': {
    badges: () => (
      <div className="flex items-center gap-2">
        <span className="w-9 h-9 rounded-xl surface-muted flex items-center justify-center text-[#f472b6]" title="Figma">
          <SiFigma className="w-4 h-4" />
        </span>
      </div>
    ),
    doodle: () => (
      <svg
        viewBox="0 0 120 80"
        className="w-28 h-20 text-subtle opacity-75 group-hover:opacity-100 group-hover:text-signal transition-all"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 58 C 40 20, 76 62, 96 22" strokeDasharray="4 3" />
        <rect x="18" y="54" width="8" height="8" rx="1.5" stroke="var(--accent)" />
        <rect x="92" y="18" width="8" height="8" rx="1.5" stroke="var(--accent)" />
        <circle cx="58" cy="40" r="9" stroke="var(--lime)" />
        <path d="M58 26v28M44 40h28" strokeOpacity="0.6" />
      </svg>
    ),
  },
  'db-mgmt': {
    badges: () => (
      <div className="flex items-center gap-2">
        <span className="w-9 h-9 rounded-xl surface-muted flex items-center justify-center text-[#60a5fa]" title="PostgreSQL / SQL">
          <SiPostgresql className="w-4 h-4" />
        </span>
        <span className="w-9 h-9 rounded-xl surface-muted flex items-center justify-center text-[#4ade80]" title="MongoDB">
          <SiMongodb className="w-4 h-4" />
        </span>
      </div>
    ),
    doodle: () => (
      <svg
        viewBox="0 0 120 80"
        className="w-28 h-20 text-subtle opacity-75 group-hover:opacity-100 group-hover:text-signal transition-all"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <ellipse cx="60" cy="20" rx="28" ry="8" />
        <path d="M32 20v38c0 4.4 12.5 8 28 8s28-3.6 28-8V20" />
        <path d="M32 33c0 4.4 12.5 8 28 8s28-3.6 28-8" stroke="var(--accent)" />
        <path d="M32 46c0 4.4 12.5 8 28 8s28-3.6 28-8" stroke="var(--lime)" />
      </svg>
    ),
  },
};

export const SpecialitiesSection = () => {
  return (
    <section id="specialities" className="py-20 sm:py-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono-code uppercase tracking-widest text-signal">
                01 // Specialities
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight">
                Domains I <span className="font-editorial font-normal text-signal">build in</span>.
              </h2>
            </div>
            <p className="text-sm text-muted max-w-md">
              Core platforms and disciplines — from Salesforce agentic workflows and mobile apps to interfaces and databases.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {SPECIALITIES.map((item, idx) => {
            const visual = DOODLE_VISUALS[item.id];
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <FadeIn key={item.id} delay={0.06 * idx} className={spanClass}>
                <div className="surface-interactive rounded-2xl p-6 h-full flex flex-col justify-between gap-6 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-hatch opacity-40 rounded-bl-3xl pointer-events-none" />

                  <div className="flex items-start justify-between gap-3 relative">
                    <div className="space-y-2">
                      {visual?.badges()}
                      <span className="inline-block text-[11px] font-mono-code text-subtle">
                        0{idx + 1} // {item.subtitle}
                      </span>
                    </div>
                    <div className="shrink-0">{visual?.doodle()}</div>
                  </div>

                  <div className="space-y-2 relative">
                    <h3 className="font-display font-bold text-xl text-ink group-hover:text-signal transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-hairline relative">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md surface-muted text-[11px] font-mono-code text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};
