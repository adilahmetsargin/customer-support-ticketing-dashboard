import { clsx } from 'clsx';
import type React from 'react';
import type { TicketChannel, TicketPriority, TicketStatus } from '../types/ticket';

type BadgeProps = {
  children: React.ReactNode;
  tone?: 'neutral' | 'good' | 'warning' | 'danger' | 'info';
};

const toneClasses = {
  neutral: 'bg-slate-100 text-slate-700 ring-slate-200',
  good: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  warning: 'bg-amber-50 text-amber-700 ring-amber-200',
  danger: 'bg-rose-50 text-rose-700 ring-rose-200',
  info: 'bg-cyan-50 text-cyan-700 ring-cyan-200',
};

export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return (
    <span className={clsx('inline-flex items-center rounded px-2 py-1 text-xs font-semibold ring-1', toneClasses[tone])}>
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: TicketStatus }) {
  const tone = status === 'resolved' ? 'good' : status === 'open' ? 'danger' : status === 'pending' ? 'warning' : 'info';
  return <Badge tone={tone}>{status}</Badge>;
}

export function PriorityBadge({ priority }: { priority: TicketPriority }) {
  const tone = priority === 'urgent' ? 'danger' : priority === 'high' ? 'warning' : priority === 'medium' ? 'info' : 'neutral';
  return <Badge tone={tone}>{priority}</Badge>;
}

export function ChannelBadge({ channel }: { channel: TicketChannel }) {
  return <Badge tone="neutral">{channel}</Badge>;
}
