import React from 'react';
import { MainLayout } from '../layouts/MainLayout';
import { HeroSection } from '../components/modules/hero/HeroSection';
import { SpecialitiesSection } from '../components/modules/specialities/SpecialitiesSection';
import { ProjectsSection } from '../components/modules/projects/ProjectsSection';
import { AboutSection } from '../components/modules/about/AboutSection';
import { ExperienceSection } from '../components/modules/experience/ExperienceSection';
import { SkillsSection } from '../components/modules/skills/SkillsSection';
import { EducationSection } from '../components/modules/education/EducationSection';
import { CertificationsSection } from '../components/modules/certifications/CertificationsSection';
import { AchievementsSection } from '../components/modules/achievements/AchievementsSection';
import { ResumeSection } from '../components/modules/resume/ResumeSection';
import { ContactSection } from '../components/modules/contact/ContactSection';

export const HomePage = () => {
  return (
    <MainLayout>
      <HeroSection />
      <SpecialitiesSection />
      <ProjectsSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <CertificationsSection />
      <AchievementsSection />
      <ResumeSection />
      <ContactSection />
    </MainLayout>
  );
};

export default HomePage;
