import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { filterAndSortTickets } from './lib/ticketUtils';
import { mockTickets } from './data/mockTickets';
import { useTicketStore } from './store/ticketStore';
import type { TicketFilters } from './types/ticket';

const defaultFilters: TicketFilters = {
  search: '',
  status: 'all',
  priority: 'all',
  assignee: 'all',
  channel: 'all',
  sort: 'created-desc',
};

beforeEach(() => {
  localStorage.clear();
  useTicketStore.getState().resetForTests();
});

test('filters tickets by search term and priority', () => {
  const results = filterAndSortTickets(mockTickets, { ...defaultFilters, search: 'sso', priority: 'high' });
  expect(results).toHaveLength(1);
  expect(results[0].id).toBe('SUP-1047');
});

test('shows validation messages when creating a ticket with incomplete fields', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('button', { name: /new ticket/i }));
  await user.click(screen.getByRole('button', { name: /^create ticket$/i }));

  expect(await screen.findByText('Enter the customer name.')).toBeInTheDocument();
  expect(screen.getByText('Enter a valid customer email.')).toBeInTheDocument();
  expect(screen.getByText('Use a specific subject with at least 8 characters.')).toBeInTheDocument();
  expect(screen.getByText('Describe the issue in at least 20 characters.')).toBeInTheDocument();
});

test('creates a ticket from valid form data', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('button', { name: /new ticket/i }));
  const dialog = screen.getByRole('dialog', { name: /create ticket/i });
  await user.type(within(dialog).getByLabelText(/customer name/i), 'Mina Torres');
  await user.type(within(dialog).getByLabelText(/customer email/i), 'mina@atlasbank.com');
  await user.type(within(dialog).getByLabelText(/company/i), 'Atlas Bank');
  await user.type(within(dialog).getByLabelText(/subject/i), 'ACH batch approval queue is delayed');
  await user.type(within(dialog).getByLabelText(/description/i), 'Approvers are not seeing ACH batches that were submitted this morning.');
  await user.selectOptions(within(dialog).getByLabelText(/priority/i), 'high');
  await user.selectOptions(within(dialog).getByLabelText(/channel/i), 'portal');
  await user.click(within(dialog).getByRole('button', { name: /^create ticket$/i }));

  expect(await screen.findByText(/created for Mina Torres/i)).toBeInTheDocument();
  expect(screen.getAllByText('ACH batch approval queue is delayed').length).toBeGreaterThan(0);
});

test('updates status and assignee from the detail panel', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.selectOptions(screen.getByLabelText(/update status/i), 'resolved');
  await user.selectOptions(screen.getByLabelText(/update assignee/i), 'Jordan Lee');

  expect(screen.getByText('SUP-1048 updated')).toBeInTheDocument();
  const detail = screen.getByLabelText('Ticket detail');
  expect(within(detail).getByDisplayValue('resolved')).toBeInTheDocument();
  expect(within(detail).getByDisplayValue('Jordan Lee')).toBeInTheDocument();
});

test('adds an internal note and customer-facing reply', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.type(screen.getByLabelText(/add internal note/i), 'Finance export owner is reviewing the surcharge mapping.');
  await user.click(screen.getByRole('button', { name: /add internal note/i }));
  expect(screen.getByText('Finance export owner is reviewing the surcharge mapping.')).toBeInTheDocument();

  await user.type(screen.getByLabelText(/add reply/i), 'We found the mapping issue and will send a corrected export shortly.');
  await user.click(screen.getByRole('button', { name: /add reply/i }));
  expect(screen.getByText('We found the mapping issue and will send a corrected export shortly.')).toBeInTheDocument();
});
