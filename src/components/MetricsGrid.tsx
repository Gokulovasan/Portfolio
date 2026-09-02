import React from 'react';
import { BarChart3 } from 'lucide-react';
import { PerformanceMetric } from '../types';

interface MetricsGridProps {
  metrics: PerformanceMetric[];
  onSelectMetric: (metric: PerformanceMetric) => void;
}

export const MetricsGrid: React.FC<MetricsGridProps> = ({
  metrics,
  onSelectMetric,
}) => {
  return (
    <section id="performance-metrics-section" className="space-y-6 pt-6 sm:pt-8">
      {/* Section Title with Icon */}
      <h2
        id="metrics-section-title"
        className="font-serif-title text-2xl sm:text-[26px] text-[#191919] font-medium flex items-center gap-3"
      >
        <BarChart3 className="w-6 h-6 text-[#191919]" strokeWidth={2} />
        <span>Performance Metrics</span>
      </h2>

      {/* 4-Column / 2-Column Bento Grid matching layout */}
      <div
        id="metrics-cards-grid"
        className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
      >
        {metrics.map((item) => (
          <div
            key={item.id}
            id={`metric-card-${item.id}`}
            onClick={() => onSelectMetric(item)}
            className="card-editorial p-6 sm:p-7 flex flex-col items-center text-center justify-center space-y-1.5 cursor-pointer active:scale-98 group select-none relative"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectMetric(item);
              }
            }}
          >
            <span className="font-serif-title text-[28px] sm:text-[32px] text-[#191919] font-medium leading-tight group-hover:text-[#cc6b49] transition-colors">
              {item.name}
            </span>
            <span className="text-xs sm:text-[13px] font-semibold text-[#444748] tracking-wider uppercase">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
