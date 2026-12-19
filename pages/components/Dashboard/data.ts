import type { AgentCardItem, ChartPoint, KpiMetric, NavId, PeriodRange, RecentRunItem } from './types';

export const NAV_ITEMS: { id: NavId; label: string; shortcut?: string }[] = [
  { id: 'search', label: 'Search', shortcut: '/' },
  { id: 'reports', label: 'Reports' },
  { id: 'runs', label: 'Runs' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'agents', label: 'Agents' },
  { id: 'workflows', label: 'Workflows' },
  { id: 'models', label: 'Models' },
  { id: 'integrations', label: 'Integrations' },
  { id: 'settings', label: 'Settings' },
];

export const FOLDERS = ['Research agents', 'Content workflows', 'Data pipelines'];

export const KPI_METRICS: KpiMetric[] = [
  { id: 'agents', label: 'Active agents', value: '24', iconType: 'doc' },
  { id: 'tasks', label: 'Tasks completed', value: '18.4K', iconType: 'check' },
  { id: 'workflows', label: 'Saved workflows', value: '312', iconType: 'stack' },
  { id: 'review', label: 'Needs review', value: '3', iconType: 'badge' },
];

export const CHART_DATA: Record<PeriodRange, ChartPoint[]> = {
  'Jan – Jun': [
    { month: 'Jan', completed: 200, agentRuns: 120 },
    { month: 'Feb', completed: 170, agentRuns: 155 },
    { month: 'Mar', completed: 215, agentRuns: 120 },
    { month: 'Apr', completed: 265, agentRuns: 165 },
    { month: 'May', completed: 190, agentRuns: 275 },
    { month: 'Jun', completed: 225, agentRuns: 210 },
  ],
  'Jul – Dec': [
    { month: 'Jul', completed: 230, agentRuns: 180 },
    { month: 'Aug', completed: 255, agentRuns: 205 },
    { month: 'Sep', completed: 240, agentRuns: 195 },
    { month: 'Oct', completed: 295, agentRuns: 240 },
    { month: 'Nov', completed: 310, agentRuns: 260 },
    { month: 'Dec', completed: 280, agentRuns: 245 },
  ],
};

export const RECENT_RUNS: RecentRunItem[] = [
  { id: '1', workflow: 'Market brief', agent: 'Researcher', agentRole: 'researcher', status: 'Done', time: '09:20' },
  { id: '2', workflow: 'Blog draft', agent: 'Writer', agentRole: 'writer', status: 'Review', time: '08:45' },
  { id: '3', workflow: 'Churn report', agent: 'Analyst', agentRole: 'analyst', status: 'Running', time: '08:10' },
  { id: '4', workflow: 'Ticket triage', agent: 'Support', agentRole: 'support', status: 'Done', time: '07:55' },
  { id: '5', workflow: 'SEO audit', agent: 'Researcher', agentRole: 'researcher', status: 'Done', time: '07:30' },
];

export const INITIAL_AGENTS: AgentCardItem[] = [
  { id: 'research-agent', name: 'Research Agent', description: 'Scans sources and writes a sourced brief', runsLabel: '240+', category: 'Research', iconType: 'search' },
  { id: 'content-writer', name: 'Content Writer', description: 'Drafts posts and emails in your voice', runsLabel: '50+', category: 'Content', iconType: 'edit' },
  { id: 'data-analyst', name: 'Data Analyst', description: 'Turns raw CSVs into clear reports', runsLabel: '89+', category: 'Analytics', iconType: 'chart' },
  { id: 'support-agent', name: 'Support Agent', description: 'Triages tickets and drafts replies', runsLabel: '350+', category: 'Support', iconType: 'headset' },
];
