'use client';

import dynamic from 'next/dynamic';

const RouteMapClient = dynamic(() => import('./RouteMapClient'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-[#111118] rounded-2xl flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#fc4c02]/30 border-t-[#fc4c02] rounded-full animate-spin" />
    </div>
  ),
});

export default function RouteMapWrapper({ gpxUrl, className }: { gpxUrl: string; className?: string }) {
  return <RouteMapClient gpxUrl={gpxUrl} className={className} />;
}
