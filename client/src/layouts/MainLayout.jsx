import React from 'react';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { ProjectModal } from '../components/modules/projects/ProjectModal';
import { useLenis } from '../hooks/useLenis';
import { CustomCursor } from '../components/common/CustomCursor';

export const MainLayout = ({ children }) => {
  // Initialize Lenis Smooth Scroll Engine
  useLenis();

  return (
    <div className="min-h-screen flex flex-col relative bg-primary text-secondary selection:bg-indigo-500 selection:text-white">
      <div className="noise-overlay" />
      <CustomCursor />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <ProjectModal />
    </div>
  );
};
