import { Search } from 'lucide-react';
import { assignees } from '../data/mockTickets';
import { filterAndSortTickets, formatDateTime, getSlaState } from '../lib/ticketUtils';
import { ChannelBadge, PriorityBadge, StatusBadge, Badge } from './Badge';
import type { Ticket, TicketFilters } from '../types/ticket';

type Props = {
  tickets: Ticket[];
  filters: TicketFilters;
  onFiltersChange: (filters: TicketFilters) => void;
  selectedTicketId: string;
  onSelectTicket: (id: string) => void;
};

const selectClass = 'rounded border border-line bg-white px-3 py-2 text-sm focus-ring';

export function TicketList({ tickets, filters, onFiltersChange, selectedTicketId, onSelectTicket }: Props) {
  const visibleTickets = filterAndSortTickets(tickets, filters);

  const update = (key: keyof TicketFilters, value: string) => onFiltersChange({ ...filters, [key]: value });

  return (
    <section className="rounded border border-line bg-white shadow-sm" aria-label="Ticket list">
      <div className="border-b border-line p-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search tickets</span>
            <Search className="pointer-events-none absolute left-3 top-2.5 h-5 w-5 text-slate-400" aria-hidden="true" />
            <input
              className="focus-ring w-full rounded border border-line bg-white py-2 pl-10 pr-3 text-sm"
              placeholder="Search customer, subject, or ticket ID"
              value={filters.search}
              onChange={(event) => update('search', event.target.value)}
            />
          </label>
          <div className="grid gap-2 sm:grid-cols-3 xl:grid-cols-5">
            <select aria-label="Filter by status" className={selectClass} value={filters.status} onChange={(event) => update('status', event.target.value)}>
              <option value="all">All status</option>
              <option value="open">Open</option>
              <option value="pending">Pending</option>
              <option value="waiting">Waiting</option>
              <option value="resolved">Resolved</option>
            </select>
            <select aria-label="Filter by priority" className={selectClass} value={filters.priority} onChange={(event) => update('priority', event.target.value)}>
              <option value="all">All priority</option>
              <option value="urgent">Urgent</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select aria-label="Filter by assignee" className={selectClass} value={filters.assignee} onChange={(event) => update('assignee', event.target.value)}>
              <option value="all">All assignees</option>
              {assignees.map((assignee) => (
                <option key={assignee}>{assignee}</option>
              ))}
            </select>
            <select aria-label="Filter by channel" className={selectClass} value={filters.channel} onChange={(event) => update('channel', event.target.value)}>
              <option value="all">All channels</option>
              <option value="email">Email</option>
              <option value="chat">Chat</option>
              <option value="phone">Phone</option>
              <option value="portal">Portal</option>
            </select>
            <select aria-label="Sort tickets" className={selectClass} value={filters.sort} onChange={(event) => update('sort', event.target.value)}>
              <option value="created-desc">Newest</option>
              <option value="created-asc">Oldest</option>
              <option value="priority">Priority</option>
              <option value="sla-risk">SLA risk</option>
            </select>
          </div>
        </div>
      </div>

      {visibleTickets.length === 0 ? (
        <div className="p-10 text-center">
          <p className="font-semibold text-ink">No tickets match those filters.</p>
          <p className="mt-1 text-sm text-slate-500">Try widening the search or clearing one filter.</p>
        </div>
      ) : (
        <>
          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Ticket</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Assignee</th>
                  <th className="px-4 py-3">SLA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {visibleTickets.map((ticket) => {
                  const sla = getSlaState(ticket);
                  return (
                    <tr
                      key={ticket.id}
                      className={selectedTicketId === ticket.id ? 'bg-cyan-50/70' : 'hover:bg-slate-50'}
                    >
                      <td className="px-4 py-3">
                        <button className="focus-ring text-left" onClick={() => onSelectTicket(ticket.id)}>
                          <span className="font-semibold text-brand">{ticket.id}</span>
                          <span className="block max-w-xs truncate text-ink">{ticket.subject}</span>
                          <span className="text-xs text-slate-500">{formatDateTime(ticket.createdAt)}</span>
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-medium text-ink">{ticket.customerName}</span>
                        <span className="block text-xs text-slate-500">{ticket.company}</span>
                      </td>
                      <td className="px-4 py-3"><StatusBadge status={ticket.status} /></td>
                      <td className="px-4 py-3"><PriorityBadge priority={ticket.priority} /></td>
                      <td className="px-4 py-3 text-slate-700">{ticket.assignee}</td>
                      <td className="px-4 py-3"><Badge tone={sla.tone}>{sla.label}</Badge></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="divide-y divide-line lg:hidden">
            {visibleTickets.map((ticket) => {
              const sla = getSlaState(ticket);
              return (
                <button
                  key={ticket.id}
                  onClick={() => onSelectTicket(ticket.id)}
                  className="focus-ring block w-full p-4 text-left hover:bg-slate-50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-brand">{ticket.id}</p>
                      <p className="font-medium text-ink">{ticket.subject}</p>
                      <p className="mt-1 text-sm text-slate-500">{ticket.customerName} · {ticket.company}</p>
                    </div>
                    <Badge tone={sla.tone}>{sla.label}</Badge>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <StatusBadge status={ticket.status} />
                    <PriorityBadge priority={ticket.priority} />
                    <ChannelBadge channel={ticket.channel} />
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
