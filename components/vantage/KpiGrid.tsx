'use client';

import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { KpiMetric, TrendMetric } from '@/lib/vantage-data';

interface KpiGridProps {
  kpis: KpiMetric[];
  activeTrendMetric: TrendMetric;
  onSelectTrendMetric?: (metric: TrendMetric) => void;
}

const KPI_TO_TREND: Record<string, TrendMetric | undefined> = {
  new_customers: 'customers',
  mg1: 'mgi',
  efficiency: 'efficiency',
};

export function KpiGrid({
  kpis,
  activeTrendMetric,
  onSelectTrendMetric,
}: KpiGridProps) {
  return (
    <section aria-label="Core performance indicators">
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpis.map((kpi, idx) => {
          const mappedTrend = KPI_TO_TREND[kpi.id];
          const isChartLinked = Boolean(mappedTrend && onSelectTrendMetric);
          const isHighlighted = mappedTrend === activeTrendMetric;
          const isFlat = kpi.delta === 'Flat';

          return (
            <motion.div
              key={kpi.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, delay: idx * 0.025 }}
              onClick={() => {
                if (mappedTrend && onSelectTrendMetric) {
                  onSelectTrendMetric(mappedTrend);
                }
              }}
              role={isChartLinked ? 'button' : undefined}
              tabIndex={isChartLinked ? 0 : undefined}
              onKeyDown={(e) => {
                if (
                  isChartLinked &&
                  mappedTrend &&
                  onSelectTrendMetric &&
                  (e.key === 'Enter' || e.key === ' ')
                ) {
                  e.preventDefault();
                  onSelectTrendMetric(mappedTrend);
                }
              }}
              className={`bg-white rounded-xl border p-4 transition-colors ${
                isHighlighted
                  ? 'border-indigo-300 ring-1 ring-indigo-100'
                  : 'border-slate-200/90 hover:border-slate-300'
              } ${isChartLinked ? 'cursor-pointer' : ''}`}
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[12px] font-medium text-slate-500 truncate">
                  {kpi.label}
                </span>
                <span
                  className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] font-mono font-semibold tabular-nums whitespace-nowrap shrink-0 ${
                    isFlat
                      ? 'bg-slate-100 text-slate-600'
                      : kpi.isPositive
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-rose-50 text-rose-700'
                  }`}
                >
                  {isFlat ? (
                    <Minus className="w-3 h-3" />
                  ) : kpi.isPositive ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  <span>{kpi.delta}</span>
                </span>
              </div>

              <div className="font-display text-[26px] leading-tight font-bold tracking-tight text-slate-900 tabular-nums">
                {kpi.value}
              </div>

              <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between gap-1 text-[11px] text-slate-500">
                <span className="truncate">{kpi.priorLabel}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
