import React from 'react';
import { FiBookOpen, FiCalendar, FiAward } from 'react-icons/fi';
import { FadeIn } from '../../animations/FadeIn';

const EDUCATION_DATA = [
  {
    degree: 'Master of Science in Computer Science & Distributed Platforms',
    school: 'Stanford University',
    duration: '2016 - 2018',
    details: 'Specialization in large-scale system designs, parallel computing models, and reactive frontend framework implementations.',
  },
  {
    degree: 'Bachelor of Technology in Software Engineering',
    school: 'Indian Institute of Technology (IIT)',
    duration: '2012 - 2016',
    details: 'Graduated with high honours. Focus on algorithms complexity, database indexing structures, and compiler design theories.',
  },
];

export const EducationSection = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-bold uppercase tracking-wider text-indigo-400">
              <FiBookOpen className="w-4 h-4" />
              <span>Academic Credentials</span>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-primary tracking-tight">
              Educational <span className="gradient-text">Background</span>.
            </h2>
          </FadeIn>
        </div>

        {/* Education Timeline cards */}
        <div className="max-w-4xl mx-auto pl-6 sm:pl-8 border-l-2 border-purple-500/30 space-y-12">
          {EDUCATION_DATA.map((edu, idx) => (
            <FadeIn key={idx} delay={idx * 0.15}>
              <div className="relative group">
                {/* Timeline Node */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-purple-600 border-4 border-slate-900 group-hover:scale-125 group-hover:bg-indigo-500 transition-all duration-300 shadow-lg shadow-purple-500/50" />

                <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 glass-panel-hover space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div>
                      <h3 className="font-heading font-extrabold text-lg sm:text-xl text-primary">
                        {edu.degree}
                      </h3>
                      <p className="text-xs font-semibold text-indigo-400 mt-0.5">{edu.school}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 bg-white/5 px-3 py-1 rounded-full border border-white/10 text-xs font-semibold text-secondary shrink-0">
                      <FiCalendar className="w-3.5 h-3.5" />
                      {edu.duration}
                    </span>
                  </div>
                  <p className="text-sm text-secondary leading-relaxed pt-2">
                    {edu.details}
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
