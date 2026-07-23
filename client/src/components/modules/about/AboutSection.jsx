import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiTerminal, FiShield, FiCpu, FiCode } from 'react-icons/fi';
import { FadeIn } from '../../animations/FadeIn';

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Code Terminal Graphic */}
          <div className="lg:col-span-5">
            <FadeIn direction="right">
              <div className="glass-panel rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                {/* Terminal Header */}
                <div className="bg-black/40 px-4 py-3 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                  </div>
                  <span className="text-xs font-mono text-secondary flex items-center gap-1.5">
                    <FiTerminal className="w-3.5 h-3.5" />
                    architect_profile.ts
                  </span>
                </div>

                {/* Terminal Body */}
                <div className="p-5 font-mono text-xs text-slate-300 space-y-3 bg-black/60 leading-relaxed overflow-x-auto">
                  <p><span className="text-purple-400">interface</span> <span className="text-amber-300">StaffEngineer</span> &#123;</p>
                  <p className="pl-4"><span className="text-indigo-400">name</span>: <span className="text-emerald-300">'Venkat Reddy'</span>,</p>
                  <p className="pl-4"><span className="text-indigo-400">role</span>: <span className="text-emerald-300">'Senior Staff UI Architect'</span>,</p>
                  <p className="pl-4"><span className="text-indigo-400">specialization</span>: [</p>
                  <p className="pl-8 text-emerald-300">'React 19 Core & Design Systems',</p>
                  <p className="pl-8 text-emerald-300">'GSAP & Lenis Motion Engines',</p>
                  <p className="pl-8 text-emerald-300">'Node.js Microservices & MongoDB',</p>
                  <p className="pl-8 text-emerald-300">'Core Web Vitals & LCP Optimization'</p>
                  <p className="pl-4">],</p>
                  <p className="pl-4"><span className="text-indigo-400">codePhilosophy</span>: <span className="text-emerald-300">'Zero Bloat • Type Safety • Pixel Perfection'</span>,</p>
                  <p>&#125;</p>
                  <p className="pt-2 text-slate-500">// Execution output: Ready for deployment</p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Bio & Core Values */}
          <div className="lg:col-span-7 space-y-6">
            <FadeIn direction="left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-bold uppercase tracking-wider text-indigo-400">
                <FiCode className="w-4 h-4" />
                <span>About & Architectural Philosophy</span>
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.1}>
              <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight leading-tight">
                Bridging Visual Artistry with <span className="gradient-text">Rigorous Systems Engineering</span>.
              </h2>
            </FadeIn>

            <FadeIn direction="left" delay={0.2}>
              <p className="text-secondary leading-relaxed text-base sm:text-lg font-normal">
                I specialize in building zero-compromise digital experiences. With over 8 years of engineering leadership, I craft modular frontend architectures with React 19, GSAP, and TailwindCSS alongside resilient Node.js / MongoDB backends that scale effortlessly under heavy load.
              </p>
            </FadeIn>

            {/* Feature Checklist */}
            <FadeIn direction="left" delay={0.3}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-3 glass-panel p-4 rounded-xl">
                  <FiCpu className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-heading font-bold text-sm text-primary">Scalable Architecture</h4>
                    <p className="text-xs text-secondary mt-0.5">Clean service separation, decoupled states, and component reusability.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 glass-panel p-4 rounded-xl">
                  <FiShield className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-heading font-bold text-sm text-primary">Type-Safe & Tested</h4>
                    <p className="text-xs text-secondary mt-0.5">Rigorous error handling, schema validation, and security best practices.</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};
