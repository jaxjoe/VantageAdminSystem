'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { PipelineStage } from '@/lib/vantage-data';

interface ConversionPipelineProps {
  stages: PipelineStage[];
}

export function ConversionPipeline({ stages }: ConversionPipelineProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const first = stages[0];
  const last = stages[stages.length - 1];

  return (
    <div className="bg-white rounded-xl border border-slate-200/90 p-5 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-start justify-between gap-3 mb-5">
          <div>
            <h2 className="font-display text-[15px] font-semibold text-slate-900">
              Conversion Pipeline
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              End-to-end funnel yield from MG1 to Customers
            </p>
          </div>
          {first && last && (
            <div className="text-right shrink-0">
              <div className="text-[11px] font-medium text-slate-500">
                Overall rate
              </div>
              <div className="font-mono text-sm font-bold text-emerald-700 tabular-nums">
                {last.overallRate}
              </div>
            </div>
          )}
        </div>

        {/* Funnel Stage Bars */}
        <div className="space-y-4">
          {stages.map((stage, idx) => {
            const isHovered = hoveredId === stage.id;
            return (
              <div
                key={stage.id}
                onMouseEnter={() => setHoveredId(stage.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`rounded-lg border p-3 transition-colors ${
                  isHovered
                    ? 'border-slate-300 bg-slate-50/70'
                    : 'border-slate-100 bg-slate-50/40'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-slate-400">
                        0{idx + 1}
                      </span>
                      <span className="text-[13px] font-semibold text-slate-900 truncate">
                        {stage.label}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                      {stage.description}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-mono text-[18px] font-bold text-slate-900 tabular-nums leading-none">
                      {stage.count.toLocaleString('en-US')}
                    </div>
                    {stage.stepRate && (
                      <div className="font-mono text-[11px] font-medium text-slate-500 tabular-nums mt-1">
                        {stage.stepRate}
                      </div>
                    )}
                  </div>
                </div>

                {/* Proportional Funnel Track */}
                <div className="h-2.5 w-full bg-slate-200/70 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${stage.barWidthPct}%` }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: stage.accentHex }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Flow Summary Strip */}
      {stages.length >= 3 && (
        <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
          <div className="flex items-center gap-1.5 font-mono tabular-nums">
            <span className="font-semibold text-slate-900">
              {stages[0].count.toLocaleString('en-US')}
            </span>
            <ArrowRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-900">
              {stages[1].count.toLocaleString('en-US')}
            </span>
            <ArrowRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-emerald-700">
              {stages[2].count.toLocaleString('en-US')}
            </span>
          </div>
          <span className="text-[11px] text-slate-500">
            3-stage funnel verified
          </span>
        </div>
      )}
    </div>
  );
}
