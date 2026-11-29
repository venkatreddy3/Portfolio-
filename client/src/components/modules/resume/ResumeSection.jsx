import React from 'react';
import { FiDownload, FiFileText } from 'react-icons/fi';
import { FadeIn } from '../../animations/FadeIn';
import { PROFILE } from '../../../data/profile';

export const ResumeSection = () => {
  return (
    <section id="resume" className="py-20 sm:py-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <div className="surface-interactive rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
            <div className="hidden lg:block absolute top-0 bottom-0 left-0 w-3 bg-hatch border-r border-hairline" />

            <div className="lg:col-span-4 flex justify-center lg:justify-start lg:pl-4 relative">
              <div className="w-full max-w-[260px] chamfer-card surface-muted p-5 space-y-3 shadow-md rotate-[-2deg] hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center justify-between border-b border-hairline pb-2">
                  <span className="text-[10px] font-mono-code font-semibold text-signal">
                    VENKATREDDY_CV.PDF
                  </span>
                  <FiFileText className="w-3.5 h-3.5 text-muted" />
                </div>
                <div className="space-y-1">
                  <div className="font-display font-bold text-xs text-ink">
                    {PROFILE.name}
                  </div>
                  <div className="text-[10px] font-mono-code text-muted">
                    B.Tech CSE (AI &amp; ML) · 2024–2028
                  </div>
                </div>
                <div className="space-y-1.5 pt-1">
                  <div className="h-1.5 w-full rounded bg-current opacity-15" />
                  <div className="h-1.5 w-4/5 rounded bg-current opacity-15" />
                  <div className="h-1.5 w-3/5 rounded bg-current opacity-15" />
                </div>
                <div className="flex gap-1.5 pt-1">
                  <span className="px-2 py-0.5 rounded bg-lime-badge text-[9px] font-mono-code font-semibold">
                    1 PAGE
                  </span>
                  <span className="px-2 py-0.5 rounded surface-card text-[9px] font-mono-code text-muted">
                    EMBEDDED PDF
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-mono-code uppercase tracking-widest text-signal">
                09 // Curriculum Vitae
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-4xl text-ink tracking-tight">
                Take a copy of my <span className="font-editorial font-normal text-signal">resume</span>.
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed max-w-xl">
                Education, technical stack, AI/ML &amp; data projects, Emertxe IoT internship, and certifications — embedded directly inside this file for instant offline download.
              </p>
              <div className="pt-2">
                <a
                  href={PROFILE.resumeUrl}
                  download="Venkatreddy_cv.pdf"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 chamfer-card text-sm font-semibold bg-signal transition-all"
                >
                  <FiDownload className="w-4 h-4" />
                  <span>Download Venkatreddy_cv.pdf</span>
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
