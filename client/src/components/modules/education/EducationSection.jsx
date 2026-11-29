import React from 'react';
import { FadeIn } from '../../animations/FadeIn';
import { EDUCATION } from '../../../data/profile';

export const EducationSection = () => {
  return (
    <section id="education" className="py-20 sm:py-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono-code uppercase tracking-widest text-signal">
                06 // Academic Path
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight">
                Education <span className="font-editorial font-normal text-signal">Timeline</span>
              </h2>
            </div>

            <div className="hidden sm:flex items-center gap-3 text-xs font-mono-code text-muted">
              <span>2013</span>
              <span className="w-12 h-[1px] bg-[var(--border-strong)]" />
              <span>2022</span>
              <span className="w-12 h-[1px] bg-[var(--border-strong)]" />
              <span>2024</span>
              <span className="w-16 h-[2px] bg-[var(--accent)]" />
              <span className="text-ink font-semibold">2028</span>
            </div>
          </div>
        </FadeIn>

        <div
          className="divide-y border-t border-b border-hairline"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          {EDUCATION.map((edu, idx) => (
            <FadeIn key={idx} delay={0.06 * idx}>
              <div className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline group">
                <div className="md:col-span-3 flex items-center gap-3">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      idx === 0 ? 'animate-pulse' : ''
                    }`}
                    style={{
                      backgroundColor: idx === 0 ? 'var(--accent)' : 'var(--border-strong)',
                    }}
                  />
                  <span className="text-sm font-mono-code font-semibold text-ink">
                    {edu.duration}
                  </span>
                </div>

                <div className="md:col-span-6 space-y-1">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-ink group-hover:text-signal transition-colors">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-muted">{edu.school}</p>
                </div>

                <div className="md:col-span-3 md:text-right">
                  <span className="text-xs font-mono-code text-subtle">
                    {edu.details || 'Schooling'}
                  </span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
