import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCpu, FiCode, FiDatabase, FiServer, FiLayers } from 'react-icons/fi';
import { fetchSkills } from '../../../services/api';
import { FadeIn } from '../../animations/FadeIn';

export const SkillsSection = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    fetchSkills().then(setSkills);
  }, []);

  // Group skills by category
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-xs font-bold uppercase tracking-wider text-pink-400">
              <FiCpu className="w-4 h-4" />
              <span>Technical Competencies & Stack</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-primary tracking-tight">
              Architectural <span className="gradient-text">Skill Matrix</span>.
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-secondary text-base sm:text-lg">
              Mastery across modern web engineering domains from frontend reactive UI design to distributed cloud microservices.
            </p>
          </FadeIn>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category, catIndex) => {
            const categorySkills = skills.filter((s) => s.category === category);
            return (
              <FadeIn key={category} delay={catIndex * 0.1}>
                <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6 border border-white/10">
                  <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                    <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      <FiCode className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading font-extrabold text-xl text-primary">
                      {category}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {categorySkills.map((skill) => (
                      <div key={skill._id || skill.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="text-primary">{skill.name}</span>
                          <span className="text-indigo-400 font-mono">{skill.proficiency}%</span>
                        </div>
                        {/* Progress Gauge */}
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/10">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.proficiency}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full"
                          />
                        </div>
                      </div>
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
