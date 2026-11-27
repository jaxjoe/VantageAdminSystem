'use client';

import React from 'react';
import {
  LayoutDashboard,
  Activity,
  FileBarChart2,
  Users,
  Trophy,
  UserPlus,
  Filter,
  MessageSquareText,
  Gauge,
  Network,
  GitBranch,
  MapPin,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { NavSectionId } from '@/lib/vantage-data';

interface SidebarProps {
  activeSection: NavSectionId;
  onSelectSection: (id: NavSectionId) => void;
  sidebarTheme: 'dark' | 'light';
  onToggleSidebarTheme: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

interface NavGroup {
  label: string;
  items: {
    id: NavSectionId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'DASHBOARD',
    items: [
      { id: 'overview', label: 'Overview', icon: LayoutDashboard },
      { id: 'pulse', label: 'Real-time Pulse', icon: Activity },
      { id: 'reports', label: 'Saved Reports', icon: FileBarChart2 },
    ],
  },
  {
    label: 'TEAM',
    items: [
      { id: 'my-team', label: 'My Team', icon: Users },
      { id: 'leaderboard', label: 'Top Leaderboard', icon: Trophy },
      { id: 'recruiting', label: 'Recruiting Pipeline', icon: UserPlus },
    ],
  },
  {
    label: 'PERFORMANCE',
    items: [
      { id: 'funnel', label: 'Conversion Funnel', icon: Filter },
      { id: 'sources', label: 'Message Sources', icon: MessageSquareText },
      { id: 'efficiency', label: 'Efficiency Metrics', icon: Gauge },
    ],
  },
  {
    label: 'NETWORK',
    items: [
      { id: 'org-tree', label: 'Organization Tree', icon: Network },
      { id: 'legs', label: 'Leg Breakdown', icon: GitBranch },
      { id: 'territory', label: 'Territory Coverage', icon: MapPin },
    ],
  },
];

export function Sidebar({
  activeSection,
  onSelectSection,
  sidebarTheme,
  onToggleSidebarTheme,
  collapsed,
  onToggleCollapse,
}: SidebarProps) {
  const isDark = sidebarTheme === 'dark';

  return (
    <aside
      className={`flex flex-col shrink-0 select-none transition-[width] duration-200 border-r ${
        collapsed ? 'w-[72px]' : 'w-[248px]'
      } ${
        isDark
          ? 'bg-[#0F172A] text-slate-200 border-slate-800'
          : 'bg-white text-slate-800 border-slate-200'
      }`}
    >
      {/* Top Electron Frameless Drag Spacer & Brand Lockup */}
      <div
        className={`app-drag h-14 flex items-center justify-between px-4 border-b shrink-0 ${
          isDark ? 'border-slate-800/80' : 'border-slate-200/80'
        }`}
      >
        <button
          type="button"
          onClick={() => onSelectSection('overview')}
          className="app-no-drag flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md"
        >
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0 shadow-sm">
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 6l8 12 8-12" />
              <path d="M9.5 6L12 10l2.5-4" />
            </svg>
          </div>
          {!collapsed && (
            <span
              className={`font-display font-bold text-[16px] tracking-tight whitespace-nowrap ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              Vantage
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className={`app-no-drag p-1.5 rounded-md transition-colors ${
            isDark
              ? 'text-slate-400 hover:text-white hover:bg-slate-800'
              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Navigation Modules */}
      <nav
        aria-label="Primary Sidebar Navigation"
        className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
      >
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            {!collapsed ? (
              <div
                className={`px-2.5 mb-1.5 text-[11px] font-semibold tracking-wider ${
                  isDark ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {group.label}
              </div>
            ) : (
              <div
                className={`mx-2 mb-2 border-t ${
                  isDark ? 'border-slate-800' : 'border-slate-200'
                }`}
              />
            )}

            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectSection(item.id)}
                      title={collapsed ? item.label : undefined}
                      className={`w-full flex items-center gap-2.5 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                        collapsed ? 'justify-center px-2 py-2.5' : 'px-2.5 py-2'
                      } ${
                        isActive
                          ? isDark
                            ? 'bg-indigo-600 text-white'
                            : 'bg-indigo-50 text-indigo-700'
                          : isDark
                          ? 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/70'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive
                            ? isDark
                              ? 'text-white'
                              : 'text-indigo-600'
                            : isDark
                            ? 'text-slate-400'
                            : 'text-slate-500'
                        }`}
                      />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom Surface Switcher & Executive Profile */}
      <div
        className={`p-3 border-t shrink-0 space-y-2.5 ${
          isDark ? 'border-slate-800/80' : 'border-slate-200/80'
        }`}
      >
        <button
          type="button"
          onClick={onToggleSidebarTheme}
          className={`w-full flex items-center rounded-lg text-xs font-medium transition-colors ${
            collapsed ? 'justify-center p-2' : 'justify-between px-2.5 py-2'
          } ${
            isDark
              ? 'text-slate-300 bg-slate-800/60 hover:bg-slate-800'
              : 'text-slate-700 bg-slate-100 hover:bg-slate-200/70'
          }`}
          title="Switch sidebar contrast"
        >
          {!collapsed && (
            <span className="whitespace-nowrap">
              {isDark ? 'Dark Sidebar' : 'Light Sidebar'}
            </span>
          )}
          {isDark ? (
            <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          ) : (
            <Moon className="w-3.5 h-3.5 text-slate-600 shrink-0" />
          )}
        </button>

        <div
          className={`flex items-center gap-2.5 rounded-lg p-1.5 ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-400/30 text-indigo-400 flex items-center justify-center text-xs font-mono font-semibold shrink-0">
            SJ
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <div
                className={`text-[13px] font-semibold truncate ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                Sarah Jenkins
              </div>
              <div
                className={`text-[11px] truncate ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                Regional Director
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
