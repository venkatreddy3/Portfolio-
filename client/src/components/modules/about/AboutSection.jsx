import React, { useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { FadeIn } from '../../animations/FadeIn';
import { PROFILE, FOCUS_AREAS, QUICK_FACTS } from '../../../data/profile';

const PROFILES = [
  { label: 'GitHub', handle: `@${PROFILE.githubHandle}`, href: PROFILE.github },
  { label: 'LinkedIn', handle: PROFILE.shortName, href: PROFILE.linkedin },
  { label: 'HackerRank', handle: 'Software Engineer Intern', href: 'https://www.hackerrank.com' },
];

export const AboutSection = () => {
  const [selectedFocus, setSelectedFocus] = useState(0);
  const currentFocus = FOCUS_AREAS[selectedFocus];

  return (
    <section id="about" className="py-20 sm:py-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono-code uppercase tracking-widest text-signal">
                03 // About &amp; Approach
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight">
                Engineering with <span className="font-editorial font-normal text-signal">clarity &amp; curiosity</span>.
              </h2>
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 surface-interactive rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-hatch opacity-60 pointer-events-none rounded-bl-3xl" />

            <div className="space-y-4 relative">
              <span className="inline-block px-2.5 py-1 chamfer-card surface-muted text-[11px] font-mono-code text-signal uppercase">
                Profile Brief
              </span>
              <p className="text-base sm:text-lg text-ink leading-relaxed font-medium">
                {PROFILE.about}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-hairline">
              <div className="flex flex-wrap gap-2">
                {FOCUS_AREAS.map((area, idx) => (
                  <button
                    key={area.title}
                    type="button"
                    onClick={() => setSelectedFocus(idx)}
                    className={`px-3.5 py-2 chamfer-card text-xs font-mono-code transition-all ${selectedFocus === idx
                      ? 'bg-signal font-semibold'
                      : 'surface-muted text-muted hover:text-ink'
                      }`}
                  >
                    0{idx + 1} · {area.title}
                  </button>
                ))}
              </div>

              <div className="p-4 sm:p-5 rounded-xl surface-muted space-y-3 border-l-4" style={{ borderLeftColor: 'var(--lime)' }}>
                <p className="text-sm text-ink leading-relaxed">
                  {currentFocus.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {currentFocus.features.map((feat) => (
                    <span
                      key={feat}
                      className="px-2.5 py-1 rounded-md surface-card text-[11px] font-mono-code text-muted"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="chamfer-card p-6 sm:p-7 bg-signal shadow-xl relative overflow-hidden">
              <div className="text-[11px] font-mono-code uppercase tracking-widest opacity-85 mb-4 flex items-center justify-between">
                <span>Snapshot</span>
                <span>◆ 2024–2028</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {QUICK_FACTS.map((fact) => (
                  <div key={fact.label} className="space-y-0.5 p-2.5 rounded-xl bg-black/10">
                    <div className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight">
                      {fact.value}
                    </div>
                    <div className="text-xs opacity-95 leading-snug">
                      {fact.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-interactive rounded-2xl p-6 flex-1 flex flex-col justify-between">
              <div className="text-[11px] font-mono-code uppercase tracking-widest text-subtle mb-3">
                Profiles &amp; Links
              </div>
              <div className="divide-y border-hairline" style={{ borderColor: 'var(--border-hairline)' }}>
                {PROFILES.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3 flex items-center justify-between group"
                  >
                    <span className="font-display font-bold text-sm text-ink group-hover:text-signal transition-colors">
                      {item.label}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono-code text-muted group-hover:text-ink">
                      {item.handle}
                      <FiArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
