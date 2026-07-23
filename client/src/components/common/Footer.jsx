import React from 'react';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiHeart } from 'react-icons/fi';

export const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-secondary/50 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Status */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="font-heading font-extrabold text-2xl text-primary tracking-tight">
              Venkat Reddy
            </h3>
            <p className="text-sm text-secondary max-w-md leading-relaxed">
              Senior Staff Software Engineer & UI/UX Architect crafting high-performance, scalable web platforms, interactive GSAP graphics, and resilient distributed node backend systems.
            </p>
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Available for Architecture Consulting & Senior Contracts</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-primary uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-indigo-400 transition-colors">About Me</a></li>
              <li><a href="#projects" className="hover:text-indigo-400 transition-colors">Featured Projects</a></li>
              <li><a href="#skills" className="hover:text-indigo-400 transition-colors">Tech Architecture</a></li>
              <li><a href="#experience" className="hover:text-indigo-400 transition-colors">Work History</a></li>
              <li><a href="#contact" className="hover:text-indigo-400 transition-colors">Contact Direct</a></li>
            </ul>
          </div>

          {/* Column 3: Tech Stack & Social */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-primary uppercase tracking-wider">
              Connect & Code
            </h4>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl glass-panel text-secondary hover:text-primary hover:border-indigo-500/50 transition-all hover:scale-110"
                aria-label="GitHub"
              >
                <FiGithub className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl glass-panel text-secondary hover:text-primary hover:border-indigo-500/50 transition-all hover:scale-110"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl glass-panel text-secondary hover:text-primary hover:border-indigo-500/50 transition-all hover:scale-110"
                aria-label="Twitter"
              >
                <FiTwitter className="w-5 h-5" />
              </a>
              <a
                href="mailto:contact@venkatreddy.dev"
                className="p-3 rounded-xl glass-panel text-secondary hover:text-primary hover:border-indigo-500/50 transition-all hover:scale-110"
                aria-label="Email"
              >
                <FiMail className="w-5 h-5" />
              </a>
            </div>
            <p className="text-xs text-secondary pt-2">
              Stack: React 19 • Vite • Node.js • Express • MongoDB • GSAP • Lenis
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-secondary gap-4">
          <p>© {new Date().getFullYear()} Venkat Reddy. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Architected with <FiHeart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Maximum Web Vitals Performance
          </p>
        </div>
      </div>
    </footer>
  );
};
