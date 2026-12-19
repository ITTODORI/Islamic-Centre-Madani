export type NavId =
  | 'search'
  | 'reports'
  | 'runs'
  | 'dashboard'
  | 'analytics'
  | 'agents'
  | 'workflows'
  | 'models'
  | 'integrations'
  | 'settings';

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

export interface AgentCardItem {
  id: string;
  name: string;
  description: string;
  runsLabel: string;
  category: 'Research' | 'Content' | 'Analytics' | 'Support';
  iconType: 'search' | 'edit' | 'chart' | 'headset';
}