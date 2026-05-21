import { AlertTriangle, CheckCircle2, Clock3, Inbox, TrendingUp } from 'lucide-react';
import { activityFeed, calculateMetrics, formatDateTime } from '../lib/ticketUtils';
import type { Ticket } from '../types/ticket';

export function DashboardOverview({ tickets }: { tickets: Ticket[] }) {
  const metrics = calculateMetrics(tickets);
  const activity = activityFeed(tickets);
  const weekly = [14, 18, 15, 22, 19, 27, 24];

  const cards = [
    { label: 'Open tickets', value: metrics.openTickets, icon: Inbox, detail: 'Active queue volume' },
    { label: 'Urgent tickets', value: metrics.urgentTickets, icon: AlertTriangle, detail: 'Needs same-day response' },
    { label: 'Avg response', value: metrics.avgResponse, icon: Clock3, detail: 'Across first replies' },
    { label: 'Resolved this week', value: metrics.resolvedThisWeek, icon: CheckCircle2, detail: 'Closed support work' },
  ];

  return (
    <section className="space-y-5" aria-label="Dashboard overview">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded border border-line bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">{card.label}</p>
              <card.icon className="h-5 w-5 text-brand" aria-hidden="true" />
            </div>
            <p className="mt-3 text-3xl font-semibold text-ink">{card.value}</p>
            <p className="mt-1 text-sm text-slate-500">{card.detail}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded border border-line bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-ink">Ticket volume trend</h2>
              <p className="text-sm text-slate-500">New conversations by day</p>
            </div>
            <TrendingUp className="h-5 w-5 text-mint" aria-hidden="true" />
          </div>
          <div className="flex h-48 items-end gap-3" aria-label="Seven day ticket volume chart">
            {weekly.map((value, index) => (
              <div key={index} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="w-full rounded-t bg-brand/85" style={{ height: `${(value / 30) * 100}%` }} title={`${value} tickets`} />
                <span className="text-xs text-slate-500">{['Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed'][index]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded border border-line bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-ink">Recent activity</h2>
          <div className="mt-4 space-y-4">
            {activity.map((item) => (
              <div key={item.id} className="border-l-2 border-line pl-3">
                <p className="text-sm font-medium text-ink">{item.title}</p>
                <p className="text-sm text-slate-500">{item.subtitle}</p>
                <p className="mt-1 text-xs text-slate-400">{formatDateTime(item.createdAt)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
