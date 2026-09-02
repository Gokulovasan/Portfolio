import React, { useState } from 'react';
import { FolderGit2, ExternalLink, Github, Sparkles, Filter } from 'lucide-react';
import { ProjectItem } from '../types';
import { projectsData } from '../data/portfolioData';

interface ProjectsSectionProps {
  onOpenGithub: (url?: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenGithub }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'data-science' | 'full-stack' | 'systems'>('all');

  const filteredProjects = activeFilter === 'all'
    ? projectsData
    : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section id="projects-section" className="space-y-6 pt-6 sm:pt-8 scroll-mt-24">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2
          id="projects-section-title"
          className="font-serif-title text-2xl sm:text-[26px] text-[#191919] font-medium flex items-center gap-3"
        >
          <FolderGit2 className="w-6 h-6 text-[#191919]" strokeWidth={2} />
          <span>Featured Projects</span>
        </h2>

        {/* Category Filter Pills */}
        <div id="project-filter-pills" className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'data-science', label: 'Data Science & AI' },
            { id: 'full-stack', label: 'Full-Stack' },
            { id: 'systems', label: 'Systems & Compilers' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as any)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-[#191919] text-white'
                  : 'bg-[#f5f3ef] text-[#55524d] hover:text-[#191919] hover:bg-[#eae8e4]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            id={`project-card-${project.id}`}
            className="card-editorial p-6 sm:p-8 flex flex-col justify-between space-y-5 bg-[#ffffff] border border-[#e6e1da] rounded-2xl group"
          >
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[#cc6b49] uppercase tracking-wider">
                  {project.categoryLabel}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-[#f5f3ef] text-[#444748] px-2.5 py-1 rounded-md">
                  {project.impactMetric}
                </span>
              </div>

              <h3 className="font-serif-title text-xl sm:text-2xl text-[#191919] font-medium group-hover:text-[#cc6b49] transition-colors">
                {project.title}
              </h3>

              <p className="text-sm text-[#55524d] leading-relaxed">
                {project.description}
              </p>

              {/* Highlights */}
              <div className="space-y-1.5 pt-1">
                {project.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#444748]">
                    <span className="text-[#cc6b49] font-bold">▪</span>
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-3 border-t border-[#e6e1da]">
              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((t, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-medium bg-[#f5f3ef] text-[#191919] px-2.5 py-0.5 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#191919] hover:text-[#cc6b49] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Source Code</span>
                </a>
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#cc6b49] hover:underline underline-offset-4 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Preview</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
