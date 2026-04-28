'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { parseGPX, getBounds } from '@/lib/gpx';

// Fix Leaflet default marker icons broken by webpack
// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

interface Props {
  gpxUrl: string;
  className?: string;
}

export default function RouteMapClient({ gpxUrl, className = '' }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // Default center: Manchester city centre
    const map = L.map(containerRef.current, {
      center: [53.4808, -2.2426],
      zoom: 13,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    if (gpxUrl) {
      fetch(gpxUrl)
        .then((r) => r.text())
        .then((text) => {
          const points = parseGPX(text);
          if (points.length < 2) return;

          const latlngs: L.LatLngTuple[] = points.map((p) => [p.lat, p.lng]);

          const polyline = L.polyline(latlngs, {
            color: '#fc4c02',
            weight: 3,
            opacity: 0.9,
          }).addTo(map);

          // Start/end markers
          L.circleMarker(latlngs[0], { radius: 7, color: '#fc4c02', fillColor: '#fc4c02', fillOpacity: 1 })
            .bindTooltip('Start')
            .addTo(map);
          L.circleMarker(latlngs[latlngs.length - 1], { radius: 7, color: '#fff', fillColor: '#fff', fillOpacity: 1 })
            .bindTooltip('Finish')
            .addTo(map);

          map.fitBounds(polyline.getBounds(), { padding: [30, 30] });
        })
        .catch(console.error);
    }

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [gpxUrl]);

  return (
    <div
      ref={containerRef}
      className={`rounded-2xl overflow-hidden ${className}`}
      style={{ background: '#111118' }}
    />
  );
}
