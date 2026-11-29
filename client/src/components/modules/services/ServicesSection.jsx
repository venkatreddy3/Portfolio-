import React from 'react';
import { FiLayers, FiCpu, FiMonitor, FiArrowRight } from 'react-icons/fi';
import { FadeIn } from '../../animations/FadeIn';
import { FOCUS_AREAS } from '../../../data/profile';

const SERVICE_ICONS = [
  <FiLayers className="w-5 h-5 text-indigo-400" />,
  <FiCpu className="w-5 h-5 text-pink-400" />,
  <FiMonitor className="w-5 h-5 text-amber-400" />,
];
const SERVICES_DATA = FOCUS_AREAS.map((item, idx) => ({ ...item, icon: SERVICE_ICONS[idx % SERVICE_ICONS.length] }));

export const ServicesSection = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-secondary/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <FiCpu className="w-4 h-4" />
              <span>Focus Areas</span>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-primary tracking-tight">
              What I <span className="gradient-text">Work On</span>.
            </h2>
          </FadeIn>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {SERVICES_DATA.map((srv, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 glass-panel-hover flex flex-col justify-between h-full space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                      {srv.icon}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-heading font-extrabold text-xl text-primary">
                      {srv.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                      {srv.description}
                    </p>
                  </div>

                  {/* Bullet checklist */}
                  <ul className="space-y-2 text-xs font-semibold text-primary pt-2">
                    {srv.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-indigo-500 hover:text-white border border-white/10 hover:border-indigo-600 text-xs font-bold uppercase tracking-wider transition-all"
                >
                  <span>Get in Touch</span>
                  <FiArrowRight className="w-4 h-4" />
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
