import React, { useState, useEffect } from 'react';
import { fetchSkills } from '../../../services/api';
import { FadeIn } from '../../animations/FadeIn';

const CORNER_SHAPES = [
  'rounded-bl-full bg-[var(--accent)]/20',
  'rounded-bl-2xl bg-hatch',
  'rounded-bl-full bg-[var(--lime)]/20',
];

export const SkillsSection = () => {
  const [skills, setSkills] = useState([]);
  const [activeGroup, setActiveGroup] = useState('All');

  useEffect(() => {
    fetchSkills().then(setSkills);
  }, []);

  const categories = Array.from(new Set(skills.map((s) => s.category)));
  const visibleCategories =
    activeGroup === 'All' ? categories : categories.filter((c) => c === activeGroup);

  return (
    <section id="skills" className="py-20 sm:py-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <FadeIn>
            <div className="space-y-2">
              <span className="text-xs font-mono-code uppercase tracking-widest text-signal">
                05 // Toolkit
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight">
                Skills &amp; <span className="font-editorial font-normal text-signal">Capabilities</span>
              </h2>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="flex flex-wrap gap-2">
              {['All', ...categories].map((cat) => {
                const active = activeGroup === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveGroup(cat)}
                    className={`px-3 py-1.5 chamfer-card text-xs font-mono-code transition-all ${active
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, idx) => {
            const categorySkills = skills.filter((s) => s.category === category);
            const originalIdx = categories.indexOf(category);
            return (
              <FadeIn key={category} delay={0.05 * idx}>
                <div className="surface-interactive rounded-2xl p-6 h-full flex flex-col justify-between gap-5 relative overflow-hidden">
                  <div
                    className={`absolute top-0 right-0 w-16 h-16 pointer-events-none ${CORNER_SHAPES[originalIdx % CORNER_SHAPES.length]
                      }`}
                  />

                  <div className="flex items-start justify-between gap-3 relative">
                    <div className="space-y-1">
                      <span className="text-[11px] font-mono-code text-signal font-semibold">
                        0{originalIdx + 1} // {categorySkills.length} ITEMS
                      </span>
                      <h3 className="font-display font-bold text-lg text-ink">
                        {category}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 relative">
                    {categorySkills.map((skill) => (
                      <span
                        key={skill._id || skill.name}
                        className="px-3 py-1.5 rounded-lg surface-muted text-xs font-mono-code text-ink hover:border-[var(--accent)] transition-colors"
                      >
                        {skill.name}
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
