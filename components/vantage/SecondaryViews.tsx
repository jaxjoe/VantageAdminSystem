'use client';

import React from 'react';
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  FileSpreadsheet,
  GitBranch,
  MapPin,
} from 'lucide-react';
import type {
  DashboardDataset,
  NavSectionId,
  TeamMemberRow,
  TrendMetric,
} from '@/lib/vantage-data';
import { PerformanceTrendChart } from './PerformanceTrendChart';
import { ConversionPipeline } from './ConversionPipeline';
import { MessageSourcesCard } from './MessageSourcesCard';
import { LeaderboardCard } from './LeaderboardCard';
import { TeamTable } from './TeamTable';
import { TierBadge } from './TierBadge';

interface SecondaryViewsProps {
  section: Exclude<NavSectionId, 'overview'>;
  data: DashboardDataset;
  activeTrendMetric: TrendMetric;
  onChangeTrendMetric: (m: TrendMetric) => void;
  showComparison: boolean;
  onSelectMember: (m: TeamMemberRow) => void;
  onBackToOverview: () => void;
  onExportCsv: () => void;
}

export function SecondaryViews({
  section,
  data,
  activeTrendMetric,
  onChangeTrendMetric,
  showComparison,
  onSelectMember,
  onBackToOverview,
  onExportCsv,
}: SecondaryViewsProps) {
  const BackButton = (
    <button
      type="button"
      onClick={onBackToOverview}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
    >
      <ArrowLeft className="w-3.5 h-3.5" />
      <span>Back to overview</span>
    </button>
  );

  if (section === 'my-team' || section === 'recruiting') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              {section === 'recruiting' ? 'Recruiting Pipeline' : 'My Team Roster'}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Active leadership hierarchy, leg share, and weekly conversion output
            </p>
          </div>
          {BackButton}
        </div>
        <TeamTable
          rows={data.team}
          onSelectMember={onSelectMember}
          title={
            section === 'recruiting'
              ? 'Recruiting & Onboarding Cohort Performance'
              : 'Team & Leg Directory'
          }
        />
      </div>
    );
  }

  if (section === 'leaderboard') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Top Leaderboard
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Tier standings across EMERALD, PLATINUM, and EAGLE divisions
            </p>
          </div>
          {BackButton}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5">
            <LeaderboardCard
              members={data.team}
              onSelectMember={onSelectMember}
            />
          </div>
          <div className="lg:col-span-7">
            <TeamTable
              rows={data.team}
              onSelectMember={onSelectMember}
              title="Complete Rankings"
            />
          </div>
        </div>
      </div>
    );
  }

  if (section === 'funnel') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Conversion Funnel
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Step-by-step progression from MG1 outreach to new active customers
            </p>
          </div>
          {BackButton}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5">
            <ConversionPipeline stages={data.pipeline} />
          </div>
          <div className="lg:col-span-7">
            <PerformanceTrendChart
              data={data.trend}
              activeMetric={activeTrendMetric}
              onChangeMetric={onChangeTrendMetric}
              showComparison={showComparison}
            />
          </div>
        </div>
      </div>
    );
  }

  if (section === 'sources') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Message Sources
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Attribution breakdown across Walk-ins, Referrals, Social, Events, and Campaigns
            </p>
          </div>
          {BackButton}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6">
            <MessageSourcesCard sources={data.sources} />
          </div>
          <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200/90 p-5">
            <h2 className="font-display text-[15px] font-semibold text-slate-900 mb-4">
              Channel Velocity & Growth
            </h2>
            <div className="divide-y divide-slate-100">
              {data.sources.map((src) => {
                const pos = !src.delta.startsWith('-');
                return (
                  <div
                    key={src.id}
                    className="py-3 flex items-center justify-between gap-4 text-[13px]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-2.5 h-2.5 rounded-xs shrink-0"
                        style={{ backgroundColor: src.hex }}
                      />
                      <span className="font-medium text-slate-900">
                        {src.source}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 font-mono tabular-nums">
                      <span className="text-slate-600">
                        {src.count.toLocaleString('en-US')} msgs
                      </span>
                      <span className="font-semibold text-slate-900 w-14 text-right">
                        {src.percentage.toFixed(1)}%
                      </span>
                      <span
                        className={`inline-flex items-center gap-0.5 text-xs font-semibold w-16 justify-end ${
                          pos ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {pos ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        {src.delta}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (section === 'efficiency' || section === 'pulse') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              {section === 'pulse' ? 'Real-time Pulse' : 'Efficiency Metrics'}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Weekly dual-axis yield tracking and team efficiency dispersion
            </p>
          </div>
          {BackButton}
        </div>
        <PerformanceTrendChart
          data={data.trend}
          activeMetric={section === 'efficiency' ? 'efficiency' : activeTrendMetric}
          onChangeMetric={onChangeTrendMetric}
          showComparison={showComparison}
        />
        <TeamTable rows={data.team} onSelectMember={onSelectMember} />
      </div>
    );
  }

  if (section === 'org-tree' || section === 'legs' || section === 'territory') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              {section === 'org-tree'
                ? 'Organization Tree'
                : section === 'legs'
                ? 'Leg Breakdown'
                : 'Territory Coverage'}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Leg-level distribution across active subscriptions, MG1 output, and efficiency
            </p>
          </div>
          {BackButton}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {data.legs.map((leg) => (
            <div
              key={leg.id}
              className="bg-white rounded-xl border border-slate-200/90 p-5 space-y-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                    {section === 'territory' ? (
                      <MapPin className="w-4 h-4" />
                    ) : (
                      <GitBranch className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-slate-900 truncate">
                      {leg.legName}
                    </h3>
                    <p className="text-xs text-slate-500 truncate">
                      Lead: {leg.leadName} · {leg.members} leaders
                    </p>
                  </div>
                </div>
                <TierBadge tier={leg.tier} compact />
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 font-mono tabular-nums">
                <div>
                  <div className="text-[11px] text-slate-500">Active subs</div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5">
                    {leg.activeSubs.toLocaleString('en-US')}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">MG1</div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5">
                    {leg.mg1.toLocaleString('en-US')}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">EFF</div>
                  <div className="text-sm font-bold text-emerald-700 mt-0.5">
                    {leg.eff.toFixed(2)}%
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <TeamTable rows={data.team} onSelectMember={onSelectMember} />
      </div>
    );
  }

  // Saved Reports fallback view
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Saved Reports
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Exportable snapshots synchronized with your active scope and timeframe
          </p>
        </div>
        {BackButton}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: 'Weekly Executive Summary',
            desc: 'KPIs, pipeline conversion, and top 5 leaderboard snapshot.',
            rows: `${data.team.length} leaders`,
          },
          {
            title: 'Message Attribution Audit',
            desc: 'Source breakdown across Walk-ins, Referrals, Social, and Events.',
            rows: `${data.sources.length} channels`,
          },
          {
            title: 'Full Leg Performance Ledger',
            desc: 'Complete MG1, Share, EFF, Moment, and Weeks dataset.',
            rows: `${data.legs.length} legs`,
          },
        ].map((rep) => (
          <div
            key={rep.title}
            className="bg-white rounded-xl border border-slate-200/90 p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center mb-3">
                <FileSpreadsheet className="w-4 h-4" />
              </div>
              <h3 className="font-display text-sm font-bold text-slate-900">
                {rep.title}
              </h3>
              <p className="text-xs text-slate-500 mt-1">{rep.desc}</p>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] font-mono text-slate-500">
                {rep.rows}
              </span>
              <button
                type="button"
                onClick={onExportCsv}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer"
              >
                Download CSV
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
