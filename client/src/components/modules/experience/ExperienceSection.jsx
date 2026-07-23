import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import { fetchExperiences } from '../../../services/api';
import { FadeIn } from '../../animations/FadeIn';

export const ExperienceSection = () => {
  const [experiences, setExperiences] = useState([]);

  useEffect(() => {
    fetchExperiences().then(setExperiences);
  }, []);

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <FiBriefcase className="w-4 h-4" />
              <span>Career History & Track Record</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-primary tracking-tight">
              Engineering <span className="gradient-text">Leadership Timeline</span>.
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-secondary text-base sm:text-lg">
              Proven impact delivering high-scale systems, mentoring engineering teams, and driving core product architectures.
            </p>
          </FadeIn>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto pl-6 sm:pl-8 border-l-2 border-indigo-500/30 space-y-12">
          {experiences.map((exp, index) => (
            <FadeIn key={exp._id || exp.company} delay={index * 0.15}>
              <div className="relative group">
                {/* Glowing Node Marker */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-indigo-600 border-4 border-slate-900 group-hover:scale-125 group-hover:bg-pink-500 transition-all duration-300 shadow-lg shadow-indigo-500/50" />

                {/* Experience Card */}
                <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-4 border border-white/10 glass-panel-hover">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div>
                      <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-primary">
                        {exp.role}
                      </h3>
                      <div className="text-sm font-semibold text-indigo-400">
                        {exp.company}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-secondary font-medium">
                      <span className="flex items-center gap-1 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                        <FiCalendar className="w-3.5 h-3.5" />
                        {exp.startDate} - {exp.endDate}
                      </span>
                      <span className="flex items-center gap-1 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                        <FiMapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Bullet Points */}
                  <ul className="space-y-2 text-xs sm:text-sm text-secondary leading-relaxed">
                    {exp.description.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <FiCheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.techUsed.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/20"
                      >
                        {tech}
                      </span>
                    ))}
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
