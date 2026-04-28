export interface LatLng {
  lat: number;
  lng: number;
  ele?: number;
}

export function parseGPX(gpxText: string): LatLng[] {
  if (typeof window === 'undefined') {
    const regex = /lat="([^"]+)"\s+lon="([^"]+)"/g;
    const points: LatLng[] = [];
    let match;
    while ((match = regex.exec(gpxText)) !== null) {
      points.push({ lat: parseFloat(match[1]), lng: parseFloat(match[2]) });
    }
    return points;
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(gpxText, 'text/xml');

  const trkpts = doc.querySelectorAll('trkpt');
  if (trkpts.length > 0) {
    return Array.from(trkpts).map((pt) => ({
      lat: parseFloat(pt.getAttribute('lat') || '0'),
      lng: parseFloat(pt.getAttribute('lon') || '0'),
      ele: parseFloat(pt.querySelector('ele')?.textContent || '0'),
    }));
  }

  const rtepts = doc.querySelectorAll('rtept');
  if (rtepts.length > 0) {
    return Array.from(rtepts).map((pt) => ({
      lat: parseFloat(pt.getAttribute('lat') || '0'),
      lng: parseFloat(pt.getAttribute('lon') || '0'),
    }));
  }

  return Array.from(doc.querySelectorAll('wpt')).map((pt) => ({
    lat: parseFloat(pt.getAttribute('lat') || '0'),
    lng: parseFloat(pt.getAttribute('lon') || '0'),
  }));
}

export function gpxToSVGPath(points: LatLng[], size = 200, padding = 16): string {
  if (points.length < 2) return '';

  const lats = points.map((p) => p.lat);
  const lngs = points.map((p) => p.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);

  const rangeX = maxLng - minLng || 1e-6;
  const rangeY = maxLat - minLat || 1e-6;
  const usable = size - padding * 2;
  const scale = Math.min(usable / rangeX, usable / rangeY);

  const offsetX = padding + (usable - rangeX * scale) / 2;
  const offsetY = padding + (usable - rangeY * scale) / 2;

  // Downsample to max 600 points for performance
  const step = Math.max(1, Math.floor(points.length / 600));

  return points
    .filter((_, i) => i % step === 0 || i === points.length - 1)
    .map((p, i) => {
      const x = offsetX + (p.lng - minLng) * scale;
      const y = offsetY + (maxLat - p.lat) * scale;
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(' ');
}

export function calculateDistance(points: LatLng[]): number {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += haversine(points[i - 1], points[i]);
  }
  return Math.round(total * 10) / 10;
}

function haversine(a: LatLng, b: LatLng): number {
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const aa =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(aa), Math.sqrt(1 - aa));
}

function toRad(deg: number) {
  return (deg * Math.PI) / 180;
}

export function getBounds(points: LatLng[]): {
  center: LatLng;
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
} {
  const lats = points.map((p) => p.lat);
  const lngs = points.map((p) => p.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  return {
    center: { lat: (minLat + maxLat) / 2, lng: (minLng + maxLng) / 2 },
    minLat,
    maxLat,
    minLng,
    maxLng,
  };
}
