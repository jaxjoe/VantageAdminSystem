'use client';

import React, { useMemo, useState } from 'react';
import { Calendar, GitCompareArrows, ChevronDown, X } from 'lucide-react';
import {
  getDashboardData,
  type ComparisonMode,
  type NavSectionId,
  type ScopeTab,
  type TeamMemberRow,
  type TimeframeKey,
  type TrendMetric,
} from '@/lib/vantage-data';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { KpiGrid } from './KpiGrid';
import { PerformanceTrendChart } from './PerformanceTrendChart';
import { ConversionPipeline } from './ConversionPipeline';
import { MessageSourcesCard } from './MessageSourcesCard';
import { LeaderboardCard } from './LeaderboardCard';
import { TeamTable } from './TeamTable';
import { LeaderDrawer } from './LeaderDrawer';
import { SecondaryViews } from './SecondaryViews';

const SCOPE_TABS: { id: ScopeTab; label: string }[] = [
  { id: 'my_performance', label: 'My performance' },
  { id: 'my_team', label: 'My team' },
  { id: 'upper_leaders', label: 'Upper leaders' },
];

const TIMEFRAME_LABELS: Record<TimeframeKey, string> = {
  '4W': 'Last 4 weeks',
  '8W': 'Last 8 weeks',
  '12W': 'Last 12 weeks',
};

const COMPARISON_OPTIONS: { id: ComparisonMode; label: string }[] = [
  { id: 'prior', label: 'Compare to prior' },
  { id: 'prior_year', label: 'Compare to prior year' },
  { id: 'team_avg', label: 'Compare to org avg' },
  { id: 'none', label: 'No comparison' },
];

export function VantageDashboard() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('overview');
  const [scope, setScope] = useState<ScopeTab>('my_team');
  const [timeframe, setTimeframe] = useState<TimeframeKey>('4W');
  const [comparison, setComparison] = useState<ComparisonMode>('prior');
  const [trendMetric, setTrendMetric] = useState<TrendMetric>('customers');
  const [sidebarTheme, setSidebarTheme] = useState<'dark' | 'light'>('dark');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<TeamMemberRow | null>(null);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const data = useMemo(
    () => getDashboardData(scope, timeframe, comparison),
    [scope, timeframe, comparison]
  );

  const handleExportCsv = () => {
    const headers = [
      'Leader',
      'Role',
      'Tier',
      'Leg',
      'MG1',
      'Customers',
      'Share (%)',
      'EFF (%)',
      'Moment (%)',
      'Weeks',
    ];
    const csvRows = [
      headers.join(','),
      ...data.team.map((r) =>
        [
          `"${r.name}"`,
          `"${r.role}"`,
          r.tier,
          `"${r.leg}"`,
          r.mg1,
          r.customers,
          r.share.toFixed(1),
          r.eff.toFixed(2),
          r.moment.toFixed(1),
          r.weeks,
        ].join(',')
      ),
    ];
    const blob = new Blob([csvRows.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vantage-${scope}-${timeframe.toLowerCase()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportNotice(
      `Exported ${data.team.length} rows (${TIMEFRAME_LABELS[timeframe]})`
    );
    window.setTimeout(() => setExportNotice(null), 3200);
  };

  return (
    <div className="min-h-screen h-screen flex overflow-hidden bg-[#F8FAFC] text-slate-900">
      {/* Desktop Fixed Sidebar */}
      <div className="hidden lg:flex h-full">
        <Sidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          sidebarTheme={sidebarTheme}
          onToggleSidebarTheme={() =>
            setSidebarTheme((t) => (t === 'dark' ? 'light' : 'dark'))
          }
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        />
      </div>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex h-full">
            <Sidebar
              activeSection={activeSection}
              onSelectSection={(id) => {
                setActiveSection(id);
                setMobileMenuOpen(false);
              }}
              sidebarTheme={sidebarTheme}
              onToggleSidebarTheme={() =>
                setSidebarTheme((t) => (t === 'dark' ? 'light' : 'dark'))
              }
              collapsed={false}
              onToggleCollapse={() => setMobileMenuOpen(false)}
            />
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close mobile menu"
            className="relative z-10 m-3 h-9 w-9 rounded-lg bg-white text-slate-700 flex items-center justify-center shadow"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Right Scrollable Workspace */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <TopBar
          activeSection={activeSection}
          onExportCsv={handleExportCsv}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-[1440px] mx-auto space-y-6">
            {exportNotice && (
              <div
                role="status"
                className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-slate-900 text-white text-xs font-medium"
              >
                <span>{exportNotice}</span>
                <button
                  type="button"
                  onClick={() => setExportNotice(null)}
                  className="text-slate-300 hover:text-white cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            {activeSection === 'overview' ? (
              <>
                {/* Performance Overview Title & Interactive Filters */}
                <section
                  aria-label="Performance overview controls"
                  className="flex flex-col xl:flex-row xl:items-end justify-between gap-4"
                >
                  <div className="space-y-3">
                    <h1 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-slate-900">
                      Performance overview
                    </h1>

                    {/* Scope Segmented Tabs */}
                    <div
                      role="tablist"
                      aria-label="Organization scope"
                      className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
                    >
                      {SCOPE_TABS.map((tab) => {
                        const isActive = scope === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setScope(tab.id)}
                            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isActive
                                ? 'bg-white text-slate-900 shadow-xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Filter Bar: Last 4 weeks + Compare to prior + 4W/8W/12W */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    {/* Timeframe Dropdown */}
                    <div className="relative">
                      <Calendar className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        aria-label="Time period filter"
                        value={timeframe}
                        onChange={(e) =>
                          setTimeframe(e.target.value as TimeframeKey)
                        }
                        className="appearance-none bg-white border border-slate-200 rounded-lg pl-8 pr-8 py-2 text-xs font-medium text-slate-800 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 cursor-pointer"
                      >
                        <option value="4W">Last 4 weeks</option>
                        <option value="8W">Last 8 weeks</option>
                        <option value="12W">Last 12 weeks</option>
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>

                    {/* Compare To Prior Dropdown */}
                    <div className="relative">
                      <GitCompareArrows className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        aria-label="Comparison baseline filter"
                        value={comparison}
                        onChange={(e) =>
                          setComparison(e.target.value as ComparisonMode)
                        }
                        className="appearance-none bg-white border border-slate-200 rounded-lg pl-8 pr-8 py-2 text-xs font-medium text-slate-800 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 cursor-pointer"
                      >
                        {COMPARISON_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>

                    {/* 4W / 8W / 12W Quick Toggle */}
                    <div
                      role="group"
                      aria-label="Quick week window"
                      className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
                    >
                      {(['4W', '8W', '12W'] as TimeframeKey[]).map((key) => {
                        const active = timeframe === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setTimeframe(key)}
                            className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              active
                                ? 'bg-slate-900 text-white'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            {key}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </section>

                {/* 6-Column Core Metrics Grid */}
                <KpiGrid
                  kpis={data.kpis}
                  activeTrendMetric={trendMetric}
                  onSelectTrendMetric={setTrendMetric}
                />

                {/* Row 2: Performance Trend (8 cols) + Conversion Pipeline (4 cols) */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
                  <div className="xl:col-span-8">
                    <PerformanceTrendChart
                      data={data.trend}
                      activeMetric={trendMetric}
                      onChangeMetric={setTrendMetric}
                      showComparison={comparison !== 'none'}
                    />
                  </div>
                  <div className="xl:col-span-4">
                    <ConversionPipeline stages={data.pipeline} />
                  </div>
                </div>

                {/* Row 3: Positive Message by Source (6 cols) + Top Leaderboard (6 cols) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                  <div className="lg:col-span-6">
                    <MessageSourcesCard sources={data.sources} />
                  </div>
                  <div className="lg:col-span-6">
                    <LeaderboardCard
                      members={data.team}
                      onSelectMember={setSelectedMember}
                      onViewAll={() => setActiveSection('my-team')}
                    />
                  </div>
                </div>

                {/* Row 4: Full Team & Leg Data Table */}
                <TeamTable
                  rows={data.team}
                  onSelectMember={setSelectedMember}
                />
              </>
            ) : (
              <SecondaryViews
                section={activeSection}
                data={data}
                activeTrendMetric={trendMetric}
                onChangeTrendMetric={setTrendMetric}
                showComparison={comparison !== 'none'}
                onSelectMember={setSelectedMember}
                onBackToOverview={() => setActiveSection('overview')}
                onExportCsv={handleExportCsv}
              />
            )}
          </div>
        </main>
      </div>

      {/* Leader Detail Slide-Over */}
      <LeaderDrawer
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />
    </div>
  );
}
