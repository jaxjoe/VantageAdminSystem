'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, TrendingUp, TrendingDown } from 'lucide-react';
import { TierBadge } from './TierBadge';
import type { TeamMemberRow } from '@/lib/vantage-data';

interface LeaderDrawerProps {
  member: TeamMemberRow | null;
  onClose: () => void;
}

export function LeaderDrawer({ member, onClose }: LeaderDrawerProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (member) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [member, onClose]);

  return (
    <AnimatePresence>
      {member && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[1px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-label={`Details for ${member.name}`}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-white border-l border-slate-200 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-200 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-mono font-bold text-sm shrink-0">
                  {member.initials}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-display text-base font-bold text-slate-900 truncate">
                      {member.name}
                    </h3>
                    <TierBadge tier={member.tier} />
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">
                    {member.role} · {member.leg}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close detail drawer"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Summary Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50">
                  <div className="text-[11px] font-medium text-slate-500">
                    Active subs
                  </div>
                  <div className="font-mono text-xl font-bold text-slate-900 tabular-nums mt-1">
                    {member.activeSubs.toLocaleString('en-US')}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50">
                  <div className="text-[11px] font-medium text-slate-500">
                    New Customers
                  </div>
                  <div className="font-mono text-xl font-bold text-slate-900 tabular-nums mt-1">
                    {member.customers.toLocaleString('en-US')}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50">
                  <div className="text-[11px] font-medium text-slate-500">
                    MG1 Volume
                  </div>
                  <div className="font-mono text-xl font-bold text-slate-900 tabular-nums mt-1">
                    {member.mg1.toLocaleString('en-US')}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50">
                  <div className="text-[11px] font-medium text-slate-500">
                    Efficiency Rate
                  </div>
                  <div className="font-mono text-xl font-bold text-emerald-700 tabular-nums mt-1">
                    {member.eff.toFixed(2)}%
                  </div>
                </div>
              </div>

              {/* Momentum & Compliance */}
              <div className="rounded-xl border border-slate-200 divide-y divide-slate-100">
                <div className="px-4 py-3 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">
                    Network Share
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {member.share.toFixed(1)}%
                  </span>
                </div>
                <div className="px-4 py-3 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">
                    Momentum Delta
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-mono font-semibold tabular-nums ${
                      member.moment >= 0 ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {member.moment >= 0 ? (
                      <TrendingUp className="w-3.5 h-3.5" />
                    ) : (
                      <TrendingDown className="w-3.5 h-3.5" />
                    )}
                    {member.moment >= 0 ? '+' : ''}
                    {member.moment.toFixed(1)}%
                  </span>
                </div>
                <div className="px-4 py-3 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">
                    Positive Messages
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {member.positiveMessages.toLocaleString('en-US')}
                  </span>
                </div>
                <div className="px-4 py-3 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">
                    Reporting Streak
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {member.weeks} weeks ({member.reportingCompliance}% on-time)
                  </span>
                </div>
              </div>

              {/* Weekly Breakdown */}
              <div>
                <h4 className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-3">
                  Weekly MG1 & Efficiency Log
                </h4>
                <div className="space-y-2.5">
                  {member.weeklySeries.map((pt) => {
                    const maxMg1 = Math.max(
                      1,
                      ...member.weeklySeries.map((w) => w.mg1)
                    );
                    const widthPct = Math.round((pt.mg1 / maxMg1) * 100);
                    return (
                      <div key={pt.week} className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                          <span className="text-slate-500">{pt.week}</span>
                          <span className="text-slate-800 font-medium">
                            {pt.mg1} MG1 · {pt.customers} Cust · {pt.eff}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-indigo-600 rounded-full"
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
