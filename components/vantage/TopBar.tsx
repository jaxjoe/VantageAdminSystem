'use client';

import React, { useSyncExternalStore } from 'react';
import { Download, Minus, Square, X, Menu } from 'lucide-react';
import type { NavSectionId } from '@/lib/vantage-data';

interface ElectronAPI {
  minimize?: () => void;
  maximize?: () => void;
  close?: () => void;
  getPlatform?: () => string;
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI;
  }
}

const SECTION_LABELS: Record<NavSectionId, { group: string; title: string }> = {
  overview: { group: 'Dashboard', title: 'Performance overview' },
  pulse: { group: 'Dashboard', title: 'Real-time Pulse' },
  reports: { group: 'Dashboard', title: 'Saved Reports' },
  'my-team': { group: 'Team', title: 'My Team' },
  leaderboard: { group: 'Team', title: 'Top Leaderboard' },
  recruiting: { group: 'Team', title: 'Recruiting Pipeline' },
  funnel: { group: 'Performance', title: 'Conversion Funnel' },
  sources: { group: 'Performance', title: 'Message Sources' },
  efficiency: { group: 'Performance', title: 'Efficiency Metrics' },
  'org-tree': { group: 'Network', title: 'Organization Tree' },
  legs: { group: 'Network', title: 'Leg Breakdown' },
  territory: { group: 'Network', title: 'Territory Coverage' },
};

interface TopBarProps {
  activeSection: NavSectionId;
  onExportCsv: () => void;
  onOpenMobileMenu: () => void;
}

const emptySubscribe = () => () => {};

export function TopBar({
  activeSection,
  onExportCsv,
  onOpenMobileMenu,
}: TopBarProps) {
  const isElectron = useSyncExternalStore(
    emptySubscribe,
    () => typeof window !== 'undefined' && Boolean(window.electronAPI),
    () => false
  );

  const current = SECTION_LABELS[activeSection];

  return (
    <header className="app-drag sticky top-0 z-30 h-14 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0">
      {/* Zone 1: Mobile Menu Trigger + Breadcrumb Trail */}
      <div className="app-no-drag flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 text-sm min-w-0">
          <span className="text-slate-400 font-medium whitespace-nowrap">
            {current.group}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            /
          </span>
          <span className="font-semibold text-slate-900 truncate">
            {current.title}
          </span>
        </div>
      </div>

      {/* Zone 2: Primary Action + Native Electron Window Controls */}
      <div className="app-no-drag flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onExportCsv}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-slate-500" />
          <span>Export CSV</span>
        </button>

        {isElectron && (
          <div className="flex items-center gap-1 pl-2 border-l border-slate-200">
            <button
              type="button"
              onClick={() => window.electronAPI?.minimize?.()}
              aria-label="Minimize window"
              className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => window.electronAPI?.maximize?.()}
              aria-label="Maximize window"
              className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              <Square className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => window.electronAPI?.close?.()}
              aria-label="Close window"
              className="p-1.5 rounded-md text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
