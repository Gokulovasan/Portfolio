import React from 'react';
import { X, Home, BarChart3, TrendingUp, FolderGit2, GraduationCap, Mail, ExternalLink, FileText } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenContact: () => void;
}

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenContact,
}) => {
  if (!isOpen) return null;

  const navItems = [
    { id: 'hero-section', label: 'Overview', icon: Home },
    { id: 'performance-metrics-section', label: 'Performance Metrics', icon: BarChart3 },
    { id: 'experience-section', label: 'Experience & Impact', icon: TrendingUp },
    { id: 'projects-section', label: 'Featured Projects', icon: FolderGit2 },
    { id: 'education-skills-section', label: 'Academics & Skills', icon: GraduationCap },
  ];

  const handleItemClick = (sectionId: string) => {
    onNavigate(sectionId);
    onClose();
  };

  return (
    <div
      id="navigation-drawer-overlay"
      className="fixed inset-0 z-50 flex bg-[#191919]/40 backdrop-blur-xs transition-opacity"
      onClick={onClose}
    >
      <div
        id="navigation-drawer-panel"
        className="w-full max-w-xs sm:max-w-sm bg-[#fbf9f5] border-r border-[#e6e1da] h-full flex flex-col justify-between p-6 shadow-2xl transition-transform"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-6">
          {/* Drawer Top Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#e6e1da]">
            <div>
              <span className="font-serif-title text-xl text-[#191919] font-medium block">
                {portfolioConfig.name}
              </span>
              <span className="text-xs text-[#55524d]">
                CIT CSE · 2023-2027
              </span>
            </div>
            <button
              id="drawer-close-btn"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#55524d] hover:text-[#191919] hover:bg-[#eae8e4] transition-colors cursor-pointer"
              aria-label="Close navigation"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className="w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-left text-sm font-medium text-[#191919] hover:bg-[#eae8e4] active:bg-[#e4e2de] transition-colors cursor-pointer"
                >
                  <Icon className="w-4 h-4 text-[#cc6b49]" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <button
              onClick={() => {
                onClose();
                onOpenContact();
              }}
              className="w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-left text-sm font-medium text-[#cc6b49] hover:bg-[#eae8e4] transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#cc6b49]" />
              <span>Contact Gokulavasan</span>
            </button>
          </nav>
        </div>

        {/* Drawer Bottom Action Box */}
        <div className="pt-6 border-t border-[#e6e1da] space-y-3">
          <div className="p-3.5 bg-[#ffffff] border border-[#e6e1da] rounded-xl">
            <p className="text-xs font-semibold text-[#191919]">Status</p>
            <p className="text-xs text-[#55524d] mt-0.5">
              Seeking Data Science & Full-Stack roles
            </p>
          </div>

          <div className="flex gap-2">
            <a
              href={portfolioConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 text-center text-xs font-semibold bg-[#ffffff] border border-[#e6e1da] hover:bg-[#f5f3ef] rounded-lg transition-colors text-[#191919]"
            >
              GitHub
            </a>
            <a
              href={portfolioConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 text-center text-xs font-semibold bg-[#ffffff] border border-[#e6e1da] hover:bg-[#f5f3ef] rounded-lg transition-colors text-[#191919]"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
