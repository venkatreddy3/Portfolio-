import React, { useState, useEffect } from 'react';
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';
import { ThemeToggle } from './ThemeToggle';
import { useUIStore } from '../../store/useUIStore';
import { PROFILE } from '../../data/profile';

const NAV_LINKS = [
  { name: 'Specialities', href: '#specialities' },
  { name: 'Work', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useUIStore();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
      <div
        className={`max-w-6xl mx-auto pointer-events-auto rounded-2xl transition-all duration-300 border ${
          isScrolled
            ? 'surface-card shadow-xl backdrop-blur-xl px-4 sm:px-5 py-2.5'
            : 'border-transparent px-2 sm:px-3 py-2'
        }`}
        style={{
          backgroundColor: isScrolled
            ? 'color-mix(in srgb, var(--bg-elevated) 88%, transparent)'
            : 'transparent',
        }}
      >
        <div className="flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 group focus:outline-none">
            <span className="w-10 h-10 rounded-xl bg-[#141412] border border-[var(--border-strong)] flex items-center justify-center shrink-0 group-hover:rotate-[-6deg] group-hover:scale-105 transition-transform shadow-sm">
              {/* Straw Hat Jolly Roger (One Piece) */}
              <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
                {/* Crossed Bones */}
                <g stroke="#f4f1ea" strokeWidth="2.3" strokeLinecap="round">
                  <path d="M8 9L32 33M32 9L8 33" />
                  <circle cx="7.2" cy="8.2" r="1.4" fill="#f4f1ea" stroke="none" />
                  <circle cx="9.6" cy="7.2" r="1.4" fill="#f4f1ea" stroke="none" />
                  <circle cx="32.8" cy="8.2" r="1.4" fill="#f4f1ea" stroke="none" />
                  <circle cx="30.4" cy="7.2" r="1.4" fill="#f4f1ea" stroke="none" />
                  <circle cx="7.2" cy="33.8" r="1.4" fill="#f4f1ea" stroke="none" />
                  <circle cx="9.6" cy="34.8" r="1.4" fill="#f4f1ea" stroke="none" />
                  <circle cx="32.8" cy="33.8" r="1.4" fill="#f4f1ea" stroke="none" />
                  <circle cx="30.4" cy="34.8" r="1.4" fill="#f4f1ea" stroke="none" />
                </g>
                {/* Skull */}
                <circle cx="20" cy="22" r="7.2" fill="#f4f1ea" stroke="#141412" strokeWidth="1" />
                <rect x="16" y="26.5" width="8" height="4.2" rx="1.6" fill="#f4f1ea" stroke="#141412" strokeWidth="0.9" />
                <path d="M18.4 26.8v3.6M21.6 26.8v3.6" stroke="#141412" strokeWidth="0.9" />
                <circle cx="17.3" cy="22.3" r="1.8" fill="#141412" />
                <circle cx="22.7" cy="22.3" r="1.8" fill="#141412" />
                <path d="M20 24.4l-.8 1.2h1.6L20 24.4Z" fill="#141412" />
                {/* Straw Hat */}
                <path d="M12.5 16.5C13.2 11.2 16.2 9.2 20 9.2c3.8 0 6.8 2 7.5 7.3Z" fill="#f5c542" stroke="#141412" strokeWidth="1" />
                <path d="M12.7 15.2h14.6v2.1H12.7Z" fill="#ff5a36" />
                <path d="M8.5 17.4c3.6-1.4 7.5-2 11.5-2s7.9.6 11.5 2c.6.3.4 1.3-.3 1.3H8.8c-.7 0-.9-1-.3-1.3Z" fill="#f5c542" stroke="#141412" strokeWidth="0.9" />
              </svg>
            </span>
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm text-ink tracking-tight leading-none">
                {PROFILE.shortName}
              </span>
              <span className="text-[10px] font-mono-code text-subtle mt-1 tracking-wider">
                AI &amp; ML · ENGINEER
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-1 surface-card rounded-full px-2 py-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium text-muted hover:text-ink hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />

            <a
              href={PROFILE.resumeUrl}
              download="Venkatreddy_cv.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-signal transition-all"
            >
              <span>Resume</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={toggleMobileMenu}
              aria-label="Toggle Navigation Menu"
              className="md:hidden p-2 rounded-xl surface-card text-muted hover:text-ink focus:outline-none"
            >
              {isMobileMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-hairline space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMobileMenu}
                className="block px-3 py-2.5 rounded-xl text-sm font-medium text-muted hover:text-ink hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href={PROFILE.resumeUrl}
              download="Venkatreddy_cv.pdf"
              onClick={closeMobileMenu}
              className="mt-2 flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl text-sm font-semibold bg-signal"
            >
              <span>Download Resume (PDF)</span>
              <FiArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </header>
  );
};
