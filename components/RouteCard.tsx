import Link from 'next/link';
import { Route } from '@/types';
import GPXPreview from './GPXPreview';

const DIFFICULTY_COLOURS = {
  easy: 'text-emerald-400 bg-emerald-400/10',
  moderate: 'text-amber-400 bg-amber-400/10',
  hard: 'text-red-400 bg-red-400/10',
};

const ACTIVITY_ICONS = {
  run: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-label="Run">
      <path d="M13.5 5.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7z" />
    </svg>
  ),
  cycle: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-label="Cycle">
      <path d="M15.5 5.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5 12c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8.5c-1.9 0-3.5-1.6-3.5-3.5S3.1 13.5 5 13.5 8.5 15.1 8.5 17 6.9 20.5 5 20.5zm11.5-8.5c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5zM13 6H9l-3 7h8l-1.5 5H14l1.5-5H19l-3-7h-3z" />
    </svg>
  ),
  both: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-label="Run or Cycle">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
      <path d="M8 12l4-4 4 4-4 4z" />
    </svg>
  ),
};

interface Props {
  route: Route;
}

export default function RouteCard({ route }: Props) {
  return (
    <Link
      href={`/routes/${route.id}`}
      className="group block bg-[#111118] border border-[#1e1e2e] rounded-2xl overflow-hidden hover:border-[#fc4c02]/40 hover:shadow-[0_0_30px_rgba(252,76,2,0.08)] transition-all duration-300"
    >
      {/* Route shape preview */}
      <div className="relative bg-[#0a0a0f] p-6 flex items-center justify-center" style={{ height: 180 }}>
        <GPXPreview
          gpxUrl={route.gpx_url}
          name={route.name}
          shapeCategory={route.shape_category}
          size={140}
        />
        {/* Activity type badge */}
        <div className="absolute top-3 right-3 text-gray-500 group-hover:text-[#fc4c02] transition-colors">
          {ACTIVITY_ICONS[route.activity_type]}
        </div>
        {!route.gpx_url && (
          <span className="absolute bottom-3 left-3 text-[10px] text-gray-600 uppercase tracking-widest">
            Preview
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-white text-sm leading-tight group-hover:text-[#fc4c02] transition-colors">
            {route.name}
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">{route.area}</p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold text-[#fc4c02] bg-[#fc4c02]/10 px-2 py-0.5 rounded-full">
            {route.distance_km} km
          </span>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${DIFFICULTY_COLOURS[route.difficulty]}`}>
            {route.difficulty}
          </span>
          {route.elevation_gain_m != null && (
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                <polyline points="17 6 23 6 23 12" />
              </svg>
              {route.elevation_gain_m}m
            </span>
          )}
        </div>

        {route.tags.length > 0 && (
          <div className="flex gap-1 flex-wrap">
            {route.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-[10px] text-gray-600 bg-white/5 px-1.5 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
