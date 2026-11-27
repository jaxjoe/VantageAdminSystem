export type ScopeTab = 'my_performance' | 'my_team' | 'upper_leaders';
export type TimeframeKey = '4W' | '8W' | '12W';
export type ComparisonMode = 'prior' | 'prior_year' | 'team_avg' | 'none';
export type TrendMetric = 'customers' | 'mgi' | 'efficiency';
export type LeaderTier = 'EMERALD' | 'PLATINUM' | 'EAGLE';

export type NavSectionId =
  | 'overview'
  | 'pulse'
  | 'reports'
  | 'my-team'
  | 'leaderboard'
  | 'recruiting'
  | 'funnel'
  | 'sources'
  | 'efficiency'
  | 'org-tree'
  | 'legs'
  | 'territory';

export interface KpiMetric {
  id: string;
  label: string;
  value: string;
  rawValue: number;
  delta: string;
  isPositive: boolean;
  priorLabel: string;
  subDetail: string;
}

export interface TrendPoint {
  week: string;
  customers: number;
  priorCustomers: number;
  mgi: number;
  priorMgi: number;
  efficiency: number;
  priorEfficiency: number;
  conversionRate: number;
}

export interface PipelineStage {
  id: string;
  label: string;
  description: string;
  count: number;
  stepRate?: string;
  overallRate: string;
  barWidthPct: number;
  accentHex: string;
}

export interface MessageSourceItem {
  id: string;
  source: string;
  percentage: number;
  count: number;
  delta: string;
  colorClass: string;
  hex: string;
}

export interface TeamMemberRow {
  id: string;
  name: string;
  initials: string;
  role: string;
  tier: LeaderTier;
  leg: string;
  mg1: number;
  customers: number;
  share: number;
  eff: number;
  moment: number;
  weeks: number;
  activeSubs: number;
  positiveMessages: number;
  reportingCompliance: number;
  weeklySeries: { week: string; mg1: number; customers: number; eff: number }[];
}

export interface NetworkLegSummary {
  id: string;
  legName: string;
  leadName: string;
  tier: LeaderTier;
  members: number;
  activeSubs: number;
  mg1: number;
  customers: number;
  eff: number;
  share: number;
  moment: number;
}

export interface DashboardDataset {
  kpis: KpiMetric[];
  trend: TrendPoint[];
  pipeline: PipelineStage[];
  sources: MessageSourceItem[];
  team: TeamMemberRow[];
  legs: NetworkLegSummary[];
}

const BASE_TEAM_MEMBERS: Omit<TeamMemberRow, 'weeklySeries'>[] = [
  {
    id: 'ldr-01',
    name: 'Elena Rostova',
    initials: 'ER',
    role: 'Executive Leg Director',
    tier: 'EMERALD',
    leg: 'Leg A · North',
    mg1: 248,
    customers: 36,
    share: 24.8,
    eff: 34.62,
    moment: 14.2,
    weeks: 24,
    activeSubs: 432,
    positiveMessages: 814,
    reportingCompliance: 99.2,
  },
  {
    id: 'ldr-02',
    name: 'Marcus Vance',
    initials: 'MV',
    role: 'Senior Territory Lead',
    tier: 'EMERALD',
    leg: 'Leg B · Pacific',
    mg1: 196,
    customers: 27,
    share: 19.6,
    eff: 32.18,
    moment: 9.8,
    weeks: 22,
    activeSubs: 348,
    positiveMessages: 652,
    reportingCompliance: 98.4,
  },
  {
    id: 'ldr-03',
    name: 'Claire Lin',
    initials: 'CL',
    role: 'Regional Growth Lead',
    tier: 'PLATINUM',
    leg: 'Leg C · Central',
    mg1: 164,
    customers: 21,
    share: 16.4,
    eff: 30.85,
    moment: 7.4,
    weeks: 19,
    activeSubs: 289,
    positiveMessages: 541,
    reportingCompliance: 97.6,
  },
  {
    id: 'ldr-04',
    name: 'Devon Brooks',
    initials: 'DB',
    role: 'Division Coordinator',
    tier: 'PLATINUM',
    leg: 'Leg A · North',
    mg1: 132,
    customers: 17,
    share: 13.2,
    eff: 29.4,
    moment: 4.1,
    weeks: 16,
    activeSubs: 241,
    positiveMessages: 428,
    reportingCompliance: 96.5,
  },
  {
    id: 'ldr-05',
    name: 'Nadia Al-Mansoor',
    initials: 'NA',
    role: 'Senior Field Partner',
    tier: 'PLATINUM',
    leg: 'Leg D · Atlantic',
    mg1: 108,
    customers: 13,
    share: 10.8,
    eff: 28.15,
    moment: -1.8,
    weeks: 14,
    activeSubs: 194,
    positiveMessages: 356,
    reportingCompliance: 95.1,
  },
  {
    id: 'ldr-06',
    name: 'Julian Mercer',
    initials: 'JM',
    role: 'Team Builder',
    tier: 'EAGLE',
    leg: 'Leg B · Pacific',
    mg1: 68,
    customers: 7,
    share: 6.8,
    eff: 26.9,
    moment: 6.3,
    weeks: 12,
    activeSubs: 118,
    positiveMessages: 224,
    reportingCompliance: 94.8,
  },
  {
    id: 'ldr-07',
    name: 'Sora Takahashi',
    initials: 'ST',
    role: 'District Specialist',
    tier: 'EAGLE',
    leg: 'Leg E · Metro',
    mg1: 52,
    customers: 5,
    share: 5.2,
    eff: 25.44,
    moment: 2.9,
    weeks: 11,
    activeSubs: 82,
    positiveMessages: 168,
    reportingCompliance: 93.4,
  },
  {
    id: 'ldr-08',
    name: 'Lucas Meyer',
    initials: 'LM',
    role: 'Associate Lead',
    tier: 'EAGLE',
    leg: 'Leg C · Central',
    mg1: 34,
    customers: 2,
    share: 3.4,
    eff: 22.8,
    moment: -3.2,
    weeks: 8,
    activeSubs: 47,
    positiveMessages: 94,
    reportingCompliance: 91.0,
  },
];

const WEEK_LABELS_12 = [
  'W01',
  'W02',
  'W03',
  'W04',
  'W05',
  'W06',
  'W07',
  'W08',
  'W09',
  'W10',
  'W11',
  'W12',
];

const BASE_TREND_12W: TrendPoint[] = [
  { week: 'W01', customers: 24, priorCustomers: 21, mgi: 210, priorMgi: 194, efficiency: 27.1, priorEfficiency: 25.8, conversionRate: 11.4 },
  { week: 'W02', customers: 27, priorCustomers: 23, mgi: 228, priorMgi: 204, efficiency: 27.9, priorEfficiency: 26.2, conversionRate: 11.8 },
  { week: 'W03', customers: 25, priorCustomers: 24, mgi: 219, priorMgi: 211, efficiency: 28.4, priorEfficiency: 26.7, conversionRate: 11.4 },
  { week: 'W04', customers: 30, priorCustomers: 25, mgi: 236, priorMgi: 218, efficiency: 28.9, priorEfficiency: 27.1, conversionRate: 12.7 },
  { week: 'W05', customers: 28, priorCustomers: 26, mgi: 231, priorMgi: 220, efficiency: 29.2, priorEfficiency: 27.5, conversionRate: 12.1 },
  { week: 'W06', customers: 31, priorCustomers: 27, mgi: 244, priorMgi: 225, efficiency: 29.6, priorEfficiency: 27.9, conversionRate: 12.7 },
  { week: 'W07', customers: 29, priorCustomers: 28, mgi: 239, priorMgi: 229, efficiency: 29.4, priorEfficiency: 28.0, conversionRate: 12.1 },
  { week: 'W08', customers: 33, priorCustomers: 29, mgi: 252, priorMgi: 232, efficiency: 30.1, priorEfficiency: 28.3, conversionRate: 13.1 },
  { week: 'W09', customers: 29, priorCustomers: 26, mgi: 238, priorMgi: 219, efficiency: 29.85, priorEfficiency: 28.1, conversionRate: 12.2 },
  { week: 'W10', customers: 31, priorCustomers: 28, mgi: 246, priorMgi: 227, efficiency: 30.24, priorEfficiency: 28.35, conversionRate: 12.6 },
  { week: 'W11', customers: 33, priorCustomers: 29, mgi: 254, priorMgi: 233, efficiency: 30.78, priorEfficiency: 28.52, conversionRate: 13.0 },
  { week: 'W12', customers: 35, priorCustomers: 31, mgi: 264, priorMgi: 241, efficiency: 31.45, priorEfficiency: 28.8, conversionRate: 13.3 },
];

const SCOPE_MULTIPLIERS: Record<ScopeTab, number> = {
  my_team: 1,
  my_performance: 0.24,
  upper_leaders: 1.85,
};

const TIMEFRAME_MULTIPLIERS: Record<TimeframeKey, number> = {
  '4W': 1,
  '8W': 1.94,
  '12W': 2.86,
};

function formatNumber(n: number): string {
  return Math.round(n).toLocaleString('en-US');
}

function getComparisonSuffix(mode: ComparisonMode): string {
  switch (mode) {
    case 'prior':
      return 'vs prior period';
    case 'prior_year':
      return 'vs prior year';
    case 'team_avg':
      return 'vs org average';
    case 'none':
      return 'baseline snapshot';
  }
}

function getComparisonDeltaAdjust(mode: ComparisonMode): number {
  switch (mode) {
    case 'prior':
      return 1;
    case 'prior_year':
      return 1.45;
    case 'team_avg':
      return 0.72;
    case 'none':
      return 0;
  }
}

export function getDashboardData(
  scope: ScopeTab,
  timeframe: TimeframeKey,
  comparison: ComparisonMode
): DashboardDataset {
  const sMul = SCOPE_MULTIPLIERS[scope];
  const tMul = TIMEFRAME_MULTIPLIERS[timeframe];
  const compAdj = getComparisonDeltaAdjust(comparison);
  const compSuffix = getComparisonSuffix(comparison);

  // Exact base numbers when scope === 'my_team' && timeframe === '4W'
  const activeSubs = Math.round(1751 * sMul * (timeframe === '4W' ? 1 : timeframe === '8W' ? 1.06 : 1.12));
  const newCustomers = Math.round(128 * sMul * tMul);
  const mg1 = Math.round(1002 * sMul * tMul);
  const qualifiedConv = Math.round(360 * sMul * tMul);
  const effBase =
    scope === 'my_team'
      ? 30.58
      : scope === 'my_performance'
      ? 34.12
      : 28.94;
  const effAdj =
    timeframe === '4W' ? effBase : timeframe === '8W' ? effBase - 0.42 : effBase - 0.91;
  const efficiencyPct = Number(effAdj.toFixed(2));
  const positiveMessages = Math.round(3277 * sMul * tMul);
  const reportingCount = Math.round(1751 * sMul * (timeframe === '4W' ? 1 : timeframe === '8W' ? 1.05 : 1.1));

  const formatDelta = (baseDelta: number, suffix = '%') => {
    if (comparison === 'none') return '0.0' + suffix;
    const val = baseDelta * compAdj * (scope === 'my_performance' ? 1.18 : scope === 'upper_leaders' ? 0.85 : 1);
    const sign = val >= 0 ? '+' : '';
    return `${sign}${val.toFixed(1)}${suffix}`;
  };

  const kpis: KpiMetric[] = [
    {
      id: 'active_subs',
      label: 'Active subs',
      value: formatNumber(activeSubs),
      rawValue: activeSubs,
      delta: comparison === 'none' ? 'Flat' : formatDelta(6.4),
      isPositive: true,
      priorLabel: comparison === 'none' ? 'Current active base' : `${formatNumber(activeSubs * 0.94)} ${compSuffix}`,
      subDetail: '98.4% retention',
    },
    {
      id: 'new_customers',
      label: 'New Customers',
      value: formatNumber(newCustomers),
      rawValue: newCustomers,
      delta: comparison === 'none' ? 'Flat' : formatDelta(12.3),
      isPositive: true,
      priorLabel: comparison === 'none' ? 'Closed accounts' : `${formatNumber(newCustomers * 0.89)} ${compSuffix}`,
      subDetail: `${((newCustomers / mg1) * 100).toFixed(1)}% of MG1`,
    },
    {
      id: 'mg1',
      label: 'MG1',
      value: formatNumber(mg1),
      rawValue: mg1,
      delta: comparison === 'none' ? 'Flat' : formatDelta(8.9),
      isPositive: true,
      priorLabel: comparison === 'none' ? 'Initial touches' : `${formatNumber(mg1 * 0.918)} ${compSuffix}`,
      subDetail: `${formatNumber(mg1 / (timeframe === '4W' ? 4 : timeframe === '8W' ? 8 : 12))} / wk avg`,
    },
    {
      id: 'efficiency',
      label: 'Efficiency',
      value: `${efficiencyPct.toFixed(2)}%`,
      rawValue: efficiencyPct,
      delta: comparison === 'none' ? 'Flat' : formatDelta(2.14, ' pts'),
      isPositive: true,
      priorLabel: comparison === 'none' ? 'Conversion yield' : `${(efficiencyPct - 2.14 * compAdj).toFixed(2)}% ${compSuffix}`,
      subDetail: 'Target 29.00%',
    },
    {
      id: 'positive_messages',
      label: 'Positive messages',
      value: formatNumber(positiveMessages),
      rawValue: positiveMessages,
      delta: comparison === 'none' ? 'Flat' : formatDelta(14.8),
      isPositive: true,
      priorLabel: comparison === 'none' ? 'Verified replies' : `${formatNumber(positiveMessages * 0.871)} ${compSuffix}`,
      subDetail: `${(positiveMessages / mg1).toFixed(2)}x per MG1`,
    },
    {
      id: 'reporting_rate',
      label: 'Reporting rate',
      value: formatNumber(reportingCount),
      rawValue: reportingCount,
      delta: comparison === 'none' ? 'Flat' : formatDelta(4.2),
      isPositive: true,
      priorLabel: comparison === 'none' ? 'Submitted logs' : `${formatNumber(reportingCount * 0.96)} ${compSuffix}`,
      subDetail: '96.8% on-time',
    },
  ];

  // Trend series slice
  const sliceCount = timeframe === '4W' ? 4 : timeframe === '8W' ? 8 : 12;
  const slicedTrend = BASE_TREND_12W.slice(12 - sliceCount).map((pt, idx) => {
    const cScale = sMul;
    const weekLabel = timeframe === '4W' ? `Week ${idx + 1}` : pt.week;
    const cust = Math.max(2, Math.round(pt.customers * cScale));
    const priorCust = Math.max(1, Math.round(pt.priorCustomers * cScale * (comparison === 'prior_year' ? 0.92 : 1)));
    const mgiVal = Math.max(12, Math.round(pt.mgi * cScale));
    const priorMgiVal = Math.max(10, Math.round(pt.priorMgi * cScale * (comparison === 'prior_year' ? 0.91 : 1)));
    const effVal = Number((pt.efficiency + (scope === 'my_performance' ? 3.5 : scope === 'upper_leaders' ? -1.4 : 0)).toFixed(2));
    const priorEffVal = Number((pt.priorEfficiency + (scope === 'my_performance' ? 2.9 : scope === 'upper_leaders' ? -1.5 : 0)).toFixed(2));

    return {
      week: weekLabel,
      customers: cust,
      priorCustomers: priorCust,
      mgi: mgiVal,
      priorMgi: priorMgiVal,
      efficiency: effVal,
      priorEfficiency: priorEffVal,
      conversionRate: Number(((cust / mgiVal) * 100).toFixed(1)),
    };
  });

  // Pipeline
  const step1To2 = ((qualifiedConv / mg1) * 100).toFixed(1);
  const step2To3 = ((newCustomers / qualifiedConv) * 100).toFixed(1);
  const overall = ((newCustomers / mg1) * 100).toFixed(1);

  const pipeline: PipelineStage[] = [
    {
      id: 'mg1_outreach',
      label: 'MG1 Outreach',
      description: 'First-touch verified contacts',
      count: mg1,
      overallRate: '100.0%',
      barWidthPct: 100,
      accentHex: '#4F46E5',
    },
    {
      id: 'qualified',
      label: 'Qualified Stage',
      description: 'Active discovery & follow-up',
      count: qualifiedConv,
      stepRate: `${step1To2}% step`,
      overallRate: `${step1To2}%`,
      barWidthPct: 62,
      accentHex: '#0EA5E9',
    },
    {
      id: 'new_customers',
      label: 'New Customers',
      description: 'Converted active subscriptions',
      count: newCustomers,
      stepRate: `${step2To3}% close`,
      overallRate: `${overall}%`,
      barWidthPct: 36,
      accentHex: '#10B981',
    },
  ];

  // Positive message by source (exact 38.1%, 31.7% for default)
  const sourceWeights = [
    { id: 'walkins', source: 'Walk-ins', pct: scope === 'my_performance' ? 40.2 : scope === 'upper_leaders' ? 36.4 : 38.1, delta: '+3.4%', colorClass: 'bg-indigo-600', hex: '#4F46E5' },
    { id: 'referrals', source: 'Referrals', pct: scope === 'my_performance' ? 33.4 : scope === 'upper_leaders' ? 30.8 : 31.7, delta: '+5.1%', colorClass: 'bg-sky-500', hex: '#0EA5E9' },
    { id: 'social', source: 'Social & Digital', pct: scope === 'my_performance' ? 14.1 : scope === 'upper_leaders' ? 17.9 : 16.4, delta: '+2.8%', colorClass: 'bg-emerald-500', hex: '#10B981' },
    { id: 'events', source: 'Community Events', pct: scope === 'my_performance' ? 7.6 : scope === 'upper_leaders' ? 9.4 : 8.6, delta: '-0.6%', colorClass: 'bg-amber-500', hex: '#F59E0B' },
    { id: 'campaigns', source: 'Follow-up Campaigns', pct: scope === 'my_performance' ? 4.7 : scope === 'upper_leaders' ? 5.5 : 5.2, delta: '+1.2%', colorClass: 'bg-slate-400', hex: '#94A3B8' },
  ];

  const sources: MessageSourceItem[] = sourceWeights.map((s) => ({
    id: s.id,
    source: s.source,
    percentage: s.pct,
    count: Math.round((positiveMessages * s.pct) / 100),
    delta: s.delta,
    colorClass: s.colorClass,
    hex: s.hex,
  }));

  // Team rows scaled cleanly
  const team: TeamMemberRow[] = BASE_TEAM_MEMBERS.map((member, idx) => {
    const scaledMg1 = Math.max(8, Math.round(member.mg1 * sMul * tMul));
    const scaledCust = Math.max(1, Math.round(member.customers * sMul * tMul));
    const scaledSubs = Math.max(12, Math.round(member.activeSubs * sMul * (timeframe === '4W' ? 1 : 1.08)));
    const scaledMsgs = Math.max(20, Math.round(member.positiveMessages * sMul * tMul));
    const effVal = Number(
      Math.min(44, member.eff + (scope === 'my_performance' ? 1.8 : scope === 'upper_leaders' ? -0.9 : 0)).toFixed(2)
    );
    const weeksVal = member.weeks + (timeframe === '8W' ? 4 : timeframe === '12W' ? 8 : 0);

    const weeklySeries = WEEK_LABELS_12.slice(12 - sliceCount).map((w, wIdx) => ({
      week: timeframe === '4W' ? `W${wIdx + 1}` : w,
      mg1: Math.max(2, Math.round((scaledMg1 / sliceCount) * (0.88 + ((wIdx + idx) % 4) * 0.08))),
      customers: Math.max(1, Math.round((scaledCust / sliceCount) * (0.85 + ((wIdx + idx) % 3) * 0.14))),
      eff: Number((effVal - 1.2 + ((wIdx + idx) % 4) * 0.6).toFixed(2)),
    }));

    return {
      ...member,
      mg1: scaledMg1,
      customers: scaledCust,
      activeSubs: scaledSubs,
      positiveMessages: scaledMsgs,
      eff: effVal,
      weeks: weeksVal,
      weeklySeries,
    };
  });

  // Leg breakdown
  const legMap = new Map<string, NetworkLegSummary>();
  team.forEach((m) => {
    const existing = legMap.get(m.leg);
    if (!existing) {
      legMap.set(m.leg, {
        id: m.leg.toLowerCase().replace(/[^a-z0-9]/g, '-'),
        legName: m.leg,
        leadName: m.name,
        tier: m.tier,
        members: 1,
        activeSubs: m.activeSubs,
        mg1: m.mg1,
        customers: m.customers,
        eff: m.eff,
        share: m.share,
        moment: m.moment,
      });
    } else {
      existing.members += 1;
      existing.activeSubs += m.activeSubs;
      existing.mg1 += m.mg1;
      existing.customers += m.customers;
      existing.share = Number((existing.share + m.share).toFixed(1));
      existing.eff = Number(((existing.eff + m.eff) / 2).toFixed(2));
    }
  });

  return {
    kpis,
    trend: slicedTrend,
    pipeline,
    sources,
    team,
    legs: Array.from(legMap.values()),
  };
}
