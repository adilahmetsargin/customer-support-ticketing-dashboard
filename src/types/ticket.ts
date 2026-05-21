export type TicketStatus = 'open' | 'pending' | 'waiting' | 'resolved';
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TicketChannel = 'email' | 'chat' | 'phone' | 'portal';

export type ConversationMessage = {
  id: string;
  author: string;
  role: 'customer' | 'agent' | 'system';
  body: string;
  createdAt: string;
};

export type InternalNote = {
  id: string;
  author: string;
  body: string;
  createdAt: string;
};

export type Ticket = {
  id: string;
  customerName: string;
  customerEmail: string;
  company: string;
  subject: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  channel: TicketChannel;
  assignee: string;
  createdAt: string;
  updatedAt: string;
  slaDueAt: string;
  messages: ConversationMessage[];
  notes: InternalNote[];
};

export type TicketDraft = {
  customerName: string;
  customerEmail: string;
  company?: string;
  subject: string;
  description: string;
  priority: TicketPriority;
  channel: TicketChannel;
  assignee: string;
};

export type SortOption = 'created-desc' | 'created-asc' | 'priority' | 'sla-risk';

export type TicketFilters = {
  search: string;
  status: 'all' | TicketStatus;
  priority: 'all' | TicketPriority;
  assignee: 'all' | string;
  channel: 'all' | TicketChannel;
  sort: SortOption;
};
