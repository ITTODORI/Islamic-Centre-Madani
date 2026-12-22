import React, { useEffect, useMemo, useRef, useState } from 'react';
import { withBasePath } from '../lib/site-path';
import { Agents } from './components/Dashboard/Agents';
import ArticlePage from './components/Dashboard/ArticlePage';
import { MatricGrid } from './components/Dashboard/MatricGrid';
import { RecentRun } from './components/Dashboard/RecentRuns';
import { SideBar } from './components/Dashboard/Sidebar';
import { TaskChart } from './components/Dashboard/TaskChart';
import { CHART_DATA, INITIAL_AGENTS, METRICS, RECENT_RUNS } from './components/Dashboard/data';
import type { AgentCardItem, NavId, PeriodRange } from './components/Dashboard/types';

const Dashboard: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<NavId>('dashboard');
  const [period, setPeriod] = useState<PeriodRange>('Jan – Jun');
  const [runsSearch, setRunsSearch] = useState('');
  const [agentSearch, setAgentSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showUpgrade, setShowUpgrade] = useState(true);
  const [agents, setAgents] = useState<AgentCardItem[]>(INITIAL_AGENTS);
  const [runningId, setRunningId] = useState<string | null>(null);
  const runResetTimerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (runResetTimerRef.current !== null) {
      window.clearTimeout(runResetTimerRef.current);
    }
  }, []);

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

  const filteredAgents = useMemo(() => {
    const q = agentSearch.trim().toLowerCase();
    return agents.filter(
      (a) =>
        (category === 'All' || a.category === category) &&
        (!q || a.name.toLowerCase().includes(q) || a.description.toLowerCase().includes(q))
    );
  }, [agents, category, agentSearch]);

  const handleRunAgent = (agent: AgentCardItem) => {
    setRunningId(agent.id);
    setAgents((prev) =>
      prev.map((item) => {
        if (item.id !== agent.id) return item;
        const count = parseInt(item.runsLabel.replace('+', ''), 10) || 0;
        return { ...item, runsLabel: `${count + 1}+` };
      })
    );
    if (runResetTimerRef.current !== null) {
      window.clearTimeout(runResetTimerRef.current);
    }
    runResetTimerRef.current = window.setTimeout(() => {
      setRunningId((curr) => (curr === agent.id ? null : curr));
      runResetTimerRef.current = null;
    }, 900);
  };

  const handleNewAgent = () => {
    setAgents((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        name: `Custom Agent #${prev.length + 1}`,
        description: 'Automates recurring workflows with custom rules',
        runsLabel: '1+',
        category: 'Analytics',
        iconType: 'chart',
      },
    ]);
  };

  return (
    <div className="min-h-screen w-full bg-[#f3f4f6] text-[#111827] antialiased lg:p-3">
      <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col lg:min-h-[calc(100vh-1.5rem)] lg:flex-row lg:rounded-2xl lg:border lg:border-[#e5e7eb] lg:bg-[#f8f9fa] lg:shadow-xs">
        <SideBar
          activeNav={activeNav}
          showUpgrade={showUpgrade}
          mobileOpen={mobileOpen}
          logoSrc={withBasePath('/src/Logo.svg')}
          onSelectNav={setActiveNav}
          onDismissUpgrade={() => setShowUpgrade(false)}
          onCloseMobile={() => setMobileOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col bg-white lg:my-1.5 lg:mr-1.5 lg:rounded-2xl lg:border lg:border-[#e5e7eb]">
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
                <svg className="h-3.5 w-3.5 text-[#6b7280]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                </svg>
                <span>{activeNav === 'Article' ? 'Article' : 'Dashboard'}</span>
              </div>
            </div>
            <span className="text-[11.5px] text-[#9ca3af]">Last updated 2 min ago</span>
          </header>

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
                      className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#e5e7eb] bg-white px-3.5 text-[13px] font-medium text-[#111827] transition hover:bg-[#f9fafb]"
                    >
                      <svg className="h-3.5 w-3.5 text-[#374151]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 15V3m0 0l-4 4m4-4l4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                      </svg>
                      <span>Export</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNewAgent}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#18181b] px-4 text-[13px] font-medium text-white shadow-xs transition hover:bg-[#27272a]"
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

                <Agents
                  agents={filteredAgents}
                  search={agentSearch}
                  category={category}
                  runningId={runningId}
                  onSearchChange={setAgentSearch}
                  onCategoryChange={setCategory}
                  onRunAgent={handleRunAgent}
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