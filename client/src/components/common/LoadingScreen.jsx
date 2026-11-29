import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTerminal } from 'react-icons/fi';

const LOADING_STEPS = [
  'Initializing portfolio runtime...',
  'Loading projects & data pipelines...',
  'Mounting interactive workspace...',
  'Compiling UI components...',
  'Ready. Welcome.',
];

export const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          setTimeout(() => {
            setIsVisible(false);
            if (onComplete) onComplete();
          }, 350);
          return 100;
        }
        return prev + 1;
      });
    }, 14);

    const stepTimer = setInterval(() => {
      setActiveStep((prev) => (prev < LOADING_STEPS.length - 1 ? prev + 1 : prev));
    }, 320);

    return () => {
      clearInterval(progressTimer);
      clearInterval(stepTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="fixed inset-0 z-[99999] bg-[#0d0d0c] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg space-y-5">
            <div className="rounded-2xl border border-[#272723] overflow-hidden shadow-2xl bg-[#151513]">
              <div className="bg-[#1d1d1a] border-b border-[#272723] px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5a36]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#c8f169]"></span>
                </div>
                <div className="text-[10px] font-mono tracking-widest text-[#a8a397] flex items-center gap-1.5">
                  <FiTerminal className="w-3.5 h-3.5 text-[#ff5a36]" />
                  VENKAT_OS // BOOT
                </div>
              </div>

              <div className="p-6 font-mono text-[11px] sm:text-xs text-[#f4f1ea] space-y-2 leading-relaxed">
                {LOADING_STEPS.slice(0, activeStep + 1).map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <span className="text-[#ff5a36] font-bold">$</span>
                    <span className={idx === activeStep ? 'text-[#c8f169]' : 'text-[#757065]'}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono font-semibold">
                <span className="text-[#a8a397]">BOOTING INTERFACE</span>
                <span className="text-[#c8f169]">{progress}%</span>
              </div>
              <div className="h-2 w-full bg-[#1d1d1a] rounded-full overflow-hidden border border-[#272723]">
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full bg-[#ff5a36] rounded-full transition-all duration-75"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
