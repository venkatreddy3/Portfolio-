import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiFileText, FiArrowUp } from 'react-icons/fi';
import { PROFILE } from '../../data/profile';

const DOCK_ITEMS = [
  { icon: <FiGithub className="w-5 h-5" />, label: 'GitHub', href: PROFILE.github },
  { icon: <FiLinkedin className="w-5 h-5" />, label: 'LinkedIn', href: PROFILE.linkedin },
  { icon: <FiMail className="w-5 h-5" />, label: 'Email', href: `mailto:${PROFILE.email}` },
  { icon: <FiFileText className="w-5 h-5" />, label: 'Resume', href: '#resume' },
];

export const SocialDock = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3">
      {/* Dynamic Floating Dock bar */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 260, damping: 20 }}
        className="glass-panel px-4 py-3 rounded-2xl flex items-center gap-4 border border-white/10 shadow-2xl"
      >
        {DOCK_ITEMS.map((item, index) => (
          <motion.a
            key={index}
            href={item.href}
            target={item.href.startsWith('http') ? '_blank' : '_self'}
            rel="noreferrer"
            aria-label={item.label}
            whileHover={{ scale: 1.2, y: -4 }}
            className="p-2 rounded-xl bg-white/5 hover:bg-indigo-500/10 text-secondary hover:text-indigo-400 border border-transparent hover:border-indigo-500/30 transition-colors"
          >
            {item.icon}
          </motion.a>
        ))}
      </motion.div>

      {/* Back to top dynamic button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.7 }}
        onClick={scrollToTop}
        aria-label="Back to Top"
        whileHover={{ scale: 1.15, y: -2 }}
        className="p-3.5 rounded-2xl glass-panel text-secondary hover:text-indigo-400 border border-white/10 hover:border-indigo-500/30 shadow-2xl focus:outline-none"
      >
        <FiArrowUp className="w-4 h-4" />
      </motion.button>
    </div>
  );
};
