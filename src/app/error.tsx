'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[GlobalError]', error);
  }, [error]);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 gap-6">
      <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
        <AlertTriangle size={28} className="text-red-400" />
      </div>
      <div>
        <h1 className="font-display text-3xl font-black text-ink-100 mb-2">
          Something went wrong
        </h1>
        <p className="text-ink-400 max-w-sm">
          {error.message ?? 'An unexpected error occurred. Please try again.'}
        </p>
      </div>
      <button
        onClick={reset}
        className="inline-flex items-center gap-2 px-6 py-3 bg-volt text-ink-900 font-display font-bold rounded-xl hover:bg-volt-dark transition-colors"
      >
        <RefreshCw size={15} />
        Try again
      </button>
    </div>
  );
}
