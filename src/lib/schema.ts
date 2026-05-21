import { z } from 'zod';

export const createTicketSchema = z.object({
  customerName: z.string().min(2, 'Enter the customer name.'),
  customerEmail: z.string().email('Enter a valid customer email.'),
  company: z.string().optional(),
  subject: z.string().min(8, 'Use a specific subject with at least 8 characters.'),
  description: z.string().min(20, 'Describe the issue in at least 20 characters.'),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  channel: z.enum(['email', 'chat', 'phone', 'portal']),
  assignee: z.string().min(1, 'Choose an assignee.'),
});

export type CreateTicketFormValues = z.infer<typeof createTicketSchema>;
