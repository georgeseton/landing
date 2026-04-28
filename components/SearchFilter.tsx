'use client';

import { RouteFilters, ActivityType, Difficulty, DistanceRange } from '@/types';

interface Props {
  filters: RouteFilters;
  onChange: (filters: RouteFilters) => void;
  totalCount: number;
  filteredCount: number;
}

export default function SearchFilter({ filters, onChange, totalCount, filteredCount }: Props) {
  const set = <K extends keyof RouteFilters>(key: K, value: RouteFilters[K]) =>
    onChange({ ...filters, [key]: value });

  const pill = (
    label: string,
    active: boolean,
    onClick: () => void,
    className = ''
  ) => (
    <button
      onClick={onClick}
      className={`text-xs px-3 py-1.5 rounded-full border transition-all whitespace-nowrap ${
        active
          ? 'bg-[#fc4c02] border-[#fc4c02] text-white font-semibold'
          : 'border-white/10 text-gray-400 hover:border-white/30 hover:text-gray-200'
      } ${className}`}
    >
      {label}
    </button>
  );

  return (
    <div className="space-y-4">
      {/* Search bar */}
      <div className="relative">
        <svg
          className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          placeholder="Search routes, areas, or tags..."
          value={filters.search}
          onChange={(e) => set('search', e.target.value)}
          className="w-full bg-[#111118] border border-[#1e1e2e] rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#fc4c02]/50 focus:ring-1 focus:ring-[#fc4c02]/20 transition"
        />
        {filters.search && (
          <button
            onClick={() => set('search', '')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-x-6 gap-y-3">
        {/* Activity */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-600 uppercase tracking-wider w-14 shrink-0">Type</span>
          <div className="flex gap-1.5">
            {pill('All', filters.activityType === 'all', () => set('activityType', 'all' as ActivityType))}
            {pill('Run', filters.activityType === 'run', () => set('activityType', 'run' as ActivityType))}
            {pill('Cycle', filters.activityType === 'cycle', () => set('activityType', 'cycle' as ActivityType))}
            {pill('Both', filters.activityType === 'both', () => set('activityType', 'both' as ActivityType))}
          </div>
        </div>

        {/* Difficulty */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-600 uppercase tracking-wider w-14 shrink-0">Level</span>
          <div className="flex gap-1.5">
            {pill('All', filters.difficulty === 'all', () => set('difficulty', 'all' as Difficulty))}
            {pill('Easy', filters.difficulty === 'easy', () => set('difficulty', 'easy' as Difficulty))}
            {pill('Moderate', filters.difficulty === 'moderate', () => set('difficulty', 'moderate' as Difficulty))}
            {pill('Hard', filters.difficulty === 'hard', () => set('difficulty', 'hard' as Difficulty))}
          </div>
        </div>

        {/* Distance */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-600 uppercase tracking-wider w-14 shrink-0">Dist</span>
          <div className="flex gap-1.5">
            {pill('All', filters.distanceRange === 'all', () => set('distanceRange', 'all' as DistanceRange))}
            {pill('< 5km', filters.distanceRange === 'under5', () => set('distanceRange', 'under5' as DistanceRange))}
            {pill('5–10km', filters.distanceRange === '5to10', () => set('distanceRange', '5to10' as DistanceRange))}
            {pill('10–20km', filters.distanceRange === '10to20', () => set('distanceRange', '10to20' as DistanceRange))}
            {pill('20km+', filters.distanceRange === 'over20', () => set('distanceRange', 'over20' as DistanceRange))}
          </div>
        </div>
      </div>

      {/* Result count */}
      <p className="text-xs text-gray-600">
        {filteredCount === totalCount ? (
          <>{totalCount} routes in Manchester</>
        ) : (
          <>
            {filteredCount} of {totalCount} routes
          </>
        )}
      </p>
    </div>
  );
}
