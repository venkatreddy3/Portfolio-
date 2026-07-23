import React from 'react';
import { FiLayers, FiCpu, FiMonitor, FiArrowRight } from 'react-icons/fi';
import { FadeIn } from '../../animations/FadeIn';

const SERVICES_DATA = [
  {
    title: 'Frontend Architecture Consulting',
    description: 'Structure complex web apps using React 19, custom design tokens, micro-frontend orchestration, and decoupled stores.',
    icon: <FiLayers className="w-5 h-5 text-indigo-400" />,
    features: ['React 19 Concurrent API Specs', 'Dynamic Code Splitting Layouts', 'State Architecture Design'],
  },
  {
    title: 'Core Performance Audit',
    description: 'Maximize Web Vitals scores (LCP, FID/INP). Optimize payload sizes, code-splitting chunks, and rendering latency.',
    icon: <FiCpu className="w-5 h-5 text-pink-400" />,
    features: ['Payload size reductions', 'Composite Layer adjustments', 'Database query projections'],
  },
  {
    title: 'Tailored Web Engineering',
    description: 'Custom bespoke platforms integrating advanced GSAP ScrollTrigger pipelines, Lenis scrolling, and 3D canvas meshes.',
    icon: <FiMonitor className="w-5 h-5 text-amber-400" />,
    features: ['GSAP synchronized timelines', 'Frictionless responsive design', 'Accessible UI component design'],
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-secondary/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <FiCpu className="w-4 h-4" />
              <span>Architectural Offerings</span>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-primary tracking-tight">
              Consulting & <span className="gradient-text">Engineering Services</span>.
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
                  <span>Book Consultation</span>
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
