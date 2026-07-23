import React from 'react';
import { FiAward, FiStar, FiTrendingUp } from 'react-icons/fi';
import { FadeIn } from '../../animations/FadeIn';

const ACHIEVEMENTS_DATA = [
  {
    title: 'Top 1% Global Engineering Rank',
    details: 'Ranked in the top percentiles of HackerRank, Leetcode, and competitive metrics for system design.',
    icon: <FiStar className="w-5 h-5 text-amber-400" />,
    badge: 'Global Scale',
  },
  {
    title: 'Winner - Next.js Global Hackathon',
    details: 'Led team of 3 to construct dynamic low-latency canvas dashboards using React Server Components.',
    icon: <FiAward className="w-5 h-5 text-indigo-400" />,
    badge: '1st Place',
  },
  {
    title: '30+ Core React Contributions',
    details: 'Active open-source contributor helping optimize React 19 core render reconciler packages.',
    icon: <FiTrendingUp className="w-5 h-5 text-pink-400" />,
    badge: 'OSS Core',
  },
];

export const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold uppercase tracking-wider text-purple-400">
              <FiAward className="w-4 h-4" />
              <span>Milestones & Recognition</span>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-primary tracking-tight">
              Engineering <span className="gradient-text">Milestones</span>.
            </h2>
          </FadeIn>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {ACHIEVEMENTS_DATA.map((ach, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 glass-panel-hover flex flex-col justify-between h-full space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                      {ach.icon}
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full">
                      {ach.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-xl text-primary">
                      {ach.title}
                    </h3>
                    <p className="text-sm text-secondary leading-relaxed mt-2">
                      {ach.details}
                    </p>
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
