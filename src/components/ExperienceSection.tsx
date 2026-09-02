import React, { useState } from 'react';
import { TrendingUp, ChevronDown, ChevronUp, CheckCircle } from 'lucide-react';
import { ExperienceItem } from '../types';

interface ExperienceSectionProps {
  experience: ExperienceItem;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experience }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="experience-section" className="space-y-6 pt-6 sm:pt-8">
      {/* Section Title with Icon */}
      <h2
        id="experience-section-title"
        className="font-serif-title text-2xl sm:text-[26px] text-[#191919] font-medium flex items-center gap-3"
      >
        <TrendingUp className="w-6 h-6 text-[#191919]" strokeWidth={2} />
        <span>Experience</span>
      </h2>

      {/* Experience Card */}
      <div
        id="experience-card-novi-tech"
        className="card-editorial p-6 sm:p-8 md:p-10 relative bg-[#ffffff] border border-[#e6e1da] rounded-2xl"
      >
        {/* Desktop Highlight Metric Pill floating on top edge */}
        <div
          id="experience-desktop-metric-badge"
          className="absolute -top-3.5 right-6 sm:right-8 bg-[#cc6b49] text-white text-xs font-semibold px-4 py-1.5 sm:py-2 rounded-lg shadow-sm hidden md:block tracking-wide"
        >
          {experience.impactBadge}
        </div>

        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
          {/* Left Column: Period & Company */}
          <div className="w-full md:w-1/4">
            <p className="text-xs sm:text-[13px] font-semibold text-[#444748] tracking-wider uppercase">
              {experience.period}
            </p>
            <h3 className="font-serif-title text-2xl sm:text-3xl text-[#191919] font-medium mt-1.5">
              {experience.company}
            </h3>
          </div>

          {/* Right Column: Role, Details & Impact */}
          <div className="w-full md:w-3/4 space-y-3.5 border-l-2 border-[#e4e2de] pl-5 sm:pl-6">
            <h4 className="font-serif-title text-xl sm:text-2xl text-[#191919] font-medium leading-snug">
              {experience.role}
            </h4>

            <p className="text-sm sm:text-base text-[#444748] leading-relaxed">
              {experience.summary}
            </p>

            {/* Mobile Highlight Badge */}
            <div
              id="experience-mobile-metric-badge"
              className="bg-[#f5f3ef] border border-[#c4c7c7] px-3.5 py-2 rounded-lg inline-block md:hidden mt-2"
            >
              <span className="text-xs font-semibold text-[#cc6b49]">
                Impact: {experience.impactBadge} User Engagement
              </span>
            </div>

            {/* Deep-Dive Expandable Details */}
            <div className="pt-2">
              <button
                id="toggle-experience-details-btn"
                onClick={() => setExpanded(!expanded)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#cc6b49] hover:underline underline-offset-4 cursor-pointer pt-1"
              >
                <span>{expanded ? 'Hide Engineering Breakdown' : 'View Engineering Highlights & Stack'}</span>
                {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>

              {expanded && (
                <div className="mt-4 space-y-4 pt-3 border-t border-[#e6e1da] animate-fadeIn">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#747878]">
                      Key Deliverables
                    </p>
                    <ul className="space-y-2 text-xs sm:text-sm text-[#444748]">
                      {experience.achievements.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#cc6b49] mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#747878] mb-2">
                      Technologies & Tools
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {experience.techStack.map((tech, idx) => (
                        <span
                          key={idx}
                          className="chip-tag text-xs font-medium text-[#191919] bg-[#f5f3ef] border border-[#e6e1da]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
