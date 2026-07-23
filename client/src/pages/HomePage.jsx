import React from 'react';
import { MainLayout } from '../layouts/MainLayout';
import { HeroSection } from '../components/modules/hero/HeroSection';
import { AboutSection } from '../components/modules/about/AboutSection';
import { StatsWidgets } from '../components/common/StatsWidgets';
import { ProjectsSection } from '../components/modules/projects/ProjectsSection';
import { SkillsSection } from '../components/modules/skills/SkillsSection';
import { ExperienceSection } from '../components/modules/experience/ExperienceSection';
import { EducationSection } from '../components/modules/education/EducationSection';
import { CertificationsSection } from '../components/modules/certifications/CertificationsSection';
import { AchievementsSection } from '../components/modules/achievements/AchievementsSection';
import { BlogsSection } from '../components/modules/blogs/BlogsSection';
import { ServicesSection } from '../components/modules/services/ServicesSection';
import { TestimonialsSection } from '../components/modules/testimonials/TestimonialsSection';
import { ResumeSection } from '../components/modules/resume/ResumeSection';
import { ContactSection } from '../components/modules/contact/ContactSection';

export const HomePage = () => {
  return (
    <MainLayout>
      <HeroSection />
      <AboutSection />
      <StatsWidgets />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <CertificationsSection />
      <AchievementsSection />
      <BlogsSection />
      <ServicesSection />
      <TestimonialsSection />
      <ResumeSection />
      <ContactSection />
    </MainLayout>
  );
};
export default HomePage;
