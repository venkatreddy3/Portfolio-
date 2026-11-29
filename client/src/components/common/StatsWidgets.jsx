import React from 'react';
import { FiGithub, FiLinkedin, FiAward, FiZap, FiArrowUpRight } from 'react-icons/fi';
import { FadeIn } from '../animations/FadeIn';
import { PROFILE } from '../../data/profile';

const PLATFORMS = [
  {
    title: 'GitHub',
    subtitle: `@${PROFILE.githubHandle}`,
    text: 'Source code for my projects and experiments.',
    href: PROFILE.github,
    icon: FiGithub,
    tone: 'bg-slate-500/10 text-slate-300 border-slate-500/20',
    cta: 'View Profile',
  },
  {
    title: 'LinkedIn',
    subtitle: PROFILE.shortName,
    text: 'Education, internship and certifications.',
    href: PROFILE.linkedin,
    icon: FiLinkedin,
    tone: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    cta: 'Connect',
  },
  {
    title: 'HackerRank',
    subtitle: 'Certified Software Engineer – Intern',
    text: 'Verified problem-solving and software engineering skills.',
    href: 'https://www.hackerrank.com',
    icon: FiAward,
    tone: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    cta: 'HackerRank',
  },
];

export const StatsWidgets = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <FiZap className="w-4 h-4" />
              <span>Profiles & Platforms</span>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-primary tracking-tight">
              Find Me <span className="gradient-text">Online</span>.
            </h2>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {PLATFORMS.map((p, idx) => {
            const Icon = p.icon;
            return (
              <FadeIn key={p.title} delay={0.2 + idx * 0.1}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-panel glass-panel-hover p-6 rounded-3xl border border-white/10 h-full flex flex-col justify-between space-y-5 group"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-2xl border ${p.tone}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading font-extrabold text-lg text-primary">{p.title}</h3>
                      <p className="text-xs text-secondary font-medium">{p.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-sm text-secondary leading-relaxed">{p.text}</p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-400 group-hover:text-indigo-300">
                    {p.cta}
                    <FiArrowUpRight className="w-4 h-4" />
                  </span>
                </a>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};
