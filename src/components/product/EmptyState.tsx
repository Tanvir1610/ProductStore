import Link from 'next/link';

interface Props {
  icon?: string;
  message: string;
  action?: { label: string; href: string };
}

export default function EmptyState({
  icon = '◎',
  message,
  action,
}: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
      <span className="text-5xl text-ink-600 select-none">{icon}</span>
      <p className="text-ink-400 text-base max-w-sm leading-relaxed">{message}</p>
      {action && (
        <Link
          href={action.href}
          className="mt-2 px-6 py-2.5 bg-volt text-ink-900 font-display font-bold rounded-lg hover:bg-volt-dark transition-colors text-sm"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}
