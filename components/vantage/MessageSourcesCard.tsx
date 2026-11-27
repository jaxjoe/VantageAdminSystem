'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import type { MessageSourceItem } from '@/lib/vantage-data';

interface MessageSourcesCardProps {
  sources: MessageSourceItem[];
}

export function MessageSourcesCard({ sources }: MessageSourcesCardProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const totalMessages = sources.reduce((sum, s) => sum + s.count, 0);

  return (
    <div className="bg-white rounded-xl border border-slate-200/90 p-5 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-start justify-between gap-3 mb-5">
          <div>
            <h2 className="font-display text-[15px] font-semibold text-slate-900">
              Positive message by source
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Channel share across{' '}
              <span className="font-mono font-medium text-slate-700 tabular-nums">
                {totalMessages.toLocaleString('en-US')}
              </span>{' '}
              replies
            </p>
          </div>
          {selectedId && (
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="text-xs font-medium text-indigo-600 hover:text-indigo-700 cursor-pointer whitespace-nowrap"
            >
              Clear focus
            </button>
          )}
        </div>

        <div className="space-y-4">
          {sources.map((item) => {
            const isSelected = selectedId === item.id;
            const isDimmed = selectedId !== null && !isSelected;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setSelectedId(isSelected ? null : item.id)
                }
                className={`w-full text-left block rounded-lg p-1.5 -mx-1.5 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  isDimmed ? 'opacity-45 hover:opacity-80' : 'opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[13px] mb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2 h-2 rounded-xs shrink-0"
                      style={{ backgroundColor: item.hex }}
                    />
                    <span className="font-medium text-slate-800 truncate">
                      {item.source}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0 font-mono tabular-nums">
                    <span className="text-xs text-slate-500">
                      {item.count.toLocaleString('en-US')}
                    </span>
                    <span className="text-[13px] font-semibold text-slate-900 w-12 text-right">
                      {item.percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>

                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percentage}%` }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.hex }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stacked Distribution Bar Footer */}
      <div className="mt-5 pt-3.5 border-t border-slate-100">
        <div className="flex h-2 w-full rounded-full overflow-hidden gap-0.5">
          {sources.map((item) => (
            <div
              key={item.id}
              style={{
                width: `${item.percentage}%`,
                backgroundColor: item.hex,
              }}
              title={`${item.source}: ${item.percentage.toFixed(1)}%`}
            />
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
          <span>Top two channels drive {(sources[0]?.percentage + sources[1]?.percentage).toFixed(1)}% of volume</span>
        </div>
      </div>
    </div>
  );
}
