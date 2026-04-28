'use client';

import { useState, useMemo } from 'react';
import { Route, RouteFilters } from '@/types';
import RouteCard from './RouteCard';
import SearchFilter from './SearchFilter';

interface Props {
  routes: Route[];
}

const DEFAULT_FILTERS: RouteFilters = {
  search: '',
  activityType: 'all',
  difficulty: 'all',
  distanceRange: 'all',
};

export default function RouteGrid({ routes }: Props) {
  const [filters, setFilters] = useState<RouteFilters>(DEFAULT_FILTERS);

  const filtered = useMemo(() => {
    return routes.filter((r) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const haystack = [r.name, r.description, r.area, ...(r.tags ?? [])].join(' ').toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (filters.activityType !== 'all' && r.activity_type !== filters.activityType) return false;
      if (filters.difficulty !== 'all' && r.difficulty !== filters.difficulty) return false;

      if (filters.distanceRange !== 'all') {
        const d = r.distance_km;
        if (filters.distanceRange === 'under5' && d >= 5) return false;
        if (filters.distanceRange === '5to10' && (d < 5 || d >= 10)) return false;
        if (filters.distanceRange === '10to20' && (d < 10 || d >= 20)) return false;
        if (filters.distanceRange === 'over20' && d < 20) return false;
      }

      return true;
    });
  }, [routes, filters]);

  return (
    <div className="space-y-8">
      <SearchFilter
        filters={filters}
        onChange={setFilters}
        totalCount={routes.length}
        filteredCount={filtered.length}
      />

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-600">
          <svg className="w-12 h-12 mx-auto mb-4 opacity-30" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 16.318A4.486 4.486 0 0 0 12.016 15a4.486 4.486 0 0 0-3.198 1.318M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
          </svg>
          <p className="text-sm">No routes match your filters</p>
          <button
            onClick={() => setFilters(DEFAULT_FILTERS)}
            className="mt-3 text-xs text-[#fc4c02] hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((route) => (
            <RouteCard key={route.id} route={route} />
          ))}
        </div>
      )}
    </div>
  );
}
