import { Plus, RefreshCw, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CreateTicketModal } from './components/CreateTicketModal';
import { DashboardOverview } from './components/DashboardOverview';
import { TicketDetail } from './components/TicketDetail';
import { TicketList } from './components/TicketList';
import { Toast } from './components/Toast';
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

export default function App() {
  const [isCreateOpen, setCreateOpen] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [filters, setFilters] = useState<TicketFilters>(defaultFilters);
  const tickets = useTicketStore((state) => state.tickets);
  const selectedTicketId = useTicketStore((state) => state.selectedTicketId);
  const setSelectedTicket = useTicketStore((state) => state.setSelectedTicket);
  const toast = useTicketStore((state) => state.toast);
  const dismissToast = useTicketStore((state) => state.dismissToast);
  const selectedTicket = useMemo(() => tickets.find((ticket) => ticket.id === selectedTicketId), [tickets, selectedTicketId]);

  const refreshQueue = () => {
    setLoading(true);
    setHasError(false);
    window.setTimeout(() => setLoading(false), 450);
  };

  return (
    <div className="min-h-screen bg-cloud">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <nav className="border-b border-line bg-white px-5 py-4 lg:w-64 lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded bg-brand text-white">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-semibold text-ink">Northstar Support</p>
              <p className="text-sm text-slate-500">Operations console</p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-2 lg:grid-cols-1">
            <a className="rounded bg-slate-100 px-3 py-2 text-sm font-semibold text-ink" href="#overview">Overview</a>
            <a className="rounded px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100" href="#queue">Ticket queue</a>
          </div>
        </nav>

        <main className="flex-1 overflow-hidden">
          <header className="border-b border-line bg-white px-5 py-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-ink">Support command center</h1>
                <p className="text-sm text-slate-500">Prioritize customer conversations, protect SLAs, and keep owners aligned.</p>
              </div>
              <div className="flex gap-2">
                <button className="focus-ring inline-flex items-center gap-2 rounded border border-line px-3 py-2 text-sm font-semibold hover:bg-slate-50" onClick={refreshQueue}>
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  Refresh
                </button>
                <button className="focus-ring inline-flex items-center gap-2 rounded bg-brand px-3 py-2 text-sm font-semibold text-white hover:bg-brand/90" onClick={() => setCreateOpen(true)}>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  New ticket
                </button>
              </div>
            </div>
          </header>

          <div className="space-y-6 p-5" id="overview">
            <DashboardOverview tickets={tickets} />

            <div id="queue" className="grid gap-5 2xl:grid-cols-[minmax(0,1fr)_560px]">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-ink">Ticket queue</h2>
                  <button className="focus-ring rounded px-2 py-1 text-sm font-semibold text-brand hover:bg-cyan-50" onClick={() => setFilters(defaultFilters)}>
                    Clear filters
                  </button>
                </div>

                {isLoading ? (
                  <div className="rounded border border-line bg-white p-10 text-center shadow-sm">
                    <p className="font-semibold text-ink">Loading queue...</p>
                    <p className="mt-1 text-sm text-slate-500">Checking for the latest support activity.</p>
                  </div>
                ) : hasError ? (
                  <div className="rounded border border-rose/30 bg-white p-10 text-center shadow-sm">
                    <p className="font-semibold text-rose">Queue failed to load.</p>
                    <button className="focus-ring mt-3 rounded bg-brand px-3 py-2 text-sm font-semibold text-white" onClick={() => setHasError(false)}>
                      Try again
                    </button>
                  </div>
                ) : (
                  <TicketList tickets={tickets} filters={filters} onFiltersChange={setFilters} selectedTicketId={selectedTicketId} onSelectTicket={setSelectedTicket} />
                )}
              </div>
              <TicketDetail ticket={selectedTicket} />
            </div>
          </div>
        </main>
      </div>

      <CreateTicketModal isOpen={isCreateOpen} onClose={() => setCreateOpen(false)} />
      <Toast message={toast} onDismiss={dismissToast} />
    </div>
  );
}
