import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DEMO_ROUTES } from '@/lib/demo-routes';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { Route } from '@/types';
import GPXPreview from '@/components/GPXPreview';
import RouteMapWrapper from '@/components/RouteMapWrapper';

async function getRoute(id: string): Promise<Route | null> {
  if (!isSupabaseConfigured()) {
    return DEMO_ROUTES.find((r) => r.id === id) ?? null;
  }

  const { data } = await supabase.from('routes').select('*').eq('id', id).single();
  if (data) return data as Route;

  return DEMO_ROUTES.find((r) => r.id === id) ?? null;
}

const DIFFICULTY_LABEL = { easy: 'Easy', moderate: 'Moderate', hard: 'Hard' };
const DIFFICULTY_COLOUR = {
  easy: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  moderate: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  hard: 'text-red-400 bg-red-400/10 border-red-400/20',
};

export default async function RoutePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const route = await getRoute(id);
  if (!route) notFound();

  const isDemo = !route.gpx_url;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back */}
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-white mb-8 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        All routes
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
        {/* Map */}
        <div className="space-y-6">
          <div style={{ height: 500 }}>
            {isDemo ? (
              <div className="h-full bg-[#111118] rounded-2xl flex flex-col items-center justify-center gap-4 border border-white/5">
                <GPXPreview
                  gpxUrl=""
                  name={route.name}
                  shapeCategory={route.shape_category}
                  size={240}
                />
                <p className="text-xs text-gray-600">Map available once GPX file is uploaded</p>
              </div>
            ) : (
              <RouteMapWrapper gpxUrl={route.gpx_url} className="h-full" />
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Title */}
          <div>
            <h1 className="text-2xl font-bold text-white">{route.name}</h1>
            <p className="text-sm text-gray-500 mt-1">{route.area}</p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#111118] border border-[#1e1e2e] rounded-xl p-4">
              <div className="text-2xl font-bold text-[#fc4c02]">{route.distance_km}</div>
              <div className="text-xs text-gray-500 mt-0.5">kilometres</div>
            </div>
            {route.elevation_gain_m != null && (
              <div className="bg-[#111118] border border-[#1e1e2e] rounded-xl p-4">
                <div className="text-2xl font-bold text-white">{route.elevation_gain_m}</div>
                <div className="text-xs text-gray-500 mt-0.5">metres elevation</div>
              </div>
            )}
            <div className="bg-[#111118] border border-[#1e1e2e] rounded-xl p-4">
              <div className={`text-sm font-semibold capitalize px-2 py-0.5 rounded-full border inline-flex ${DIFFICULTY_COLOUR[route.difficulty]}`}>
                {DIFFICULTY_LABEL[route.difficulty]}
              </div>
              <div className="text-xs text-gray-500 mt-1.5">difficulty</div>
            </div>
            <div className="bg-[#111118] border border-[#1e1e2e] rounded-xl p-4">
              <div className="text-sm font-semibold text-white capitalize">{route.activity_type}</div>
              <div className="text-xs text-gray-500 mt-0.5">activity type</div>
            </div>
          </div>

          {/* Description */}
          {route.description && (
            <div className="bg-[#111118] border border-[#1e1e2e] rounded-xl p-4">
              <h2 className="text-xs text-gray-500 uppercase tracking-wider mb-2">About this route</h2>
              <p className="text-sm text-gray-300 leading-relaxed">{route.description}</p>
            </div>
          )}

          {/* Tags */}
          {route.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {route.tags.map((tag) => (
                <span key={tag} className="text-xs text-gray-500 bg-white/5 border border-white/10 px-2 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Download */}
          {isDemo ? (
            <div className="bg-[#111118] border border-dashed border-white/10 rounded-xl p-5 text-center">
              <p className="text-sm text-gray-500 mb-1">GPX file not yet available</p>
              <p className="text-xs text-gray-600">Routes are being added — check back soon</p>
            </div>
          ) : (
            <a
              href={route.gpx_url}
              download={`${route.name.replace(/\s+/g, '-').toLowerCase()}.gpx`}
              className="flex items-center justify-center gap-3 w-full bg-[#fc4c02] hover:bg-[#e04400] text-white font-semibold py-4 px-6 rounded-xl transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              Download GPX for Garmin
            </a>
          )}

          {/* Garmin instructions */}
          <details className="group bg-[#111118] border border-[#1e1e2e] rounded-xl overflow-hidden">
            <summary className="px-4 py-3 text-sm text-gray-400 cursor-pointer hover:text-white flex items-center justify-between">
              <span>How to load onto your Garmin</span>
              <svg className="w-4 h-4 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <ol className="px-4 pb-4 pt-1 space-y-2 text-sm text-gray-400 list-decimal list-inside">
              <li>Download the GPX file to your computer</li>
              <li>Connect your Garmin watch via USB</li>
              <li>Copy the GPX file to <code className="text-xs bg-white/5 px-1 py-0.5 rounded">Garmin/NewFiles</code> folder</li>
              <li>Safely eject and start navigation from your watch</li>
              <li>Complete the route and sync to Strava to reveal the art</li>
            </ol>
          </details>
        </div>
      </div>
    </div>
  );
}
