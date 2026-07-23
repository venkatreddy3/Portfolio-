import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTerminal } from 'react-icons/fi';

export const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const steps = [
    'Initializing production engine...',
    'Loading MERN API schemas...',
    'Establishing secure Mongo tunnel...',
    'Compiling core UI components...',
    'Deployment successful. Welcome.',
  ];

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          setTimeout(() => {
            setIsVisible(false);
            if (onComplete) onComplete();
          }, 400);
          return 100;
        }
        return prev + 1;
      });
    }, 15);

    const stepTimer = setInterval(() => {
      setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 350);

    return () => {
      clearInterval(progressTimer);
      clearInterval(stepTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[99999] bg-[#07080c] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg space-y-6">
            {/* Terminal Window Box */}
            <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden shadow-2xl bg-black/60">
              {/* Header bar */}
              <div className="bg-white/5 border-b border-white/10 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                </div>
                <div className="text-[10px] font-mono tracking-widest text-secondary flex items-center gap-1">
                  <FiTerminal className="w-3.5 h-3.5 text-indigo-400" />
                  STATION_READY
                </div>
              </div>

              {/* Body */}
              <div className="p-6 font-mono text-[11px] sm:text-xs text-slate-300 space-y-2 leading-relaxed">
                {steps.slice(0, activeStep + 1).map((step, idx) => (
                  <div key={idx} className="flex items-start gap-1.5">
                    <span className="text-indigo-400 font-bold">$</span>
                    <span className={idx === activeStep ? 'text-indigo-300' : 'text-slate-500'}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Progress Bar */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono font-bold">
                <span className="text-secondary">ESTABLISHING CONNECTION</span>
                <span className="text-indigo-400">{progress}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5">
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full transition-all duration-75"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
