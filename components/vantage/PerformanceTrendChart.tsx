'use client';

import React, { useSyncExternalStore } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import type { TrendMetric, TrendPoint } from '@/lib/vantage-data';

interface PerformanceTrendChartProps {
  data: TrendPoint[];
  activeMetric: TrendMetric;
  onChangeMetric: (metric: TrendMetric) => void;
  showComparison: boolean;
}

const METRIC_META: Record<
  TrendMetric,
  {
    label: string;
    primaryKey: keyof TrendPoint;
    priorKey: keyof TrendPoint;
    secondaryKey: keyof TrendPoint;
    secondaryLabel: string;
    color: string;
    secondaryColor: string;
    unitSuffix: string;
    secondarySuffix: string;
  }
> = {
  customers: {
    label: 'Customers',
    primaryKey: 'customers',
    priorKey: 'priorCustomers',
    secondaryKey: 'efficiency',
    secondaryLabel: 'Efficiency %',
    color: '#4F46E5',
    secondaryColor: '#10B981',
    unitSuffix: '',
    secondarySuffix: '%',
  },
  mgi: {
    label: 'MGI',
    primaryKey: 'mgi',
    priorKey: 'priorMgi',
    secondaryKey: 'conversionRate',
    secondaryLabel: 'Conversion %',
    color: '#0EA5E9',
    secondaryColor: '#4F46E5',
    unitSuffix: '',
    secondarySuffix: '%',
  },
  efficiency: {
    label: 'Efficiency',
    primaryKey: 'efficiency',
    priorKey: 'priorEfficiency',
    secondaryKey: 'customers',
    secondaryLabel: 'New Customers',
    color: '#10B981',
    secondaryColor: '#6366F1',
    unitSuffix: '%',
    secondarySuffix: '',
  },
};

interface TooltipPayloadEntry {
  name?: string;
  value?: number;
  color?: string;
  dataKey?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: string;
  meta: (typeof METRIC_META)[TrendMetric];
}

function CustomChartTooltip({ active, payload, label, meta }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="bg-slate-900 text-white rounded-lg border border-slate-800 px-3 py-2.5 shadow-lg text-xs min-w-[172px]">
      <div className="font-semibold text-slate-200 mb-1.5 pb-1 border-b border-slate-800">
        {label}
      </div>
      <div className="space-y-1">
        {payload.map((entry) => {
          const isSecondary = entry.dataKey === meta.secondaryKey;
          const isPrior = entry.dataKey === meta.priorKey;
          const suffix = isSecondary ? meta.secondarySuffix : meta.unitSuffix;
          const displayName = isPrior
            ? `Prior ${meta.label}`
            : isSecondary
            ? meta.secondaryLabel
            : meta.label;

          return (
            <div
              key={String(entry.dataKey)}
              className="flex items-center justify-between gap-4"
            >
              <span className="flex items-center gap-1.5 text-slate-300">
                <span
                  className="w-2 h-2 rounded-sm shrink-0"
                  style={{ backgroundColor: entry.color }}
                />
                <span>{displayName}</span>
              </span>
              <span className="font-mono font-semibold text-white tabular-nums">
                {entry.value}
                {suffix}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const emptySubscribe = () => () => {};

export function PerformanceTrendChart({
  data,
  activeMetric,
  onChangeMetric,
  showComparison,
}: PerformanceTrendChartProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const meta = METRIC_META[activeMetric];

  const latest = data[data.length - 1];
  const primaryTotal =
    activeMetric === 'efficiency'
      ? `${(
          data.reduce((acc, d) => acc + d.efficiency, 0) / Math.max(1, data.length)
        ).toFixed(2)}%`
      : data
          .reduce((acc, d) => acc + Number(d[meta.primaryKey]), 0)
          .toLocaleString('en-US');

  return (
    <div className="bg-white rounded-xl border border-slate-200/90 p-5 flex flex-col">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="font-display text-[15px] font-semibold text-slate-900">
            Performance trend
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Dual-axis weekly trajectory ·{' '}
            <span className="font-mono font-medium text-slate-700 tabular-nums">
              {primaryTotal}
            </span>{' '}
            {activeMetric === 'efficiency' ? 'period avg' : 'period total'}
          </p>
        </div>

        {/* Metric Switcher */}
        <div
          role="tablist"
          aria-label="Performance trend metric"
          className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
        >
          {(['customers', 'mgi', 'efficiency'] as TrendMetric[]).map((tab) => {
            const isSelected = activeMetric === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onChangeMetric(tab)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {METRIC_META[tab].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Legend Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 text-xs text-slate-500">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-xs"
              style={{ backgroundColor: meta.color }}
            />
            <span className="font-medium text-slate-700">{meta.label}</span>
          </span>
          {showComparison && (
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 border-t-2 border-dashed border-slate-400" />
              <span>Prior baseline</span>
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <span
              className="w-2.5 h-0.5 rounded-full"
              style={{ backgroundColor: meta.secondaryColor }}
            />
            <span>{meta.secondaryLabel} (right axis)</span>
          </span>
        </div>

        {latest && (
          <div className="font-mono text-[11px] text-slate-500 tabular-nums">
            Latest {latest.week}:{' '}
            <span className="font-semibold text-slate-800">
              {latest[meta.primaryKey]}
              {meta.unitSuffix}
            </span>
          </div>
        )}
      </div>

      {/* Chart Area */}
      <div className="w-full h-[270px]">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={data}
              margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
            >
              <defs>
                <linearGradient id="vantageAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={meta.color} stopOpacity={0.18} />
                  <stop offset="100%" stopColor={meta.color} stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E2E8F0"
              />
              <XAxis
                dataKey="week"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748B', fontSize: 11 }}
                dy={8}
              />
              <YAxis
                yAxisId="left"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748B', fontSize: 11 }}
                tickFormatter={(v) => `${v}${meta.unitSuffix}`}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748B', fontSize: 11 }}
                tickFormatter={(v) => `${v}${meta.secondarySuffix}`}
              />
              <Tooltip
                content={<CustomChartTooltip meta={meta} />}
                cursor={{ stroke: '#CBD5E1', strokeDasharray: '3 3' }}
              />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey={meta.primaryKey}
                stroke={meta.color}
                strokeWidth={2.25}
                fill="url(#vantageAreaGrad)"
                activeDot={{ r: 4.5, strokeWidth: 2, stroke: '#FFFFFF' }}
              />
              {showComparison && (
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey={meta.priorKey}
                  stroke="#94A3B8"
                  strokeWidth={1.75}
                  strokeDasharray="4 4"
                  dot={false}
                  activeDot={{ r: 3.5 }}
                />
              )}
              <Line
                yAxisId="right"
                type="monotone"
                dataKey={meta.secondaryKey}
                stroke={meta.secondaryColor}
                strokeWidth={2}
                dot={{ r: 2.5, fill: meta.secondaryColor }}
                activeDot={{ r: 4 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        ) : (
          <div className="w-full h-full rounded-lg bg-slate-50 animate-pulse" />
        )}
      </div>
    </div>
  );
}
