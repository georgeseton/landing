import { DEMO_ROUTES } from '@/lib/demo-routes';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { Route } from '@/types';
import RouteGrid from '@/components/RouteGrid';
import Link from 'next/link';

async function getRoutes(): Promise<Route[]> {
  if (!isSupabaseConfigured()) return DEMO_ROUTES;

  const { data, error } = await supabase
    .from('routes')
    .select('*')
    .order('created_at', { ascending: false });

  if (error || !data || data.length === 0) return DEMO_ROUTES;
  return data as Route[];
}

const STATS = [
  { value: 'Manchester', label: 'City focus' },
  { value: 'GPX', label: 'Garmin ready' },
  { value: 'Free', label: 'Always' },
];

export default async function HomePage() {
  const routes = await getRoutes();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pt-16 pb-20 sm:pt-24 sm:pb-28">
        {/* Background grid */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(252,76,2,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(252,76,2,0.03) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(ellipse, #fc4c02 0%, transparent 70%)' }}
        />

        <div className="relative max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-[#fc4c02]/10 border border-[#fc4c02]/20 rounded-full px-3 py-1 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#fc4c02] animate-pulse" />
            <span className="text-xs text-[#fc4c02] font-medium">Manchester, UK</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight mb-5">
            Run your art across{' '}
            <span className="text-[#fc4c02]">Manchester</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-400 max-w-xl mx-auto leading-relaxed mb-8">
            Discover GPS art routes that trace shapes, animals and symbols across
            the streets of Manchester. Download to your Garmin and let Strava
            reveal the artwork.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#routes"
              className="inline-flex items-center justify-center gap-2 bg-[#fc4c02] hover:bg-[#e04400] text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Browse routes
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium px-6 py-3 rounded-xl transition-colors"
            >
              How it works
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-12 flex justify-center gap-8 sm:gap-16">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-white">{s.value}</div>
                <div className="text-xs text-gray-600 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Route grid */}
      <section id="routes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {!isSupabaseConfigured() && (
          <div className="mb-8 bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 text-sm text-amber-400/80 flex gap-3">
            <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
            </svg>
            <div>
              <strong className="font-medium">Demo mode</strong> — Supabase is not configured. Connect a database to manage real routes.{' '}
              <Link href="/admin" className="underline hover:text-amber-300">Set up →</Link>
            </div>
          </div>
        )}

        <RouteGrid routes={routes} />
      </section>
    </>
  );
}
