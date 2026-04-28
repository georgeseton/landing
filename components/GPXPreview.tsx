'use client';

import { useEffect, useState } from 'react';
import { gpxToSVGPath, parseGPX } from '@/lib/gpx';

// Placeholder SVG shapes used when no real GPX is available
const PLACEHOLDER_SHAPES: Record<string, string> = {
  bee: 'M100,50 L120,70 L115,95 L100,105 L85,95 L80,70 Z M80,70 L60,60 L65,80 Z M120,70 L140,60 L135,80 Z M90,105 L85,125 M110,105 L115,125',
  star: 'M100,20 L112,65 L158,65 L122,92 L135,135 L100,110 L65,135 L78,92 L42,65 L88,65 Z',
  heart: 'M100,130 C60,100 30,80 30,55 A35,35,0,0,1,100,40 A35,35,0,0,1,170,55 C170,80 140,100 100,130 Z',
  rocket: 'M100,20 L120,60 L120,110 L130,130 L100,120 L70,130 L80,110 L80,60 Z M85,110 L75,140 M115,110 L125,140 M88,70 A12,12,0,1,1,112,70',
  arrow: 'M50,100 L150,100 M110,60 L150,100 L110,140',
  crown: 'M30,130 L30,80 L55,100 L80,60 L100,90 L120,60 L145,100 L170,80 L170,130 Z',
};

function getPlaceholderPath(category: string, name: string): string {
  const lowerName = name.toLowerCase();
  if (lowerName.includes('bee')) return PLACEHOLDER_SHAPES.bee;
  if (lowerName.includes('star')) return PLACEHOLDER_SHAPES.star;
  if (lowerName.includes('heart')) return PLACEHOLDER_SHAPES.heart;
  if (lowerName.includes('rocket')) return PLACEHOLDER_SHAPES.rocket;
  if (lowerName.includes('arrow')) return PLACEHOLDER_SHAPES.arrow;
  if (lowerName.includes('crown')) return PLACEHOLDER_SHAPES.crown;
  const shapes = Object.values(PLACEHOLDER_SHAPES);
  const idx = (name.charCodeAt(0) + name.length) % shapes.length;
  return shapes[idx];
}

interface Props {
  gpxUrl: string;
  name: string;
  shapeCategory: string;
  size?: number;
  className?: string;
}

export default function GPXPreview({ gpxUrl, name, shapeCategory, size = 200, className = '' }: Props) {
  const [svgPath, setSvgPath] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!gpxUrl) {
      setSvgPath(getPlaceholderPath(shapeCategory, name));
      return;
    }

    setLoading(true);
    fetch(gpxUrl)
      .then((r) => r.text())
      .then((text) => {
        const points = parseGPX(text);
        setSvgPath(gpxToSVGPath(points, size));
      })
      .catch(() => setSvgPath(getPlaceholderPath(shapeCategory, name)))
      .finally(() => setLoading(false));
  }, [gpxUrl, name, shapeCategory, size]);

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-[#fc4c02]/30 border-t-[#fc4c02] rounded-full animate-spin" />
        </div>
      )}
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={size}
        height={size}
        className="w-full h-full"
        aria-label={`Route preview for ${name}`}
      >
        {svgPath && (
          <path
            d={svgPath}
            fill="none"
            stroke="#fc4c02"
            strokeWidth={gpxUrl ? 2 : 2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </div>
  );
}
