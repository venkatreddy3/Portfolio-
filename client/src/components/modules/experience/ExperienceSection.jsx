import React, { useState, useEffect } from 'react';
import { FiCheck, FiCalendar } from 'react-icons/fi';
import { fetchExperiences } from '../../../services/api';
import { FadeIn } from '../../animations/FadeIn';

export const ExperienceSection = () => {
  const [experiences, setExperiences] = useState([]);

  useEffect(() => {
    fetchExperiences().then(setExperiences);
  }, []);

  return (
    <section id="experience" className="py-20 sm:py-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <FadeIn>
          <div className="space-y-2">
            <span className="text-xs font-mono-code uppercase tracking-widest text-signal">
              04 // Experience
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight">
              Hands-on <span className="font-editorial font-normal text-signal">Internship</span>
            </h2>
          </div>
        </FadeIn>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <FadeIn key={exp._id || exp.company} delay={0.08 * idx}>
              <div className="surface-card rounded-2xl p-6 sm:p-8 border-l-4" style={{ borderLeftColor: 'var(--accent)' }}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-4 space-y-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono-code font-semibold bg-lime-badge">
                      <FiCalendar className="w-3 h-3" />
                      {exp.startDate} — {exp.endDate}
                    </span>
                    <h3 className="font-display font-bold text-2xl text-ink pt-1">
                      {exp.company}
                    </h3>
                    <p className="text-sm font-medium text-signal">
                      {exp.role}
                    </p>
                  </div>

                  <div className="md:col-span-8 space-y-5">
                    <ul className="space-y-2.5 text-sm sm:text-base text-ink leading-relaxed">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="mt-1 p-1 rounded-full bg-signal shrink-0">
                            <FiCheck className="w-3 h-3" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-2 border-t border-hairline">
                      {exp.techUsed.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg surface-muted text-xs font-mono-code text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
