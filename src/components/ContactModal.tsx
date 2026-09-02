import React, { useState } from 'react';
import { X, Mail, Check, Copy, Send, Linkedin, Github, Twitter, MapPin } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 600);
  };

  return (
    <div
      id="contact-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#191919]/45 backdrop-blur-xs transition-all"
      onClick={onClose}
    >
      <div
        id="contact-modal-dialog"
        className="bg-[#ffffff] border border-[#e6e1da] rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-6 animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#cc6b49] uppercase tracking-wider">
              Get in Touch
            </span>
            <h3 className="font-serif-title text-2xl sm:text-3xl text-[#191919] font-medium">
              Start a Conversation
            </h3>
            <p className="text-xs sm:text-sm text-[#55524d]">
              Open for Data Science, ML Engineering, and Full-Stack development opportunities.
            </p>
          </div>
          <button
            id="contact-close-button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#55524d] hover:text-[#191919] hover:bg-[#f5f3ef] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Copy Email Card */}
        <div className="p-4 bg-[#fbf9f5] border border-[#e6e1da] rounded-xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 truncate">
            <div className="w-9 h-9 rounded-lg bg-[#ffffff] border border-[#e6e1da] flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4 text-[#cc6b49]" />
            </div>
            <div className="truncate">
              <p className="text-[11px] font-semibold text-[#747878] uppercase tracking-wider">
                Direct Email
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#191919] truncate">
                {portfolioConfig.email}
              </p>
            </div>
          </div>

          <button
            id="copy-email-btn"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 bg-[#ffffff] border border-[#c4c7c7] hover:border-[#191919] text-[#191919] text-xs font-semibold px-3 py-2 rounded-lg transition-colors cursor-pointer shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-semibold">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#55524d]" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Message Form or Success Feedback */}
        {submitted ? (
          <div className="p-6 bg-[#f5f3ef] rounded-xl text-center space-y-3 border border-[#e6e1da]">
            <div className="w-10 h-10 rounded-full bg-[#cc6b49]/10 text-[#cc6b49] flex items-center justify-center mx-auto">
              <Check className="w-5 h-5" />
            </div>
            <h4 className="font-serif-title text-xl text-[#191919] font-medium">
              Message Transmitted
            </h4>
            <p className="text-xs sm:text-sm text-[#444748] max-w-sm mx-auto">
              Thank you for reaching out. Gokulavasan will review your message and reply to your email address shortly.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-xs font-semibold text-[#cc6b49] hover:underline underline-offset-4 cursor-pointer pt-2"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#191919]">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Morgan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e6e1da] rounded-lg text-sm text-[#191919] focus:outline-none focus:border-[#cc6b49] transition-colors"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#191919]">Your Email</label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e6e1da] rounded-lg text-sm text-[#191919] focus:outline-none focus:border-[#cc6b49] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#191919]">Subject</label>
              <input
                type="text"
                required
                placeholder="Collaboration / Project / Full-time Role"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e6e1da] rounded-lg text-sm text-[#191919] focus:outline-none focus:border-[#cc6b49] transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#191919]">Message</label>
              <textarea
                required
                rows={4}
                placeholder="Describe your inquiry, project scope, or opportunity..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#fbf9f5] border border-[#e6e1da] rounded-lg text-sm text-[#191919] focus:outline-none focus:border-[#cc6b49] transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#cc6b49] hover:bg-[#bd5e3e] text-white font-semibold text-xs sm:text-[13px] py-3 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs disabled:opacity-75"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{loading ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        )}

        {/* Social Links Footer */}
        <div className="pt-4 border-t border-[#e6e1da] flex flex-wrap items-center justify-between gap-3 text-xs text-[#55524d]">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#cc6b49]" />
            <span>Coimbatore, Tamil Nadu, India</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={portfolioConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#191919] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={portfolioConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#191919] transition-colors"
            >
              GitHub
            </a>
            <a
              href={portfolioConfig.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#191919] transition-colors"
            >
              Twitter
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
