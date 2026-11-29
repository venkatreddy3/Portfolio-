import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { BackgroundLayer } from '../components/common/BackgroundLayer';
import { ProjectModal } from '../components/modules/projects/ProjectModal';
import { useLenis } from '../hooks/useLenis';
import { LoadingScreen } from '../components/common/LoadingScreen';

export const MainLayout = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  useLenis();

  useEffect(() => {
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
        <div className="min-h-screen flex flex-col relative isolate surface-bg text-muted">
          <BackgroundLayer />

          {/* Thin Reading Progress Bar */}
          <div
            className="fixed top-0 left-0 h-[3px] z-50 transition-all duration-75"
            style={{ width: `${scrollProgress}%`, backgroundColor: 'var(--accent)' }}
          />

          <div className="relative z-10 flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>

          <ProjectModal />
        </div>
      )}
    </>
  );
};

export default MainLayout;
