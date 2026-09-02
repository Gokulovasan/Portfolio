import React from 'react';
import { portfolioConfig } from '../data/portfolioData';

interface HeroSectionProps {
  onViewProjects: () => void;
  onOpenGithub: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onViewProjects,
  onOpenGithub,
}) => {
  return (
    <section id="hero-section" className="space-y-6 sm:space-y-8 text-center pt-4 sm:pt-6">
      {/* Category Chip */}
      <div className="flex justify-center">
        <div
          id="hero-academic-chip"
          className="inline-block chip-tag text-xs sm:text-[13px] font-semibold text-[#444748] tracking-wider"
        >
          {portfolioConfig.badge}
        </div>
      </div>

      {/* Primary Display Headline */}
      <h1
        id="hero-headline"
        className="font-serif-title text-[38px] sm:text-5xl md:text-[56px] text-[#191919] max-w-2xl mx-auto leading-[1.14] font-semibold tracking-[-0.02em] px-2"
      >
        {portfolioConfig.headline}
      </h1>

      {/* Subtitle */}
      <p
        id="hero-subheading"
        className="text-base sm:text-lg text-[#444748] max-w-xl mx-auto font-normal leading-relaxed px-4"
      >
        {portfolioConfig.bio}
      </p>

      {/* Primary Action Buttons */}
      <div id="hero-actions" className="flex justify-center items-center gap-4 pt-2">
        <button
          id="hero-view-projects-button"
          onClick={onViewProjects}
          className="bg-[#cc6b49] text-white font-semibold text-xs sm:text-[13px] px-6 py-3 rounded-lg hover:opacity-90 active:scale-98 transition-all cursor-pointer shadow-xs"
        >
          View Projects
        </button>
        <button
          id="hero-github-button"
          onClick={onOpenGithub}
          className="bg-transparent border border-[#c4c7c7] text-[#191919] font-semibold text-xs sm:text-[13px] px-6 py-3 rounded-lg hover:bg-[#f5f3ef] active:scale-98 transition-all cursor-pointer"
        >
          GitHub
        </button>
      </div>
    </section>
  );
};
