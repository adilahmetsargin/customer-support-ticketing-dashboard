import { zodResolver } from '@hookform/resolvers/zod';
import { X } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { assignees } from '../data/mockTickets';
import { createTicketSchema, type CreateTicketFormValues } from '../lib/schema';
import { useTicketStore } from '../store/ticketStore';

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const inputClass = 'mt-1 w-full rounded border border-line bg-white px-3 py-2 text-sm focus-ring';
const labelClass = 'text-sm font-medium text-slate-700';
const errorClass = 'mt-1 text-sm text-rose';

export function CreateTicketModal({ isOpen, onClose }: Props) {
  const createTicket = useTicketStore((state) => state.createTicket);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateTicketFormValues>({
    resolver: zodResolver(createTicketSchema),
    defaultValues: {
      priority: 'medium',
      channel: 'email',
      assignee: assignees[0],
    },
  });

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const onSubmit = (values: CreateTicketFormValues) => {
    createTicket(values);
    reset();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/45 p-4" aria-modal="true" role="dialog" aria-labelledby="create-ticket-title">
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded bg-white shadow-soft">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <h2 id="create-ticket-title" className="text-lg font-semibold text-ink">
              Create ticket
            </h2>
            <p className="text-sm text-slate-500">Capture a customer issue and route it to the right owner.</p>
          </div>
          <button className="focus-ring rounded p-2 hover:bg-slate-100" onClick={onClose} aria-label="Close create ticket modal">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 p-5 sm:grid-cols-2" noValidate>
          <div>
            <label className={labelClass} htmlFor="customerName">Customer name</label>
            <input id="customerName" className={inputClass} {...register('customerName')} />
            {errors.customerName && <p className={errorClass}>{errors.customerName.message}</p>}
          </div>

          <div>
            <label className={labelClass} htmlFor="customerEmail">Customer email</label>
            <input id="customerEmail" type="email" className={inputClass} {...register('customerEmail')} />
            {errors.customerEmail && <p className={errorClass}>{errors.customerEmail.message}</p>}
          </div>

          <div>
            <label className={labelClass} htmlFor="company">Company</label>
            <input id="company" className={inputClass} {...register('company')} />
          </div>

          <div>
            <label className={labelClass} htmlFor="assignee">Assignee</label>
            <select id="assignee" className={inputClass} {...register('assignee')}>
              {assignees.map((assignee) => (
                <option key={assignee}>{assignee}</option>
              ))}
            </select>
            {errors.assignee && <p className={errorClass}>{errors.assignee.message}</p>}
          </div>

          <div>
            <label className={labelClass} htmlFor="priority">Priority</label>
            <select id="priority" className={inputClass} {...register('priority')}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="channel">Channel</label>
            <select id="channel" className={inputClass} {...register('channel')}>
              <option value="email">Email</option>
              <option value="chat">Chat</option>
              <option value="phone">Phone</option>
              <option value="portal">Portal</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="subject">Subject</label>
            <input id="subject" className={inputClass} {...register('subject')} />
            {errors.subject && <p className={errorClass}>{errors.subject.message}</p>}
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="description">Description</label>
            <textarea id="description" className={`${inputClass} min-h-28`} {...register('description')} />
            {errors.description && <p className={errorClass}>{errors.description.message}</p>}
          </div>

          <div className="flex justify-end gap-3 border-t border-line pt-4 sm:col-span-2">
            <button type="button" className="focus-ring rounded border border-line px-4 py-2 text-sm font-semibold hover:bg-slate-50" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="focus-ring rounded bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand/90" disabled={isSubmitting}>
              Create ticket
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
