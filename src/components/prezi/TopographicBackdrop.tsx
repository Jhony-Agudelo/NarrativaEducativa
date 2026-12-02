import { useMemo } from 'react';
import {
  buildFlightPathSvg,
  CONSTELLATION_LABELS,
  SPATIAL_STOPS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../../data/spatialLayout';

interface TopographicBackdropProps {
  activeStopId: string | null;
}

export function TopographicBackdrop({ activeStopId }: TopographicBackdropProps) {
  const flightPathD = useMemo(() => buildFlightPathSvg(SPATIAL_STOPS), []);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        width: WORLD_WIDTH,
        height: WORLD_HEIGHT,
        background: 'linear-gradient(155deg, #051612 0%, #09221D 38%, #0B2033 72%, #071915 100%)',
      }}
    >
      {/* Clean GPU-friendly Vector Mountain Contours & Flight Path (No Gaussian/SVG blurs) */}
      <svg
        viewBox={`0 0 ${WORLD_WIDTH} ${WORLD_HEIGHT}`}
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id="flightGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="35%" stopColor="#FBBF24" />
            <stop offset="70%" stopColor="#FB7185" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
        </defs>

        {/* Mountain Ridge Contours */}
        <path
          d="M -100 1100 Q 1200 840 2800 1110 T 5600 1000 T 7100 1150"
          stroke="rgba(52, 211, 153, 0.1)"
          strokeWidth="3"
        />
        <path
          d="M -100 2110 Q 1500 1840 3300 2150 T 5900 1980 T 7100 2180"
          stroke="rgba(147, 197, 253, 0.1)"
          strokeWidth="3"
        />
        <path
          d="M -100 3140 Q 1600 3380 3500 3110 T 6000 3280 T 7100 3120"
          stroke="rgba(251, 191, 36, 0.1)"
          strokeWidth="3"
        />
        <path
          d="M -100 4140 Q 1800 3900 3500 4140 T 7100 4060"
          stroke="rgba(52, 211, 153, 0.12)"
          strokeWidth="3"
        />

        {/* Soft Halo Track (lightweight opacity stroke, zero filter shader) */}
        <path
          d={flightPathD}
          stroke="url(#flightGlow)"
          strokeWidth="26"
          strokeOpacity="0.14"
          strokeLinecap="round"
        />

        {/* Flight Path Base Track */}
        <path
          d={flightPathD}
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Dashed Golden Trail (static vector, zero continuous repaint) */}
        <path
          d={flightPathD}
          stroke="url(#flightGlow)"
          strokeWidth="5"
          strokeDasharray="24 18"
          strokeLinecap="round"
        />

        {/* Waypoint Halos */}
        {SPATIAL_STOPS.map((stop) => {
          const isCurrent = stop.id === activeStopId;
          return (
            <circle
              key={stop.id}
              cx={stop.x}
              cy={stop.y}
              r={isCurrent ? 390 : 310}
              fill={stop.accentHex}
              fillOpacity={isCurrent ? 0.1 : 0.04}
            />
          );
        })}
      </svg>

      {/* Constellation Region Headers (no backdrop-blur inside scaled world) */}
      {CONSTELLATION_LABELS.map((region) => (
        <div
          key={region.title}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#051410]/90 px-8 py-3 text-center shadow-lg"
          style={{ left: region.x, top: region.y }}
        >
          <span
            className="text-xl font-extrabold tracking-[0.22em] uppercase"
            style={{ color: region.color }}
          >
            {region.title}
          </span>
        </div>
      ))}
    </div>
  );
}
