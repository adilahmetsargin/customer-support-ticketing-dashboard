import { differenceInHours, format, isBefore, parseISO } from 'date-fns';
import type { Ticket, TicketFilters, TicketPriority } from '../types/ticket';

const priorityRank: Record<TicketPriority, number> = {
  urgent: 4,
  high: 3,
  medium: 2,
  low: 1,
};

export function filterAndSortTickets(tickets: Ticket[], filters: TicketFilters) {
  const search = filters.search.trim().toLowerCase();

  return tickets
    .filter((ticket) => {
      const matchesSearch =
        !search ||
        ticket.id.toLowerCase().includes(search) ||
        ticket.customerName.toLowerCase().includes(search) ||
        ticket.subject.toLowerCase().includes(search) ||
        ticket.company.toLowerCase().includes(search);

      return (
        matchesSearch &&
        (filters.status === 'all' || ticket.status === filters.status) &&
        (filters.priority === 'all' || ticket.priority === filters.priority) &&
        (filters.assignee === 'all' || ticket.assignee === filters.assignee) &&
        (filters.channel === 'all' || ticket.channel === filters.channel)
      );
    })
    .sort((a, b) => {
      if (filters.sort === 'created-asc') {
        return parseISO(a.createdAt).getTime() - parseISO(b.createdAt).getTime();
      }
      if (filters.sort === 'priority') {
        return priorityRank[b.priority] - priorityRank[a.priority];
      }
      if (filters.sort === 'sla-risk') {
        return parseISO(a.slaDueAt).getTime() - parseISO(b.slaDueAt).getTime();
      }
      return parseISO(b.createdAt).getTime() - parseISO(a.createdAt).getTime();
    });
}

export function getSlaState(ticket: Ticket, now = new Date('2026-05-21T10:00:00-04:00')) {
  const due = parseISO(ticket.slaDueAt);
  if (ticket.status === 'resolved') return { label: 'Resolved', tone: 'neutral' as const };
  if (isBefore(due, now)) return { label: 'Overdue', tone: 'danger' as const };

  const hours = differenceInHours(due, now);
  if (hours <= 4) return { label: `Due in ${Math.max(hours, 1)}h`, tone: 'danger' as const };
  if (hours <= 12) return { label: `Due in ${hours}h`, tone: 'warning' as const };
  return { label: format(due, 'MMM d, h:mm a'), tone: 'good' as const };
}

export function formatDateTime(value: string) {
  return format(parseISO(value), 'MMM d, h:mm a');
}

export function calculateMetrics(tickets: Ticket[]) {
  return {
    openTickets: tickets.filter((ticket) => ticket.status !== 'resolved').length,
    urgentTickets: tickets.filter((ticket) => ticket.priority === 'urgent' && ticket.status !== 'resolved').length,
    avgResponse: '1h 42m',
    resolvedThisWeek: tickets.filter((ticket) => ticket.status === 'resolved').length,
  };
}

export function activityFeed(tickets: Ticket[]) {
  return tickets
    .flatMap((ticket) => [
      ...ticket.messages.map((message) => ({
        id: message.id,
        title: `${message.author} added a ${message.role === 'agent' ? 'reply' : 'message'}`,
        subtitle: `${ticket.id} · ${ticket.subject}`,
        createdAt: message.createdAt,
      })),
      ...ticket.notes.map((note) => ({
        id: note.id,
        title: `${note.author} added an internal note`,
        subtitle: `${ticket.id} · ${ticket.subject}`,
        createdAt: note.createdAt,
      })),
    ])
    .sort((a, b) => parseISO(b.createdAt).getTime() - parseISO(a.createdAt).getTime())
    .slice(0, 6);
}
