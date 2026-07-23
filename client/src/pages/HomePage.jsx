import React from 'react';
import { MainLayout } from '../layouts/MainLayout';
import { HeroSection } from '../components/modules/hero/HeroSection';
import { AboutSection } from '../components/modules/about/AboutSection';
import { ProjectsSection } from '../components/modules/projects/ProjectsSection';
import { SkillsSection } from '../components/modules/skills/SkillsSection';
import { ExperienceSection } from '../components/modules/experience/ExperienceSection';
import { ContactSection } from '../components/modules/contact/ContactSection';

export const HomePage = () => {
  return (
    <MainLayout>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <ContactSection />
    </MainLayout>
  );
};
