/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MetricsGrid } from './components/MetricsGrid';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AcademicJourneySection } from './components/AcademicJourneySection';
import { CertificationsSection } from './components/CertificationsSection';
import { Footer } from './components/Footer';
import { MetricDetailModal } from './components/MetricDetailModal';
import { ContactModal } from './components/ContactModal';
import { NavigationDrawer } from './components/NavigationDrawer';
import { performanceMetrics, experienceData, portfolioConfig } from './data/portfolioData';
import { PerformanceMetric } from './types';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState<PerformanceMetric | null>(null);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenGithub = (url?: string) => {
    window.open(url || portfolioConfig.github, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#fbf9f5] text-[#191919] flex flex-col justify-between selection:bg-[#cc6b49]/20 selection:text-[#191919]">
      {/* Top Sticky Header */}
      <Header
        onOpenMenu={() => setIsMenuOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
        onNavigateHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />

      {/* Main Container */}
      <main className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 py-8 sm:py-12 space-y-12 sm:space-y-16">
        {/* Hero Section */}
        <HeroSection
          onViewProjects={() => scrollToSection('projects-section')}
          onOpenGithub={() => handleOpenGithub()}
        />

        {/* Performance Metrics Bento Grid */}
        <MetricsGrid
          metrics={performanceMetrics}
          onSelectMetric={(metric) => setSelectedMetric(metric)}
        />

        {/* Experience Section */}
        <ExperienceSection experience={experienceData[0]} />

        {/* Featured Projects Section */}
        <ProjectsSection onOpenGithub={handleOpenGithub} />

        {/* Academic Journey & Skills Section */}
        <AcademicJourneySection />

        {/* Certifications Section */}
        <CertificationsSection />
      </main>

      {/* Footer */}
      <Footer onOpenContact={() => setIsContactOpen(true)} />

      {/* Interactive Modals & Drawers */}
      <MetricDetailModal
        metric={selectedMetric}
        onClose={() => setSelectedMetric(null)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <NavigationDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={scrollToSection}
        onOpenContact={() => setIsContactOpen(true)}
      />
    </div>
  );
}