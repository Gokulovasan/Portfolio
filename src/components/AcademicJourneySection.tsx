import React from 'react';
import { GraduationCap, Code2, BookOpen } from 'lucide-react';
import { educationData, technicalSkills } from '../data/portfolioData';

export const AcademicJourneySection: React.FC = () => {
  return (
    <section id="education-skills-section" className="space-y-6 pt-6 sm:pt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Education Box (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-serif-title text-2xl text-[#191919] font-medium flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-[#191919]" strokeWidth={2} />
            <span>Academic Rigor</span>
          </h2>

          <div className="card-editorial p-6 sm:p-7 bg-[#ffffff] border border-[#e6e1da] rounded-2xl space-y-4">
            <div>
              <span className="text-xs font-semibold text-[#cc6b49] uppercase tracking-wider">
                {educationData.period}
              </span>
              <h3 className="font-serif-title text-xl text-[#191919] font-medium mt-1">
                {educationData.institution}
              </h3>
              <p className="text-xs sm:text-sm text-[#55524d] mt-1">
                {educationData.degree}
              </p>
            </div>

            <div className="p-3.5 bg-[#fbf9f5] border border-[#e6e1da] rounded-xl flex items-center justify-between">
              <span className="text-xs font-semibold text-[#191919]">Cumulative GPA</span>
              <span className="font-serif-title text-base font-bold text-[#cc6b49]">
                {educationData.gpa}
              </span>
            </div>

            <div className="space-y-2 pt-1">
              <p className="text-xs font-semibold text-[#747878] uppercase tracking-wider">
                Specialized Coursework
              </p>
              <ul className="space-y-1.5 text-xs text-[#444748]">
                {educationData.focus.map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#cc6b49] shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Technical Proficiency Box (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-serif-title text-2xl text-[#191919] font-medium flex items-center gap-3">
            <Code2 className="w-6 h-6 text-[#191919]" strokeWidth={2} />
            <span>Technical Capabilities</span>
          </h2>

          <div className="card-editorial p-6 sm:p-7 bg-[#ffffff] border border-[#e6e1da] rounded-2xl space-y-5">
            {technicalSkills.map((group, idx) => (
              <div key={idx} className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#747878]">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item, itemIdx) => (
                    <span
                      key={itemIdx}
                      className="px-3 py-1 bg-[#f5f3ef] hover:bg-[#eae8e4] border border-[#e6e1da] rounded-lg text-xs font-medium text-[#191919] transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
