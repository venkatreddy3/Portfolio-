import React from 'react';
import { FadeIn } from '../../animations/FadeIn';
import { INTERESTS } from '../../../data/profile';

export const AchievementsSection = () => {
  return (
    <section id="interests" className="py-20 sm:py-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <FadeIn>
          <div className="space-y-2">
            <span className="text-xs font-mono-code uppercase tracking-widest text-signal">
              08 // Curiosity
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight">
              Areas of <span className="font-editorial font-normal text-signal">Interest</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INTERESTS.map((item, idx) => (
            <FadeIn key={idx} delay={0.05 * idx}>
              <div className="surface-interactive rounded-2xl p-6 h-full flex flex-col justify-between gap-4 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 chamfer-card surface-muted font-display font-extrabold text-xl text-signal">
                    0{idx + 1}
                  </span>
                  <span className="w-2.5 h-2.5 rotate-45 bg-[var(--lime)]" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-lg text-ink leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {item.details}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
