import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiZap, FiAward, FiCode } from 'react-icons/fi';
import { FadeIn } from '../animations/FadeIn';

export const StatsWidgets = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <FiZap className="w-4 h-4" />
              <span>Activity Metrics & Platforms</span>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-primary tracking-tight">
              Competitive <span className="gradient-text">Coding Profile</span>.
            </h2>
          </FadeIn>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* GitHub Contributions */}
          <FadeIn delay={0.2} className="lg:col-span-2">
            <div className="glass-panel p-6 rounded-3xl border border-white/10 h-full flex flex-col justify-between space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-slate-500/10 text-slate-300 border border-slate-500/20">
                    <FiGithub className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-lg text-primary">GitHub Contributions</h3>
                    <p className="text-xs text-secondary font-medium">@venkatreddy3</p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400">2,410 Commits This Year</span>
              </div>

              {/* Grid Block Mock */}
              <div className="grid grid-cols-12 gap-1.5">
                {Array.from({ length: 48 }).map((_, idx) => {
                  const levels = ['bg-white/5', 'bg-emerald-500/20', 'bg-emerald-500/50', 'bg-emerald-500/80', 'bg-emerald-500'];
                  const levelClass = levels[Math.floor(Math.random() * levels.length)];
                  return (
                    <div
                      key={idx}
                      className={`h-4 rounded-sm border border-black/20 ${levelClass}`}
                    />
                  );
                })}
              </div>
            </div>
          </FadeIn>

          {/* LeetCode stats */}
          <FadeIn delay={0.3}>
            <div className="glass-panel p-6 rounded-3xl border border-white/10 h-full flex flex-col justify-between space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <FiCode className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-lg text-primary">LeetCode Metrics</h3>
                  <p className="text-xs text-secondary font-medium">Solved Questions</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-400">Total Solved</span>
                  <span className="text-primary font-mono font-bold">1,240 / 2,100</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/10">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: '60%' }} />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-secondary pt-1">
                  <span className="text-emerald-400">Easy: 450</span>
                  <span className="text-amber-400">Medium: 620</span>
                  <span className="text-rose-400">Hard: 170</span>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Codeforces & CodeChef ratings */}
          <FadeIn delay={0.4}>
            <div className="glass-panel p-6 rounded-3xl border border-white/10 h-full flex flex-col justify-between space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                  <FiAward className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-lg text-primary">Competitive Ratings</h3>
                  <p className="text-xs text-secondary font-medium">Global Ranking Scales</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-primary">Codeforces</span>
                  <span className="font-mono font-bold text-indigo-400">Candidate Master (1940)</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-primary">CodeChef</span>
                  <span className="font-mono font-bold text-pink-400">5-Star Architect (2120)</span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
