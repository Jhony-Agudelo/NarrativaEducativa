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
      <svg
        viewBox={`0 0 ${WORLD_WIDTH} ${WORLD_HEIGHT}`}
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id="flightGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="28%" stopColor="#FBBF24" />
            <stop offset="55%" stopColor="#38BDF8" />
            <stop offset="80%" stopColor="#FB7185" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
        </defs>

        {/* Mountain Ridge Contours across the 6 Tiers */}
        <path
          d="M -100 1090 Q 1600 840 3800 1100 T 7200 980 T 8900 1130"
          stroke="rgba(52, 211, 153, 0.1)"
          strokeWidth="3"
        />
        <path
          d="M -100 2070 Q 1900 1810 4200 2110 T 7400 1960 T 8900 2140"
          stroke="rgba(147, 197, 253, 0.1)"
          strokeWidth="3"
        />
        <path
          d="M -100 3090 Q 2100 3320 4500 3070 T 7600 3210 T 8900 3080"
          stroke="rgba(251, 191, 36, 0.1)"
          strokeWidth="3"
        />
        <path
          d="M -100 4060 Q 2200 3830 4400 4080 T 7600 3960 T 8900 4090"
          stroke="rgba(103, 232, 249, 0.1)"
          strokeWidth="3"
        />
        <path
          d="M -100 5040 Q 2200 5260 4400 5030 T 7600 5160 T 8900 5050"
          stroke="rgba(52, 211, 153, 0.12)"
          strokeWidth="3"
        />

        {/* Soft Halo Track */}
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

        {/* Dashed Golden Trail */}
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
              r={isCurrent ? 410 : 320}
              fill={stop.accentHex}
              fillOpacity={isCurrent ? 0.11 : 0.04}
            />
          );
        })}
      </svg>

      {/* Constellation Region Headers */}
      {CONSTELLATION_LABELS.map((region) => (
        <div
          key={region.title}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#051410]/90 px-8 py-3 text-center shadow-lg"
          style={{ left: region.x, top: region.y }}
        >
          <span
            className="text-xl font-extrabold tracking-[0.2em] uppercase"
            style={{ color: region.color }}
          >
            {region.title}
          </span>
        </div>
      ))}
    </div>
  );
}
