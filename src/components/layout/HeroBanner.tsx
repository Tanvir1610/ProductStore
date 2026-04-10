import Link from 'next/link';
import { ArrowRight, Zap } from 'lucide-react';

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-ink-900 border-b border-ink-800" id="hero">
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      {/* Volt glow blob */}
      <div className="absolute top-0 left-1/4 w-[700px] h-[400px] bg-volt/8 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-volt/5 blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-volt/10 border border-volt/20 mb-6 animate-fade-up"
            style={{ animationDelay: '0ms', opacity: 0, animationFillMode: 'forwards' }}
          >
            <Zap size={12} className="text-volt" />
            <span className="font-mono text-volt text-xs tracking-widest uppercase">
              Free shipping over $99
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-display text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[0.95] mb-6 animate-fade-up"
            style={{ animationDelay: '80ms', opacity: 0, animationFillMode: 'forwards' }}
          >
            Discover.
            <br />
            <span className="text-volt">Curated.</span>
            <br />
            Delivered.
          </h1>

          {/* Subheadline */}
          <p
            className="text-ink-300 text-lg md:text-xl leading-relaxed max-w-xl mb-10 animate-fade-up"
            style={{ animationDelay: '160ms', opacity: 0, animationFillMode: 'forwards' }}
          >
            Hundreds of products across every category — electronics, fashion,
            beauty and more. All in one place.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-3 animate-fade-up"
            style={{ animationDelay: '240ms', opacity: 0, animationFillMode: 'forwards' }}
          >
            <Link
              href="/#products"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-volt text-ink-900 font-display font-bold rounded-lg hover:bg-volt-dark active:scale-95 transition-all duration-150"
            >
              Shop Now
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/search"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-ink-600 text-ink-100 font-display font-semibold rounded-lg hover:border-volt hover:text-volt transition-all duration-150"
            >
              Browse All
            </Link>
          </div>

          {/* Stats */}
          <div
            className="flex flex-wrap gap-8 mt-14 animate-fade-up"
            style={{ animationDelay: '320ms', opacity: 0, animationFillMode: 'forwards' }}
          >
            {[
              { value: '190+', label: 'Products' },
              { value: '25+', label: 'Categories' },
              { value: '4.5★', label: 'Avg rating' },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="font-display text-2xl font-black text-volt">{value}</p>
                <p className="text-ink-400 text-sm mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
