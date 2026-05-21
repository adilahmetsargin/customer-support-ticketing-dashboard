import { CheckCircle2, X } from 'lucide-react';

export function Toast({ message, onDismiss }: { message: string | null; onDismiss: () => void }) {
  if (!message) return null;

  return (
    <div role="status" className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded bg-ink px-4 py-3 text-sm text-white shadow-soft">
      <CheckCircle2 className="h-5 w-5 text-emerald-300" aria-hidden="true" />
      <span className="flex-1">{message}</span>
      <button aria-label="Dismiss notification" className="focus-ring rounded p-1 hover:bg-white/10" onClick={onDismiss}>
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
