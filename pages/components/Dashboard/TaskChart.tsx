import React from 'react';
import type { ChartPoint, PeriodRange } from './types';

interface TaskChartProps {
  data: ChartPoint[];
  period: PeriodRange;
  onPeriodChange: (period: PeriodRange) => void;
}

const SVG_W = 540;
const SVG_H = 210;
const PAD_L = 36;
const PAD_R = 14;
const PAD_T = 14;
const PAD_B = 26;
const MAX_Y = 400;

export const TaskChart: React.FC<TaskChartProps> = ({ data, period, onPeriodChange }) => {
  const plotW = SVG_W - PAD_L - PAD_R;
  const plotH = SVG_H - PAD_T - PAD_B;

  const getX = (i: number) => PAD_L + (i / Math.max(data.length - 1, 1)) * plotW;
  const getY = (v: number) => PAD_T + plotH - (Math.min(v, MAX_Y) / MAX_Y) * plotH;

  const completedPath = data
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(pt.completed).toFixed(1)}`)
    .join(' ');
  const runsPath = data
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(pt.agentRuns).toFixed(1)}`)
    .join(' ');
  const reverseRuns = data
    .slice()
    .reverse()
    .map((pt, idx) => {
      const orig = data.length - 1 - idx;
      return `L ${getX(orig).toFixed(1)} ${getY(pt.agentRuns).toFixed(1)}`;
    })
    .join(' ');
  const bandPath = `${completedPath} ${reverseRuns} Z`;

  return (
    <div className="rounded-2xl border border-[#eceef2] bg-white p-4 shadow-[0_3px_12px_rgba(17,24,39,0.08)] sm:p-5 xl:col-span-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-[15px] font-semibold text-[#111827]">Tasks over time</h2>
          <div className="mt-1.5 flex flex-wrap items-center gap-4 text-[11.5px] text-[#6b7280]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-[2px] w-3 bg-[#6b7280]" />
              Completed
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-[2px] w-3 border-t-2 border-dashed border-[#374151]" />
              Agent runs
            </span>
          </div>
        </div>

        <div className="relative">
          <select
            aria-label="Select time period"
            value={period}
            onChange={(e) => onPeriodChange(e.target.value as PeriodRange)}
            className="h-8 appearance-none rounded-lg border border-[#e5e7eb] bg-white pl-7 pr-7 text-[12px] font-medium text-[#374151] outline-none hover:bg-[#f9fafb]"
          >
            <option value="Jan – Jun">Jan – Jun</option>
            <option value="Jul – Dec">Jul – Dec</option>
          </select>
          <svg
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6b7280]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-[#9ca3af]">
            ⌄
          </span>
        </div>
      </div>

      <div className="mt-3 w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="h-52 w-full min-w-[360px] select-none"
          role="img"
          aria-label="Tasks over time chart"
        >
          <defs>
            <pattern
              id="diagonalHatch"
              width="7"
              height="7"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="0" x2="0" y2="7" stroke="#e5e7eb" strokeWidth="1.2" />
            </pattern>
          </defs>

          {[400, 300, 200, 100, 0].map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line x1={PAD_L} y1={y} x2={SVG_W - PAD_R} y2={y} stroke="#f1f3f5" strokeWidth="1" />
                <text x={PAD_L - 8} y={y + 3.5} textAnchor="end" className="fill-[#9ca3af] text-[10px]">
                  {tick}
                </text>
              </g>
            );
          })}

          <path d={bandPath} fill="url(#diagonalHatch)" opacity="0.85" />
          <path d={completedPath} fill="none" stroke="#6b7280" strokeWidth="1.6" />
          <path d={runsPath} fill="none" stroke="#111827" strokeWidth="1.8" strokeDasharray="3.5 3.5" />

          {data.map((pt, i) => (
            <text key={pt.month} x={getX(i)} y={SVG_H - 6} textAnchor="middle" className="fill-[#9ca3af] text-[10px]">
              {pt.month}
            </text>
          ))}
        </svg>
      </div>
    </div>
  );
};
