import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <p className="font-mono text-volt text-sm tracking-widest uppercase mb-4">404</p>
      <h1 className="font-display text-5xl md:text-7xl font-black tracking-tight text-ink-100 mb-4">
        Page not found
      </h1>
      <p className="text-ink-400 text-lg max-w-md mb-8">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="px-8 py-3.5 bg-volt text-ink-900 font-display font-bold rounded-xl hover:bg-volt-dark transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
