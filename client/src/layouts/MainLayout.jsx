import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { ProjectModal } from '../components/modules/projects/ProjectModal';
import { useLenis } from '../hooks/useLenis';
import { CustomCursor } from '../components/common/CustomCursor';
import { AnimatedBackground } from '../components/common/AnimatedBackground';
import { SocialDock } from '../components/common/SocialDock';
import { LoadingScreen } from '../components/common/LoadingScreen';

export const MainLayout = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Initialize Lenis Smooth Scroll Engine
  useLenis();

  useEffect(() => {
    // Check session storage to avoid repeating loaders on simple transitions
    const hasLoaded = sessionStorage.getItem('portfolio_loaded');
    if (hasLoaded) {
      setLoading(false);
    }

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLoadingComplete = () => {
    setLoading(false);
    sessionStorage.setItem('portfolio_loaded', 'true');
  };

  return (
    <>
      {loading ? (
        <LoadingScreen onComplete={handleLoadingComplete} />
      ) : (
        <div className="min-h-screen flex flex-col relative bg-primary text-secondary selection:bg-indigo-500 selection:text-white">
          {/* Scroll Progress Bar */}
          <div
            className="fixed top-0 left-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 z-50 transition-all duration-75"
            style={{ width: `${scrollProgress}%` }}
          />

          <div className="noise-overlay" />
          <CustomCursor />
          <AnimatedBackground />

          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />

          <SocialDock />
          <ProjectModal />
        </div>
      )}
    </>
  );
};
export default MainLayout;
