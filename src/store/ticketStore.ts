import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockTickets } from '../data/mockTickets';
import type { Ticket, TicketDraft, TicketPriority, TicketStatus } from '../types/ticket';

type TicketStore = {
  tickets: Ticket[];
  selectedTicketId: string;
  toast: string | null;
  setSelectedTicket: (id: string) => void;
  dismissToast: () => void;
  createTicket: (draft: TicketDraft) => string;
  updateTicket: (id: string, updates: Pick<Ticket, 'status' | 'priority' | 'assignee'>) => void;
  addReply: (id: string, body: string) => void;
  addInternalNote: (id: string, body: string) => void;
  resetForTests: () => void;
};

const now = () => new Date().toISOString();

export const useTicketStore = create<TicketStore>()(
  persist(
    (set, get) => ({
      tickets: mockTickets,
      selectedTicketId: mockTickets[0].id,
      toast: null,
      setSelectedTicket: (id) => set({ selectedTicketId: id }),
      dismissToast: () => set({ toast: null }),
      createTicket: (draft) => {
        const nextNumber =
          Math.max(...get().tickets.map((ticket) => Number(ticket.id.replace('SUP-', '')))) + 1;
        const id = `SUP-${nextNumber}`;
        const ticket: Ticket = {
          id,
          customerName: draft.customerName,
          customerEmail: draft.customerEmail,
          company: draft.company || 'Unassigned account',
          subject: draft.subject,
          description: draft.description,
          priority: draft.priority,
          channel: draft.channel,
          assignee: draft.assignee,
          status: 'open',
          createdAt: now(),
          updatedAt: now(),
          slaDueAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
          messages: [
            {
              id: `${id}-m-1`,
              author: draft.customerName,
              role: 'customer',
              body: draft.description,
              createdAt: now(),
            },
          ],
          notes: [],
        };
        set((state) => ({
          tickets: [ticket, ...state.tickets],
          selectedTicketId: id,
          toast: `${id} created for ${draft.customerName}`,
        }));
        return id;
      },
      updateTicket: (id, updates) =>
        set((state) => ({
          tickets: state.tickets.map((ticket) =>
            ticket.id === id ? { ...ticket, ...updates, updatedAt: now() } : ticket,
          ),
          toast: `${id} updated`,
        })),
      addReply: (id, body) =>
        set((state) => ({
          tickets: state.tickets.map((ticket) =>
            ticket.id === id
              ? {
                  ...ticket,
                  updatedAt: now(),
                  messages: [
                    ...ticket.messages,
                    {
                      id: `${id}-m-${ticket.messages.length + 1}`,
                      author: ticket.assignee,
                      role: 'agent',
                      body,
                      createdAt: now(),
                    },
                  ],
                }
              : ticket,
          ),
          toast: `Reply added to ${id}`,
        })),
      addInternalNote: (id, body) =>
        set((state) => ({
          tickets: state.tickets.map((ticket) =>
            ticket.id === id
              ? {
                  ...ticket,
                  updatedAt: now(),
                  notes: [
                    ...ticket.notes,
                    {
                      id: `${id}-n-${ticket.notes.length + 1}`,
                      author: ticket.assignee,
                      body,
                      createdAt: now(),
                    },
                  ],
                }
              : ticket,
          ),
          toast: `Internal note added to ${id}`,
        })),
      resetForTests: () => set({ tickets: mockTickets, selectedTicketId: mockTickets[0].id, toast: null }),
    }),
    {
      name: 'support-ticket-dashboard',
      partialize: (state) => ({ tickets: state.tickets, selectedTicketId: state.selectedTicketId }),
    },
  ),
);

export const statusOptions: TicketStatus[] = ['open', 'pending', 'waiting', 'resolved'];
export const priorityOptions: TicketPriority[] = ['urgent', 'high', 'medium', 'low'];
