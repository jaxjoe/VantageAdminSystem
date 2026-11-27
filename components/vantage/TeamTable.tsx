'use client';

import React, { useMemo, useState } from 'react';
import {
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import { TierBadge } from './TierBadge';
import type { LeaderTier, TeamMemberRow } from '@/lib/vantage-data';

export type SortField =
  | 'name'
  | 'leg'
  | 'mg1'
  | 'share'
  | 'eff'
  | 'moment'
  | 'weeks'
  | 'customers';

interface TeamTableProps {
  rows: TeamMemberRow[];
  onSelectMember: (member: TeamMemberRow) => void;
  title?: string;
}

export function TeamTable({
  rows,
  onSelectMember,
  title = 'Team & leg performance breakdown',
}: TeamTableProps) {
  const [query, setQuery] = useState('');
  const [tierFilter, setTierFilter] = useState<'ALL' | LeaderTier>('ALL');
  const [sortField, setSortField] = useState<SortField>('mg1');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir(field === 'name' || field === 'leg' ? 'asc' : 'desc');
    }
  };

  const filteredAndSorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = rows.filter((row) => {
      if (tierFilter !== 'ALL' && row.tier !== tierFilter) return false;
      if (!q) return true;
      return (
        row.name.toLowerCase().includes(q) ||
        row.leg.toLowerCase().includes(q) ||
        row.tier.toLowerCase().includes(q) ||
        row.role.toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortField === 'name' || sortField === 'leg') {
        cmp = a[sortField].localeCompare(b[sortField]);
      } else {
        cmp = a[sortField] - b[sortField];
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [rows, query, tierFilter, sortField, sortDir]);

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-3 h-3 text-slate-400" />;
    }
    return sortDir === 'asc' ? (
      <ArrowUp className="w-3 h-3 text-indigo-600" />
    ) : (
      <ArrowDown className="w-3 h-3 text-indigo-600" />
    );
  };

  return (
    <section
      aria-label={title}
      className="bg-white rounded-xl border border-slate-200/90 overflow-hidden"
    >
      {/* Toolbar */}
      <div className="p-5 border-b border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-[15px] font-semibold text-slate-900">
            {title}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Showing{' '}
            <span className="font-mono font-semibold text-slate-700 tabular-nums">
              {filteredAndSorted.length}
            </span>{' '}
            of {rows.length} active leaders · Click any row to inspect weekly history
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Tier Filter Segmented Control */}
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(['ALL', 'EMERALD', 'PLATINUM', 'EAGLE'] as const).map((tier) => {
              const active = tierFilter === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setTierFilter(tier)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tier === 'ALL' ? 'All Tiers' : tier}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[220px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter leader, leg, tier..."
              aria-label="Search team table"
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              <th className="py-3 pl-5 pr-3 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleSort('name')}
                  className="inline-flex items-center gap-1.5 hover:text-slate-900 cursor-pointer"
                >
                  <span>Leader</span>
                  {renderSortIcon('name')}
                </button>
              </th>
              <th className="py-3 px-3 whitespace-nowrap">Tier</th>
              <th className="py-3 px-3 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleSort('leg')}
                  className="inline-flex items-center gap-1.5 hover:text-slate-900 cursor-pointer"
                >
                  <span>Leg</span>
                  {renderSortIcon('leg')}
                </button>
              </th>
              <th className="py-3 px-3 text-right whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleSort('mg1')}
                  className="inline-flex items-center justify-end gap-1.5 hover:text-slate-900 cursor-pointer"
                >
                  <span>MG1</span>
                  {renderSortIcon('mg1')}
                </button>
              </th>
              <th className="py-3 px-3 text-right whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleSort('customers')}
                  className="inline-flex items-center justify-end gap-1.5 hover:text-slate-900 cursor-pointer"
                >
                  <span>Customers</span>
                  {renderSortIcon('customers')}
                </button>
              </th>
              <th className="py-3 px-3 text-right whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleSort('share')}
                  className="inline-flex items-center justify-end gap-1.5 hover:text-slate-900 cursor-pointer"
                >
                  <span>Share</span>
                  {renderSortIcon('share')}
                </button>
              </th>
              <th className="py-3 px-3 text-right whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleSort('eff')}
                  className="inline-flex items-center justify-end gap-1.5 hover:text-slate-900 cursor-pointer"
                >
                  <span>EFF</span>
                  {renderSortIcon('eff')}
                </button>
              </th>
              <th className="py-3 px-3 text-right whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleSort('moment')}
                  className="inline-flex items-center justify-end gap-1.5 hover:text-slate-900 cursor-pointer"
                >
                  <span>Moment</span>
                  {renderSortIcon('moment')}
                </button>
              </th>
              <th className="py-3 pl-3 pr-5 text-right whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleSort('weeks')}
                  className="inline-flex items-center justify-end gap-1.5 hover:text-slate-900 cursor-pointer"
                >
                  <span>Weeks</span>
                  {renderSortIcon('weeks')}
                </button>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-[13px]">
            {filteredAndSorted.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-12 px-5 text-center">
                  <div className="max-w-sm mx-auto">
                    <p className="text-sm font-semibold text-slate-900">
                      No matching leaders found
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Adjust your search query or clear the tier filter to see all team records.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('');
                        setTierFilter('ALL');
                      }}
                      className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-indigo-700 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset filters</span>
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              filteredAndSorted.map((row) => {
                const momentPos = row.moment >= 0;
                return (
                  <tr
                    key={row.id}
                    onClick={() => onSelectMember(row)}
                    className="hover:bg-slate-50/90 transition-colors cursor-pointer"
                  >
                    <td className="py-3 pl-5 pr-3 whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-md bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center text-[11px] font-mono font-semibold shrink-0">
                          {row.initials}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900 leading-tight">
                            {row.name}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {row.role}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <TierBadge tier={row.tier} />
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-slate-600 font-medium">
                      {row.leg}
                    </td>
                    <td className="py-3 px-3 text-right whitespace-nowrap font-mono font-semibold text-slate-900 tabular-nums">
                      {row.mg1.toLocaleString('en-US')}
                    </td>
                    <td className="py-3 px-3 text-right whitespace-nowrap font-mono text-slate-700 tabular-nums">
                      {row.customers.toLocaleString('en-US')}
                    </td>
                    <td className="py-3 px-3 text-right whitespace-nowrap font-mono text-slate-700 tabular-nums">
                      <div className="inline-flex items-center gap-2 justify-end">
                        <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                          <div
                            className="h-full bg-indigo-500 rounded-full"
                            style={{ width: `${Math.min(100, row.share * 3)}%` }}
                          />
                        </div>
                        <span>{row.share.toFixed(1)}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-right whitespace-nowrap font-mono font-semibold text-slate-900 tabular-nums">
                      {row.eff.toFixed(2)}%
                    </td>
                    <td className="py-3 px-3 text-right whitespace-nowrap font-mono tabular-nums">
                      <span
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-semibold ${
                          momentPos
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {momentPos ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        <span>
                          {momentPos ? '+' : ''}
                          {row.moment.toFixed(1)}%
                        </span>
                      </span>
                    </td>
                    <td className="py-3 pl-3 pr-5 text-right whitespace-nowrap font-mono text-slate-700 tabular-nums">
                      {row.weeks}w
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
