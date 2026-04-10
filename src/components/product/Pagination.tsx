import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Props {
  page: number;
  total: number;
  pageSize: number;
  hasMore: boolean;
  searchParams: Record<string, string | undefined>;
}

export default function Pagination({ page, total, pageSize, hasMore, searchParams }: Props) {
  const totalPages = Math.ceil(total / pageSize);
  if (totalPages <= 1) return null;

  const buildHref = (p: number) => {
    const params = new URLSearchParams();
    Object.entries(searchParams).forEach(([k, v]) => v && k !== 'page' && params.set(k, v));
    params.set('page', String(p));
    return `?${params}`;
  };

  // Show at most 5 page numbers
  const pages: number[] = [];
  const delta = 2;
  for (let i = Math.max(1, page - delta); i <= Math.min(totalPages, page + delta); i++) {
    pages.push(i);
  }

  return (
    <nav className="flex items-center justify-center gap-1 mt-12" aria-label="Pagination">
      {/* Prev */}
      {page > 1 ? (
        <Link
          href={buildHref(page - 1)}
          className="flex items-center gap-1 px-3 py-2 rounded-lg bg-ink-800 border border-ink-700 text-ink-300 hover:border-volt/50 hover:text-volt text-sm transition-all"
        >
          <ChevronLeft size={14} />
          Prev
        </Link>
      ) : (
        <span className="flex items-center gap-1 px-3 py-2 rounded-lg bg-ink-800 border border-ink-700 text-ink-600 text-sm cursor-not-allowed">
          <ChevronLeft size={14} />
          Prev
        </span>
      )}

      {/* First page + ellipsis */}
      {pages[0] > 1 && (
        <>
          <Link href={buildHref(1)} className={pageClass(1 === page)}>1</Link>
          {pages[0] > 2 && <span className="px-2 text-ink-500">…</span>}
        </>
      )}

      {pages.map(p => (
        <Link key={p} href={buildHref(p)} className={pageClass(p === page)}>
          {p}
        </Link>
      ))}

      {/* Last page + ellipsis */}
      {pages[pages.length - 1] < totalPages && (
        <>
          {pages[pages.length - 1] < totalPages - 1 && (
            <span className="px-2 text-ink-500">…</span>
          )}
          <Link href={buildHref(totalPages)} className={pageClass(totalPages === page)}>
            {totalPages}
          </Link>
        </>
      )}

      {/* Next */}
      {hasMore ? (
        <Link
          href={buildHref(page + 1)}
          className="flex items-center gap-1 px-3 py-2 rounded-lg bg-ink-800 border border-ink-700 text-ink-300 hover:border-volt/50 hover:text-volt text-sm transition-all"
        >
          Next
          <ChevronRight size={14} />
        </Link>
      ) : (
        <span className="flex items-center gap-1 px-3 py-2 rounded-lg bg-ink-800 border border-ink-700 text-ink-600 text-sm cursor-not-allowed">
          Next
          <ChevronRight size={14} />
        </span>
      )}
    </nav>
  );
}

const pageClass = (active: boolean) =>
  cn(
    'w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium border transition-all',
    active
      ? 'bg-volt text-ink-900 border-volt font-bold'
      : 'bg-ink-800 border-ink-700 text-ink-300 hover:border-volt/50 hover:text-volt',
  );
