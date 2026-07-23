import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageSquare, FiChevronLeft, FiChevronRight, FiUsers } from 'react-icons/fi';
import { FadeIn } from '../../animations/FadeIn';

const TESTIMONIALS = [
  {
    quote: "Venkat is a phenomenal UI Architect. He restructured our core dashboard using React Server Components, delivering a 40% performance gain and outstanding architectural integrity.",
    author: "Elena Rostova",
    role: "VP of Engineering at CloudScale Inc.",
  },
  {
    quote: "His visual execution combined with absolute systems safety sets a new bar for modern software platforms. Exceptionally recommended for leadership roles.",
    author: "Marc Andre",
    role: "Co-Founder & CTO at Vanguard Tech",
  },
];

export const TestimonialsSection = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-xs font-bold uppercase tracking-wider text-pink-400">
              <FiUsers className="w-4 h-4" />
              <span>Professional Endorsements</span>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-primary tracking-tight">
              Testimonials & <span className="gradient-text">Recommendations</span>.
            </h2>
          </FadeIn>
        </div>

        {/* Carousel Window */}
        <div className="max-w-4xl mx-auto relative px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 relative"
            >
              <div className="absolute top-6 left-6 text-indigo-500/10 pointer-events-none">
                <FiMessageSquare className="w-24 h-24" />
              </div>

              <div className="relative space-y-6">
                <p className="font-heading text-lg sm:text-2xl text-primary font-normal leading-relaxed italic">
                  "{TESTIMONIALS[activeIdx].quote}"
                </p>

                <div className="border-t border-white/10 pt-6">
                  <h4 className="font-heading font-extrabold text-base text-primary">
                    {TESTIMONIALS[activeIdx].author}
                  </h4>
                  <p className="text-xs text-secondary font-medium mt-0.5">
                    {TESTIMONIALS[activeIdx].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="p-3 rounded-full glass-panel hover:border-indigo-500/50 text-secondary hover:text-primary transition-all focus:outline-none"
            >
              <FiChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next testimonial"
              className="p-3 rounded-full glass-panel hover:border-indigo-500/50 text-secondary hover:text-primary transition-all focus:outline-none"
            >
              <FiChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
