import React, { useEffect, useRef, useState } from 'react';
import { RECENT_RUNS } from './data';

interface ReportPageProps {
  open: boolean;
  onClose: () => void;
}

type ReportType = 'Performance' | 'Agent activity' | 'Workflow runs';
type ReportPeriod = 'Last 7 days' | 'Last 30 days' | 'This quarter';

interface ReportItem {
  id: string;
  title: string;
  type: ReportType;
  period: ReportPeriod;
  generatedAt: string;
}

const INITIAL_REPORTS: ReportItem[] = [
  {
    id: 'report-1',
    title: 'Monthly performance overview',
    type: 'Performance',
    period: 'Last 30 days',
    generatedAt: 'Today',
  },
  {
    id: 'report-2',
    title: 'Agent activity summary',
    type: 'Agent activity',
    period: 'Last 7 days',
    generatedAt: 'Yesterday',
  },
  {
    id: 'report-3',
    title: 'Workflow execution report',
    type: 'Workflow runs',
    period: 'This quarter',
    generatedAt: 'Dec 18, 2026',
  },
];

const REPORT_TYPES: ReportType[] = ['Performance', 'Agent activity', 'Workflow runs'];
const REPORT_PERIODS: ReportPeriod[] = ['Last 7 days', 'Last 30 days', 'This quarter'];

const ReportPage: React.FC<ReportPageProps> = ({ open, onClose }) => {
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [formOpen, setFormOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<ReportType>('Performance');
  const [period, setPeriod] = useState<ReportPeriod>('Last 30 days');
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusableElements = () =>
      Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
    focusableElements()[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = focusableElements();
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) {
        event.preventDefault();
      } else if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };
  }, [onClose, open]);

  if (!open) return null;

  const createReport = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const now = new Date();
    setReports((current) => [
      {
        id: `report-${now.getTime()}`,
        title: title.trim(),
        type,
        period,
        generatedAt: now.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
      },
      ...current,
    ]);
    setTitle('');
    setFormOpen(false);
  };

  const downloadReport = (report: ReportItem) => {
    const rows = [
      ['Report', report.title],
      ['Type', report.type],
      ['Period', report.period],
      ['Generated', report.generatedAt],
      [],
      ['Workflow', 'Agent', 'Status', 'Time'],
      ...RECENT_RUNS.map(({ workflow, agent, status, time }) => [workflow, agent, status, time]),
    ];
    const csv = rows
      .map((row) => row.map((value) => `"${String(value ?? '').replaceAll('"', '""')}"`).join(','))
      .join('\n');
    const file = new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${report.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`;
    link.click();
    window.setTimeout(() => window.URL.revokeObjectURL(url), 0);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#111827]/45 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reports-dialog-title"
        className="max-h-[min(88vh,780px)] w-full max-w-[760px] overflow-y-auto rounded-2xl border border-[#eceef2] bg-white text-[#111827] shadow-[0_24px_80px_rgba(17,24,39,0.22)]"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#f0f1f3] bg-white/95 px-5 py-4 backdrop-blur sm:px-6">
          <div>
            <h2 id="reports-dialog-title" className="text-[18px] font-semibold tracking-[-0.02em]">
              Reports
            </h2>
            <p className="mt-1 text-[12px] leading-relaxed text-[#6b7280]">
              Create, review, and export reports from your workspace.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#6b7280] transition hover:bg-[#f3f4f6] hover:text-[#111827]"
            aria-label="Close reports dialog"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { label: 'Total reports', value: reports.length, hint: 'In your workspace' },
              { label: 'Report types', value: REPORT_TYPES.length, hint: 'Available to generate' },
              { label: 'Export format', value: 'CSV', hint: 'Ready to download' },
            ].map((metric) => (
              <div key={metric.label} className="rounded-xl border border-[#eceef2] bg-[#fcfcfd] p-3.5">
                <p className="text-[11px] font-medium text-[#6b7280]">{metric.label}</p>
                <p className="mt-1.5 text-[21px] font-semibold tracking-[-0.03em]">{metric.value}</p>
                <p className="mt-0.5 text-[10px] text-[#9ca3af]">{metric.hint}</p>
              </div>
            ))}
          </div>

          <section className="overflow-hidden rounded-xl border border-[#eceef2]">
            <div className="flex flex-col justify-between gap-3 border-b border-[#f0f1f3] px-4 py-3.5 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-[14px] font-semibold">Recent reports</h3>
                <p className="mt-1 text-[11px] text-[#6b7280]">Export a report or generate a new one.</p>
              </div>
              <button
                type="button"
                onClick={() => setFormOpen((current) => !current)}
                className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg bg-[#18181b] px-3 text-[11px] font-medium text-white transition hover:bg-[#27272a]"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 5v14m-7-7h14" />
                </svg>
                {formOpen ? 'Cancel' : 'Create report'}
              </button>
            </div>

            {formOpen && (
              <form onSubmit={createReport} className="grid gap-3 border-b border-[#f0f1f3] bg-[#fcfcfd] p-4 sm:grid-cols-2">
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-[11px] font-medium text-[#374151]">Report name</span>
                  <input
                    autoFocus
                    required
                    maxLength={80}
                    pattern=".*\S.*"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="e.g. Monthly team performance"
                    className="h-9 w-full rounded-lg border border-[#e5e7eb] bg-white px-3 text-[12px] text-[#111827] outline-none placeholder:text-[#9ca3af] focus:border-[#9ca3af] focus:ring-2 focus:ring-[#e5e7eb]"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-medium text-[#374151]">Report type</span>
                  <select
                    value={type}
                    onChange={(event) => setType(event.target.value as ReportType)}
                    className="h-9 w-full rounded-lg border border-[#e5e7eb] bg-white px-3 text-[12px] text-[#111827] outline-none focus:border-[#9ca3af]"
                  >
                    {REPORT_TYPES.map((reportType) => (
                      <option key={reportType} value={reportType}>{reportType}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-medium text-[#374151]">Time period</span>
                  <select
                    value={period}
                    onChange={(event) => setPeriod(event.target.value as ReportPeriod)}
                    className="h-9 w-full rounded-lg border border-[#e5e7eb] bg-white px-3 text-[12px] text-[#111827] outline-none focus:border-[#9ca3af]"
                  >
                    {REPORT_PERIODS.map((reportPeriod) => (
                      <option key={reportPeriod} value={reportPeriod}>{reportPeriod}</option>
                    ))}
                  </select>
                </label>
                <div className="flex justify-end sm:col-span-2">
                  <button
                    type="submit"
                    className="h-8 rounded-lg bg-[#18181b] px-3.5 text-[11px] font-medium text-white transition hover:bg-[#27272a]"
                  >
                    Generate report
                  </button>
                </div>
              </form>
            )}

            {reports.length > 0 ? (
              <div className="max-h-[300px] overflow-auto">
                <table className="w-full min-w-[580px] text-left">
                  <thead className="sticky top-0 bg-white">
                    <tr className="border-b border-[#f0f1f3] text-[10px] font-medium text-[#9ca3af]">
                      <th scope="col" className="px-4 py-2.5">Report name</th>
                      <th scope="col" className="px-3 py-2.5">Type</th>
                      <th scope="col" className="px-3 py-2.5">Period</th>
                      <th scope="col" className="px-4 py-2.5 text-right"> </th>
                    </tr>
                  </thead>
                  <tbody>
                    {reports.map((report) => (
                      <tr key={report.id} className="border-b border-[#f3f4f6] last:border-0">
                        <td className="px-4 py-3">
                          <span className="block text-[12px] font-medium text-[#111827]">{report.title}</span>
                          <span className="mt-0.5 block text-[10px] text-[#9ca3af]">{report.generatedAt}</span>
                        </td>
                        <td className="px-3 py-3 text-[11px] text-[#4b5563]">{report.type}</td>
                        <td className="px-3 py-3 text-[11px] text-[#4b5563]">{report.period}</td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => downloadReport(report)}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#e5e7eb] bg-white px-2 py-1.5 text-[10px] font-medium text-[#374151] transition hover:bg-[#f9fafb]"
                            aria-label={`Download ${report.title} as CSV`}
                          >
                            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                              <path d="M12 3v12m0 0l4-4m-4 4l-4-4M4 17v3h16v-3" />
                            </svg>
                            CSV
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="px-5 py-10 text-center">
                <p className="text-[12px] font-medium text-[#374151]">No reports yet</p>
                <p className="mt-1 text-[11px] text-[#9ca3af]">Create your first report to get started.</p>
              </div>
            )}
          </section>
        </div>
      </section>
    </div>
  );
};

export default ReportPage;
