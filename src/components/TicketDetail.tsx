import { Mail, MessageSquareText, NotebookPen, Phone, UserRound } from 'lucide-react';
import { useState } from 'react';
import { assignees } from '../data/mockTickets';
import { formatDateTime, getSlaState } from '../lib/ticketUtils';
import { priorityOptions, statusOptions, useTicketStore } from '../store/ticketStore';
import type { Ticket, TicketChannel, TicketPriority, TicketStatus } from '../types/ticket';
import { Badge, ChannelBadge, PriorityBadge, StatusBadge } from './Badge';

const selectClass = 'mt-1 w-full rounded border border-line bg-white px-3 py-2 text-sm focus-ring';
const textareaClass = 'w-full rounded border border-line bg-white px-3 py-2 text-sm focus-ring';

const channelIcons: Record<TicketChannel, typeof Mail> = {
  email: Mail,
  chat: MessageSquareText,
  phone: Phone,
  portal: UserRound,
};

export function TicketDetail({ ticket }: { ticket?: Ticket }) {
  const updateTicket = useTicketStore((state) => state.updateTicket);
  const addReply = useTicketStore((state) => state.addReply);
  const addInternalNote = useTicketStore((state) => state.addInternalNote);
  const [reply, setReply] = useState('');
  const [note, setNote] = useState('');

  if (!ticket) {
    return (
      <aside className="rounded border border-line bg-white p-6 shadow-sm">
        <p className="font-semibold text-ink">Select a ticket</p>
        <p className="mt-1 text-sm text-slate-500">Choose a conversation from the queue to view customer details.</p>
      </aside>
    );
  }

  const sla = getSlaState(ticket);
  const ChannelIcon = channelIcons[ticket.channel];

  return (
    <aside className="space-y-5 rounded border border-line bg-white p-5 shadow-sm" aria-label="Ticket detail">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-brand">{ticket.id}</p>
          <h2 className="mt-1 text-xl font-semibold text-ink">{ticket.subject}</h2>
          <p className="mt-2 text-sm text-slate-600">{ticket.description}</p>
        </div>
        <Badge tone={sla.tone}>{sla.label}</Badge>
      </div>

      <div className="grid gap-2 sm:grid-cols-4">
        <StatusBadge status={ticket.status} />
        <PriorityBadge priority={ticket.priority} />
        <ChannelBadge channel={ticket.channel} />
        <Badge tone="neutral">{formatDateTime(ticket.createdAt)}</Badge>
      </div>

      <section className="rounded border border-line bg-slate-50 p-4">
        <div className="flex items-start gap-3">
          <ChannelIcon className="mt-1 h-5 w-5 text-brand" aria-hidden="true" />
          <div>
            <h3 className="font-semibold text-ink">{ticket.customerName}</h3>
            <p className="text-sm text-slate-600">{ticket.company}</p>
            <a className="focus-ring mt-1 inline-block rounded text-sm text-brand hover:underline" href={`mailto:${ticket.customerEmail}`}>
              {ticket.customerEmail}
            </a>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Assignment</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <label className="text-sm font-medium text-slate-700">
            Status
            <select
              aria-label="Update status"
              className={selectClass}
              value={ticket.status}
              onChange={(event) =>
                updateTicket(ticket.id, { status: event.target.value as TicketStatus, priority: ticket.priority, assignee: ticket.assignee })
              }
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-slate-700">
            Priority
            <select
              aria-label="Update priority"
              className={selectClass}
              value={ticket.priority}
              onChange={(event) =>
                updateTicket(ticket.id, { status: ticket.status, priority: event.target.value as TicketPriority, assignee: ticket.assignee })
              }
            >
              {priorityOptions.map((priority) => (
                <option key={priority} value={priority}>{priority}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-slate-700">
            Assignee
            <select
              aria-label="Update assignee"
              className={selectClass}
              value={ticket.assignee}
              onChange={(event) =>
                updateTicket(ticket.id, { status: ticket.status, priority: ticket.priority, assignee: event.target.value })
              }
            >
              {assignees.map((assignee) => (
                <option key={assignee}>{assignee}</option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Conversation</h3>
        <div className="mt-3 space-y-3">
          {ticket.messages.map((message) => (
            <article key={message.id} className="rounded border border-line p-3">
              <div className="flex items-center justify-between gap-3">
                <p className="font-medium text-ink">{message.author}</p>
                <p className="text-xs text-slate-500">{formatDateTime(message.createdAt)}</p>
              </div>
              <p className="mt-2 text-sm text-slate-700">{message.body}</p>
            </article>
          ))}
        </div>
        <form
          className="mt-3"
          onSubmit={(event) => {
            event.preventDefault();
            if (!reply.trim()) return;
            addReply(ticket.id, reply.trim());
            setReply('');
          }}
        >
          <label className="sr-only" htmlFor="reply">Add reply</label>
          <textarea id="reply" className={`${textareaClass} min-h-24`} value={reply} onChange={(event) => setReply(event.target.value)} placeholder="Write a customer-facing reply" />
          <button className="focus-ring mt-2 rounded bg-brand px-3 py-2 text-sm font-semibold text-white hover:bg-brand/90" type="submit">
            Add reply
          </button>
        </form>
      </section>

      <section>
        <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
          <NotebookPen className="h-4 w-4" aria-hidden="true" />
          Internal notes
        </h3>
        <div className="mt-3 space-y-3">
          {ticket.notes.length === 0 ? (
            <p className="rounded border border-dashed border-line p-3 text-sm text-slate-500">No internal notes yet.</p>
          ) : (
            ticket.notes.map((item) => (
              <article key={item.id} className="rounded bg-amber-50 p-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-ink">{item.author}</p>
                  <p className="text-xs text-slate-500">{formatDateTime(item.createdAt)}</p>
                </div>
                <p className="mt-2 text-sm text-slate-700">{item.body}</p>
              </article>
            ))
          )}
        </div>
        <form
          className="mt-3"
          onSubmit={(event) => {
            event.preventDefault();
            if (!note.trim()) return;
            addInternalNote(ticket.id, note.trim());
            setNote('');
          }}
        >
          <label className="sr-only" htmlFor="note">Add internal note</label>
          <textarea id="note" className={`${textareaClass} min-h-20`} value={note} onChange={(event) => setNote(event.target.value)} placeholder="Add context for the support team" />
          <button className="focus-ring mt-2 rounded border border-line px-3 py-2 text-sm font-semibold hover:bg-slate-50" type="submit">
            Add internal note
          </button>
        </form>
      </section>
    </aside>
  );
}
