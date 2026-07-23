import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { FiArrowUpRight, FiGithub, FiTerminal, FiLayers, FiZap, FiCpu } from 'react-icons/fi';
import { FadeIn } from '../../animations/FadeIn';

export const HeroSection = () => {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-badge',
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' }
      );

      gsap.fromTo(
        '.hero-glow',
        { opacity: 0, scale: 0.5 },
        { opacity: 0.6, scale: 1, duration: 1.5, ease: 'power2.out' }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-grid-pattern overflow-hidden"
    >
      {/* Dynamic Background Glow Elements */}
      <div className="hero-glow absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-600/30 via-purple-600/20 to-pink-500/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto text-center relative z-10 space-y-8">
        {/* Top Status Pill */}
        <FadeIn direction="down" delay={0.1}>
          <div className="hero-badge inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel border border-indigo-500/30 text-xs font-semibold uppercase tracking-wider text-indigo-400 shadow-xl">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span>Architecting Scalable React 19 & Distributed Systems</span>
          </div>
        </FadeIn>

        {/* Main Kinetic Headline */}
        <div ref={headlineRef} className="space-y-4">
          <FadeIn delay={0.2}>
            <h1 className="font-heading font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-primary leading-[1.08]">
              Crafting <span className="gradient-text">Production-Grade</span> Digital Products.
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-secondary leading-relaxed font-normal">
              Senior Staff Software Engineer & UI/UX Architect with deep expertise in full-stack architecture, high-frequency web performance, kinetic micro-interactions, and resilient Node.js backends.
            </p>
          </FadeIn>
        </div>

        {/* CTA Buttons */}
        <FadeIn delay={0.4}>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#projects"
              className="px-8 py-4 text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 rounded-2xl shadow-xl shadow-indigo-500/25 flex items-center gap-2 transition-all hover:scale-105"
            >
              <span>Explore Projects</span>
              <FiArrowUpRight className="w-5 h-5" />
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 text-sm font-bold uppercase tracking-wider text-primary glass-panel glass-panel-hover rounded-2xl flex items-center gap-2.5 transition-all"
            >
              <FiGithub className="w-5 h-5" />
              <span>Source Code</span>
            </a>
          </div>
        </FadeIn>

        {/* Live System Stat Metrics */}
        <FadeIn delay={0.5}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-10">
            <div className="glass-panel p-5 rounded-2xl text-center space-y-1">
              <div className="flex items-center justify-center text-indigo-400 mb-1">
                <FiZap className="w-5 h-5" />
              </div>
              <div className="font-heading font-extrabold text-2xl text-primary">100 / 100</div>
              <div className="text-xs text-secondary font-medium">Lighthouse Performance</div>
            </div>

            <div className="glass-panel p-5 rounded-2xl text-center space-y-1">
              <div className="flex items-center justify-center text-purple-400 mb-1">
                <FiLayers className="w-5 h-5" />
              </div>
              <div className="font-heading font-extrabold text-2xl text-primary">8+ Years</div>
              <div className="text-xs text-secondary font-medium">Engineering Leadership</div>
            </div>

            <div className="glass-panel p-5 rounded-2xl text-center space-y-1">
              <div className="flex items-center justify-center text-pink-400 mb-1">
                <FiCpu className="w-5 h-5" />
              </div>
              <div className="font-heading font-extrabold text-2xl text-primary">sub-50ms</div>
              <div className="text-xs text-secondary font-medium">Average API Latency</div>
            </div>

            <div className="glass-panel p-5 rounded-2xl text-center space-y-1">
              <div className="flex items-center justify-center text-emerald-400 mb-1">
                <FiTerminal className="w-5 h-5" />
              </div>
              <div className="font-heading font-extrabold text-2xl text-primary">50+ Apps</div>
              <div className="text-xs text-secondary font-medium">Shipped to Production</div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
