import React from 'react';
import { Menu } from 'lucide-react';

interface HeaderProps {
  onOpenMenu: () => void;
  onOpenContact: () => void;
  onNavigateHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenMenu,
  onOpenContact,
  onNavigateHome,
}) => {
  return (
    <header
      id="top-header"
      className="w-full sticky top-0 z-40 bg-[#fbf9f5]/95 backdrop-blur-xs border-b border-[#e6e1da]"
    >
      <div className="flex justify-between items-center px-5 sm:px-8 py-4 max-w-[1280px] mx-auto">
        {/* Left: Hamburger & Brand */}
        <div className="flex items-center gap-3">
          <button
            id="header-menu-button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="p-1.5 -ml-1.5 rounded-lg text-[#191919] hover:bg-[#f5f3ef] transition-colors cursor-pointer active:scale-95"
          >
            <Menu className="w-5 h-5 text-[#191919]" strokeWidth={2.2} />
          </button>
          <button
            id="header-brand-link"
            onClick={onNavigateHome}
            className="font-serif-title text-xl sm:text-2xl text-[#191919] font-medium tracking-tight hover:opacity-85 transition-opacity text-left cursor-pointer"
          >
            gokulavasan.dev
          </button>
        </div>

        {/* Right: Contact Button */}
        <div>
          <button
            id="header-contact-button"
            onClick={onOpenContact}
            className="bg-[#eae8e4] hover:bg-[#e4e2de] active:scale-95 text-[#1b1c1a] font-semibold text-xs sm:text-[13px] px-4 py-2 rounded-lg transition-colors cursor-pointer"
          >
            Contact
          </button>
        </div>
      </div>
    </header>
  );
};
