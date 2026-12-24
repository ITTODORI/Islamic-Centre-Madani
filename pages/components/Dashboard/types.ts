export type NavId =
  | 'search'
  | 'dashboard'
  | 'analytics'
  | 'reports'
  | 'agents'
  | 'workflows'
  | 'article'
  | 'setting';

export type FolderId = 'social-media' | 'research' | 'product';

export type PeriodRange = 'Jan – Jun' | 'Jul – Dec';
export type RunStatus = 'Done' | 'Review' | 'Running';
export type MetricIconType = 'doc' | 'check' | 'stack' | 'badge';

export interface MetricItem {
  id: string;
  label: string;
  value: string;
  iconType: MetricIconType;
}

export interface ChartPoint {
  month: string;
  completed: number;
  agentRuns: number;
}

export interface RecentRunItem {
  id: string;
  workflow: string;
  agent: string;
  agentRole: 'researcher' | 'writer' | 'analyst' | 'support';
  status: RunStatus;
  time: string;
}

export interface ArticleCardItem {
  id: string;
  title: string;
  description: string;
  category: 'Sosial' | 'Pendidikan' | 'Dakwah' | 'Pemberdayaan';
}