import React from 'react';
import { portfolioConfig } from '../data/portfolioData';

interface FooterProps {
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  return (
    <footer
      id="main-footer"
      className="w-full py-12 sm:py-16 mt-16 sm:mt-20 bg-[#f5f3ef] border-t border-[#e6e1da] px-5 sm:px-8"
    >
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Copyright notice with editorial typography */}
        <span
          id="footer-brand-copyright"
          className="font-serif-title text-xl sm:text-2xl text-[#191919] font-medium tracking-tight text-center md:text-left"
        >
          © 2024 {portfolioConfig.name}
        </span>

        {/* Links matching the exact styling with terracotta underline */}
        <div id="footer-nav-links" className="flex gap-6 flex-wrap justify-center items-center">
          <a
            id="footer-link-linkedin"
            href={portfolioConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm sm:text-base text-[#444748] hover:text-[#9a4526] transition-colors underline decoration-[#cc6b49] decoration-2 underline-offset-4"
          >
            LinkedIn
          </a>
          <a
            id="footer-link-github"
            href={portfolioConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm sm:text-base text-[#444748] hover:text-[#9a4526] transition-colors underline decoration-[#cc6b49] decoration-2 underline-offset-4"
          >
            GitHub
          </a>
          <a
            id="footer-link-twitter"
            href={portfolioConfig.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm sm:text-base text-[#444748] hover:text-[#9a4526] transition-colors underline decoration-[#cc6b49] decoration-2 underline-offset-4"
          >
            Twitter
          </a>
          <button
            id="footer-link-email"
            onClick={onOpenContact}
            className="text-sm sm:text-base text-[#444748] hover:text-[#9a4526] transition-colors underline decoration-[#cc6b49] decoration-2 underline-offset-4 cursor-pointer"
          >
            Email
          </button>
        </div>
      </div>
    </footer>
  );
};
