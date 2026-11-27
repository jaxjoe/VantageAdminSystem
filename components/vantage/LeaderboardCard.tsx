'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';
import { TierBadge } from './TierBadge';
import type { TeamMemberRow } from '@/lib/vantage-data';

interface LeaderboardCardProps {
  members: TeamMemberRow[];
  onSelectMember: (member: TeamMemberRow) => void;
  onViewAll?: () => void;
}

export function LeaderboardCard({
  members,
  onSelectMember,
  onViewAll,
}: LeaderboardCardProps) {
  const topFive = [...members].sort((a, b) => b.mg1 - a.mg1).slice(0, 5);

  return (
    <div className="bg-white rounded-xl border border-slate-200/90 p-5 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h2 className="font-display text-[15px] font-semibold text-slate-900">
              Top leaderboard
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Ranked by MG1 output & efficiency
            </p>
          </div>
          {onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="text-xs font-medium text-indigo-600 hover:text-indigo-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Full roster
            </button>
          )}
        </div>

        <div className="divide-y divide-slate-100">
          {topFive.map((member, index) => {
            const rank = index + 1;
            return (
              <button
                key={member.id}
                type="button"
                onClick={() => onSelectMember(member)}
                className="w-full py-2.5 px-2 -mx-2 rounded-lg flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors text-left group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-5 font-mono text-xs font-semibold tabular-nums shrink-0 ${
                      rank === 1
                        ? 'text-indigo-600'
                        : rank <= 3
                        ? 'text-slate-700'
                        : 'text-slate-400'
                    }`}
                  >
                    0{rank}
                  </span>

                  <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center text-xs font-mono font-semibold shrink-0">
                    {member.initials}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] font-semibold text-slate-900 truncate">
                        {member.name}
                      </span>
                      <TierBadge tier={member.tier} compact />
                    </div>
                    <div className="text-[11px] text-slate-500 truncate mt-0.5">
                      {member.leg}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right font-mono tabular-nums">
                    <div className="text-[13px] font-semibold text-slate-900">
                      {member.mg1.toLocaleString('en-US')} MG1
                    </div>
                    <div className="text-[11px] text-emerald-700 font-medium">
                      {member.eff.toFixed(2)}% EFF
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <span>Top 5 represent {topFive.reduce((s, m) => s + m.share, 0).toFixed(1)}% of total share</span>
        <span className="font-mono text-slate-700 font-medium tabular-nums">
          {topFive.reduce((s, m) => s + m.customers, 0)} customers
        </span>
      </div>
    </div>
  );
}
