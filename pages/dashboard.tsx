import React, { useMemo, useState } from 'react';
import { withBasePath } from '../lib/site-path';
import { Articles } from './components/Dashboard/Articles';
import ArticlePage from './components/Dashboard/ArticlePage';
import { MatricGrid } from './components/Dashboard/MatricGrid';
import { RecentRun } from './components/Dashboard/RecentRuns';
import { SideBar } from './components/Dashboard/Sidebar';
import { TaskChart } from './components/Dashboard/TaskChart';
import { CHART_DATA, INITIAL_ARTICLES, METRICS, RECENT_RUNS } from './components/Dashboard/data';
import type { NavId, PeriodRange } from './components/Dashboard/types';

const Dashboard: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<NavId>('dashboard');
  const [period, setPeriod] = useState<PeriodRange>('Jan – Jun');
  const [runsSearch, setRunsSearch] = useState('');
  const [articleSearch, setArticleSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showUpgrade, setShowUpgrade] = useState(true);

  const filteredRuns = useMemo(() => {
    const q = runsSearch.trim().toLowerCase();
    if (!q) return RECENT_RUNS;
    return RECENT_RUNS.filter(
      (r) =>
        r.workflow.toLowerCase().includes(q) ||
        r.agent.toLowerCase().includes(q) ||
        r.status.toLowerCase().includes(q)
    );
  }, [runsSearch]);

  const filteredArticles = useMemo(() => {
    const q = articleSearch.trim().toLowerCase();
    return INITIAL_ARTICLES.filter(
      (article) =>
        (category === 'All' || article.category === category) &&
        (!q ||
          article.title.toLowerCase().includes(q) ||
          article.description.toLowerCase().includes(q) ||
          article.category.toLowerCase().includes(q))
    );
  }, [category, articleSearch]);

  return (
    <div className="min-h-screen w-full bg-[#f3f4f6] text-[#111827] antialiased lg:p-3">
      <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col lg:min-h-[calc(100vh-1.5rem)] lg:flex-row">
        <SideBar
          activeNav={activeNav}
          showUpgrade={showUpgrade}
          mobileOpen={mobileOpen}
          logoSrc={withBasePath('/src/Logo.svg')}
          onSelectNav={setActiveNav}
          onDismissUpgrade={() => setShowUpgrade(false)}
          onCloseMobile={() => setMobileOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col rounded-none border-0 bg-white shadow-[0_3px_12px_rgba(17,24,39,0.08)] lg:my-1.5 lg:mr-1.5 lg:rounded-2xl lg:border lg:border-[#e5e7eb]">
          <header className="flex items-center justify-between gap-3 border-b border-[#f0f1f3] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e5e7eb] bg-white text-[#374151] hover:bg-[#f9fafb] lg:hidden"
                aria-label="Open menu"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              <div className="flex items-center gap-2 text-[13px] font-medium text-[#111827]">
                {activeNav === 'Article' ? (
                  <svg
                    className="h-3.5 w-3.5 text-[#6b7280]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    <path d="M8 7h8M8 11h8" />
                  </svg>
                ) : (
                  <svg
                    className="h-3.5 w-3.5 text-[#6b7280]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                  </svg>
                )}
                <span>{activeNav === 'Article' ? 'Article' : 'Dashboard'}</span>
              </div>
            </div>
            <span className="text-[11.5px] text-[#9ca3af]">Last updated 2 min ago</span>
          </header>

          {/* Content */}
          <main className="flex-1 px-4 py-5 sm:px-6 sm:py-6">
            {activeNav === 'Article' ? (
              <ArticlePage />
            ) : (
              <div className="space-y-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[#111827] sm:text-[26px]">
                    Welcome back, iMen!
                  </h1>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      className="inline-flex h-9 items-center gap-2 px-1.5 text-[13px] font-medium text-[#374151] transition hover:text-[#111827]"
                      onClick={() => {
                        const csv = [
                          ['Workflow', 'Agent', 'Status', 'Time'],
                          ...RECENT_RUNS.map(({ workflow, agent, status, time }) => [
                            workflow,
                            agent,
                            status,
                            time,
                          ]),
                        ]
                          .map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(','))
                          .join('\n');
                        const file = new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8;' });
                        const url = window.URL.createObjectURL(file);
                        const link = document.createElement('a');
                        link.href = url;
                        link.download = 'dashboard-export.csv';
                        link.click();
                        window.setTimeout(() => window.URL.revokeObjectURL(url), 0);
                      }}
                    >
                      <svg className="h-3.5 w-3.5 text-[#374151]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 15V3m0 0l-4 4m4-4l4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                      </svg>
                      <span>Export</span>
                    </button>

                    <button
                      type="button"
                      disabled
                      title="Fungsi ini belum tersedia"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#18181b] px-4 text-[13px] font-medium text-white shadow-[0_8px_20px_-4px_rgba(24,24,27,0.45),0_2px_6px_-1px_rgba(24,24,27,0.3),inset_0_1px_0_0_rgba(255,255,255,0.18)] transition hover:-translate-y-0.5 hover:bg-[#27272a] hover:shadow-[0_12px_24px_-4px_rgba(24,24,27,0.52),0_4px_10px_-2px_rgba(24,24,27,0.35),inset_0_1px_0_0_rgba(255,255,255,0.22)]"
                    >
                      <span className="text-[15px] leading-none">+</span>
                      <span>New agent</span>
                    </button>
                  </div>
                </div>

                <MatricGrid metrics={METRICS} />

                <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
                  <TaskChart data={CHART_DATA[period]} period={period} onPeriodChange={setPeriod} />
                  <RecentRun runs={filteredRuns} search={runsSearch} onSearchChange={setRunsSearch} />
                </section>

                <Articles
                  articles={filteredArticles}
                  search={articleSearch}
                  category={category}
                  onSearchChange={setArticleSearch}
                  onCategoryChange={setCategory}
                  onManageArticles={() => setActiveNav('Article')}
                />
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;