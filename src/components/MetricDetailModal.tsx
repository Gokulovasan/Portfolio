import React from 'react';
import { X, ExternalLink, Award, CheckCircle2, TrendingUp, BarChart2 } from 'lucide-react';
import { PerformanceMetric } from '../types';

interface MetricDetailModalProps {
  metric: PerformanceMetric | null;
  onClose: () => void;
}

export const MetricDetailModal: React.FC<MetricDetailModalProps> = ({ metric, onClose }) => {
  if (!metric) return null;

  return (
    <div
      id="metric-detail-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#191919]/40 backdrop-blur-xs transition-opacity duration-200"
      onClick={onClose}
    >
      <div
        id="metric-detail-dialog"
        className="bg-[#ffffff] border border-[#e6e1da] rounded-2xl w-full max-w-lg overflow-hidden shadow-xl transform transition-all p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#cc6b49]">
                {metric.label} Verification
              </span>
              {metric.badge && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-[#f5f3ef] text-[#191919] px-2.5 py-0.5 rounded-full">
                  <Award className="w-3 h-3 text-[#cc6b49]" />
                  {metric.badge}
                </span>
              )}
            </div>
            <h3 className="font-serif-title text-3xl sm:text-4xl text-[#191919] font-medium">
              {metric.name}
            </h3>
          </div>
          <button
            id="metric-modal-close-button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#55524d] hover:text-[#191919] hover:bg-[#f5f3ef] transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Primary highlight summary */}
        <div className="p-4 bg-[#fbf9f5] border border-[#e6e1da] rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs text-[#55524d] font-medium">Status & Rating</p>
            <p className="font-serif-title text-2xl text-[#191919] font-semibold mt-0.5">
              {metric.value}
            </p>
          </div>
          <span className="text-xs font-semibold text-[#cc6b49] bg-[#ffffff] border border-[#e6e1da] px-3 py-1.5 rounded-lg shadow-2xs">
            {metric.highlight}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base text-[#444748] leading-relaxed">
          {metric.description}
        </p>

        {/* Breakdown Stats Grid */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          {metric.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-3 bg-[#ffffff] border border-[#e6e1da] rounded-xl flex flex-col justify-between"
            >
              <span className="text-xs text-[#747878] font-medium">{stat.label}</span>
              <span className="font-serif-title text-lg text-[#191919] font-medium mt-1">
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        {/* Footer actions */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <a
            id="metric-external-link"
            href={metric.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 bg-[#191919] text-[#ffffff] font-semibold text-xs sm:text-[13px] px-5 py-3 rounded-lg hover:bg-[#30312e] transition-colors"
          >
            <span>Visit {metric.name} Profile</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            onClick={onClose}
            className="inline-flex items-center justify-center border border-[#c4c7c7] text-[#191919] font-semibold text-xs sm:text-[13px] px-5 py-3 rounded-lg hover:bg-[#f5f3ef] transition-colors cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};
