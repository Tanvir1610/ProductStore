import { cn } from '@/lib/utils';
import { type ButtonHTMLAttributes, forwardRef } from 'react';

// ─── Button ───────────────────────────────────────────────────────────────────

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading, children, className, disabled, ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center gap-2 font-display font-semibold rounded-lg transition-all duration-150 active:scale-95 disabled:opacity-50 disabled:pointer-events-none';

    const variants = {
      primary:   'bg-volt text-ink-900 hover:bg-volt-dark',
      secondary: 'bg-ink-800 text-ink-100 hover:bg-ink-700 border border-ink-700 hover:border-ink-500',
      ghost:     'text-ink-300 hover:text-ink-100 hover:bg-ink-800',
      danger:    'bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-5 py-2.5 text-sm',
      lg: 'px-7 py-3.5 text-base',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {loading && (
          <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {children}
      </button>
    );
  },
);
Button.displayName = 'Button';

// ─── Badge ────────────────────────────────────────────────────────────────────

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'volt' | 'neutral' | 'success' | 'danger';
  className?: string;
}

export function Badge({ children, variant = 'neutral', className }: BadgeProps) {
  const variants = {
    volt:    'bg-volt/15 text-volt border border-volt/20',
    neutral: 'bg-ink-800 text-ink-300 border border-ink-700',
    success: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
    danger:  'bg-red-500/10 text-red-400 border border-red-500/20',
  };
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold', variants[variant], className)}>
      {children}
    </span>
  );
}

// ─── StarRating ───────────────────────────────────────────────────────────────

export function StarRating({ rating, showValue = true }: { rating: number; showValue?: boolean }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map(star => (
          <svg
            key={star}
            viewBox="0 0 12 12"
            className={`w-3 h-3 ${star <= Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'fill-ink-700 text-ink-700'}`}
          >
            <path d="M6 0l1.545 3.29L11 3.82l-2.5 2.567.59 3.613L6 8.29l-3.09 1.71.59-3.613L1 3.82l3.455-.53z" />
          </svg>
        ))}
      </div>
      {showValue && (
        <span className="text-ink-400 text-xs font-mono">{rating.toFixed(1)}</span>
      )}
    </div>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('skeleton rounded-md', className)} />;
}
