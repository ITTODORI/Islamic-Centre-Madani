import React from 'react';
import type { MetricItem } from './types';

interface MatricGridProps {
  metrics: MetricItem[];
}

const MetricBadge: React.FC<{ type: MetricItem['iconType'] }> = ({ type }) => {
  if (type === 'doc') {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#eceef2] bg-[#f8f9fb] text-[#374151]">
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6M8 13h8M8 17h5" />
        </svg>
      </div>
    );
  }
  if (type === 'check') {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#eceef2] bg-[#f8f9fb] text-[#111827]">
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
    );
  }
  if (type === 'stack') {
    return (
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
        <div className="h-11 w-14 translate-x-1 rounded-xl border border-[#e5e7eb] bg-[#f3f4f6]" />
        <div className="absolute right-1 h-11 w-12 rounded-xl border border-[#e5e7eb] bg-white shadow-2xs" />
      </div>
    );
  }
  return (
    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#eceef2] bg-[#f8f9fb] text-[#111827]">
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M8 13h8M8 17h6" />
      </svg>
      <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#3b82f6] ring-2 ring-white" />
    </div>
  );
};

export const MatricGrid: React.FC<MatricGridProps> = ({ metrics }) => (
  <section aria-label="Key Metrics" className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
    {metrics.map((metric) => (
      <div
        key={metric.id}
        className="flex items-center justify-between gap-3 rounded-2xl border border-[#eceef2] bg-[#fcfcfd] px-4 py-3.5 transition hover:border-[#dfe3ea]"
      >
        <div className="min-w-0">
          <p className="truncate text-[12px] font-medium text-[#6b7280]">{metric.label}</p>
          <p className="mt-1.5 text-[24px] font-semibold tracking-tight text-[#111827] tabular-nums">
            {metric.value}
          </p>
        </div>
        <MetricBadge type={metric.iconType} />
      </div>
    ))}
  </section>
);