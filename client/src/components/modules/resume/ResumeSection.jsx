import React from 'react';
import { FiDownload, FiFileText } from 'react-icons/fi';
import { FadeIn } from '../../animations/FadeIn';

export const ResumeSection = () => {
  return (
    <section id="resume" className="py-24 relative overflow-hidden bg-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-xs font-bold uppercase tracking-wider text-pink-400">
              <FiFileText className="w-4 h-4" />
              <span>Engineering Document</span>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-primary tracking-tight">
              Interactive <span className="gradient-text">Resume Resume</span>.
            </h2>
          </FadeIn>
        </div>

        {/* Action Card */}
        <div className="max-w-3xl mx-auto">
          <FadeIn delay={0.2}>
            <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mx-auto">
                <FiFileText className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="font-heading font-extrabold text-2xl text-primary">
                  Download Full Work History
                </h3>
                <p className="text-sm text-secondary max-w-lg mx-auto leading-relaxed">
                  Access my detailed engineering background, enterprise microservices achievements, OSS contributions, and core credentials format options.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('PDF generation and download simulated successfully.');
                  }}
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-bold uppercase tracking-wider shadow-lg shadow-indigo-500/25 transition-all hover:scale-105"
                >
                  <FiDownload className="w-5 h-5" />
                  <span>Download PDF Document</span>
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
