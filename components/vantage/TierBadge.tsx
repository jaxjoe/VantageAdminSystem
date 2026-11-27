'use client';

import React from 'react';
import { Award, ShieldCheck, Crown } from 'lucide-react';
import type { LeaderTier } from '@/lib/vantage-data';

interface TierBadgeProps {
  tier: LeaderTier;
  compact?: boolean;
}

const TIER_STYLES: Record<
  LeaderTier,
  {
    wrapper: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  EMERALD: {
    wrapper:
      'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    icon: Crown,
  },
  PLATINUM: {
    wrapper:
      'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    icon: ShieldCheck,
  },
  EAGLE: {
    wrapper:
      'bg-amber-50 text-amber-800 border-amber-200/80',
    icon: Award,
  },
};

export function TierBadge({ tier, compact = false }: TierBadgeProps) {
  const style = TIER_STYLES[tier];
  const Icon = style.icon;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border font-mono font-semibold tracking-wide whitespace-nowrap shrink-0 ${
        compact ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-0.5 text-[11px]'
      } ${style.wrapper}`}
    >
      <Icon className={compact ? 'w-3 h-3 shrink-0' : 'w-3 h-3 shrink-0'} />
      <span>{tier}</span>
    </span>
  );
}
