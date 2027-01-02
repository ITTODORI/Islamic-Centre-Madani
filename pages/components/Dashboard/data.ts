import type {
  ArticleCardItem,
  ChartPoint,
  FolderId,
  MetricItem,
  NavId,
  PeriodRange,
  ProgramStatus,
  RecentProgramItem,
  RecentRunItem,
} from './types';

export const PRIMARY_NAV_ITEMS: { id: NavId; label: string; shortcut?: string }[] = [
  { id: 'search', label: 'Search', shortcut: '/' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'reports', label: 'Reports' },
];

export const SECONDARY_NAV_ITEMS: { id: NavId; label: string }[] = [
  { id: 'agents', label: 'Agents' },
  { id: 'workflows', label: 'Workflows' },
  { id: 'article', label: 'Article' },
  { id: 'setting', label: 'Setting' },
];

export const FOLDERS: { id: FolderId; label: string }[] = [
  { id: 'social-media', label: 'Social Media' },
  { id: 'research', label: 'Research' },
  { id: 'product', label: 'Product' },
];

export const METRICS: MetricItem[] = [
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

export const RECENT_PROGRAMS: RecentProgramItem[] = [
  { id: '1', program: 'Kajian Ahad Pagi', category: 'Dakwah & Kajian', status: 'Upcoming', dateTime: 'Jan 10, 2027 · 07:00 WIB', donationCollected: 0 },
  { id: '2', program: 'Kelas Tahsin Madani', category: 'Pendidikan', status: 'Open', dateTime: 'Jan 12, 2027 · 16:00 WIB', donationCollected: 2750000 },
  { id: '3', program: 'Paket Pangan Keluarga', category: 'Sosial', status: 'Ongoing', dateTime: 'Jan 15, 2027 · 09:00 WIB', donationCollected: 12850000 },
  { id: '4', program: 'Pendampingan UMKM', category: 'Pemberdayaan', status: 'Upcoming', dateTime: 'Jan 20, 2027 · 10:00 WIB', donationCollected: 5000000 },
  { id: '5', program: 'Santunan Anak Yatim', category: 'Sosial', status: 'Completed', dateTime: 'Dec 28, 2026 · 09:00 WIB', donationCollected: 18750000 },
];

export const PROGRAM_STATUS_LABELS: Record<ProgramStatus, string> = {
  Upcoming: 'Akan datang',
  Open: 'Pendaftaran',
  Ongoing: 'Berlangsung',
  Completed: 'Selesai',
};

export const INITIAL_ARTICLES: ArticleCardItem[] = [
  {
    id: 'program-sosial',
    title: 'Menguatkan Kepedulian Melalui Program Sosial',
    description: 'Kisah dan informasi seputar kepedulian kepada anak yatim dan masyarakat dhuafa.',
    category: 'Sosial',
  },
  {
    id: 'pendidikan-islam',
    title: 'Menumbuhkan Generasi Berlandaskan Pendidikan Islam',
    description: 'Informasi kegiatan pendidikan Islam dan pembinaan generasi Madani.',
    category: 'Pendidikan',
  },
  {
    id: 'dakwah-kajian',
    title: 'Menyemarakkan Dakwah dan Kajian di Tengah Umat',
    description: 'Liputan kajian dan kegiatan dakwah bersama masyarakat.',
    category: 'Dakwah',
  },
  {
    id: 'pemberdayaan-umat',
    title: 'Mendorong Kemandirian Melalui Pemberdayaan Umat',
    description: 'Cerita program dan inisiatif pemberdayaan masyarakat.',
    category: 'Pemberdayaan',
  },
];