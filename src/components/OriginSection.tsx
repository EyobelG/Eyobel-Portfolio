import React from "react";
import { useReducedMotion } from "motion/react";

// Piassa, Addis Ababa (near the historic Lion of Judah monument).
const OSM_BBOX = "38.738,9.028,38.768,9.048";
const OSM_MARKER_LAT = 9.0358;
const OSM_MARKER_LON = 38.7526;

function SnakeTextLoop({
  text,
  duration = 22
}: {
  text: string;
  duration?: number;
}) {
  const reduced = useReducedMotion();
  const pathId = React.useId();
  const repeated = Array(8).fill(text).join(" ");

  return (
    <svg
      viewBox="0 0 400 320"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 w-full h-full overflow-visible z-0"
      aria-hidden="true"
    >
      <path id={pathId} d="M 16,16 H 384 V 304 H 16 Z" fill="none" />
      <text
        className="font-serif"
        style={{ fontSize: 12, fill: "#6ba7e6", fillOpacity: 0.7 }}
      >
        <textPath href={`#${pathId}`} startOffset="0%">
          {repeated}
          {!reduced && (
            <animate
              attributeName="startOffset"
              from="0%"
              to="100%"
              dur={`${duration}s`}
              repeatCount="indefinite"
            />
          )}
        </textPath>
      </text>
    </svg>
  );
}

export function FlightRoute() {
  const reduced = useReducedMotion();
  const uid = React.useId();
  const pathId = `${uid}-path`;
  const gradId = `${uid}-grad`;
  const shadowId = `${uid}-shadow`;

  const plane3D = (
    <g filter={`url(#${shadowId})`}>
      {/* Far / upper swept wing */}
      <path d="M 3,-1.3 L -2.5,-9 L -5,-9 L -1.5,-1.3 Z" fill="#93c5fd" />
      {/* Tail horizontal stabilizers */}
      <path d="M -5.5,-1 L -9,-4.6 L -10.5,-4.6 L -8,-1 Z" fill="#60a5fa" />
      <path d="M -5.5,1 L -9,4.6 L -10.5,4.6 L -8,1 Z" fill="#2563eb" />
      {/* 3D shaded fuselage pointing RIGHT (+x) */}
      <path
        d="M -10,-1.4 C -4,-1.8 4,-1.8 10.5,0 C 4,1.8 -4,1.8 -10,1.4 L -11,0 Z"
        fill={`url(#${gradId})`}
      />
      {/* Near / lower swept wing (darker for 3D depth) */}
      <path d="M 3,1.3 L -2.5,9 L -5,9 L -1.5,1.3 Z" fill="#3b82f6" />
      {/* Cockpit windshield */}
      <path d="M 5.5,-0.7 C 7,-0.6 8.2,-0.3 8.8,0 C 8.2,0.3 7,0.6 5.5,0.7 Z" fill="#1e293b" opacity="0.85" />
    </g>
  );

  return (
    <span
      className="inline-flex items-center align-middle mx-2 select-none"
      aria-label="flying from Addis Ababa to Medford"
    >
      <svg
        width="104"
        height="30"
        viewBox="0 0 104 30"
        className="overflow-visible text-tufts-blue-light"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#eff6ff" />
            <stop offset="50%" stopColor="#93c5fd" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
          <filter id={shadowId} x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="2.5" stdDeviation="1.4" floodColor="#0f172a" floodOpacity="0.35" />
          </filter>
        </defs>
        <circle cx="4" cy="21" r="2.5" fill="currentColor" opacity="0.65" />
        <circle cx="100" cy="21" r="2.5" fill="currentColor" opacity="0.95" />
        {!reduced && (
          <circle cx="100" cy="21" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.2">
            <animate attributeName="r" values="2.5;8.5;2.5" dur="3.4s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.7;0;0.7" dur="3.4s" repeatCount="indefinite" />
          </circle>
        )}
        <path
          id={pathId}
          d="M 4,21 Q 52,0 100,21"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          strokeOpacity="0.55"
        >
          {!reduced && (
            <animate
              attributeName="stroke-dashoffset"
              from="16"
              to="0"
              dur="1.2s"
              repeatCount="indefinite"
            />
          )}
        </path>
        {reduced ? (
          <g transform="translate(52, 10.5)">{plane3D}</g>
        ) : (
          <g>
            {plane3D}
            <animateMotion dur="3.4s" repeatCount="indefinite" rotate="auto">
              <mpath href={`#${pathId}`} />
            </animateMotion>
          </g>
        )}
      </svg>
    </span>
  );
}

export default function OriginSection() {
  return (
    <div className="relative">
      <SnakeTextLoop text="እዮቤል ገብሬ ⋆ አዲስ አበባ ⋆ " />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-7 space-y-4 text-sm text-charcoal-light leading-relaxed">
          <p>
            I was born and raised in <strong>Addis Ababa, Ethiopia</strong>, a
            city built across seven hills nearly 2,400 meters above sea level,
            and the diplomatic capital of Africa, before moving to the U.S. and
            settling in <strong>Medford, MA</strong>. Growing up in Addis shaped
            how I approach problems: patient, resourceful, and comfortable
            building things from first principles.
          </p>
          <p className="font-serif text-lg text-charcoal" lang="am">
            አዲስ አበባ: የትውልድ ከተማዬ።
          </p>
        </div>

        <div className="md:col-span-5">
          <div className="rounded-3xl overflow-hidden border-2 border-white/10 shadow-xl aspect-[4/3] bg-cream-card">
            <iframe
              title="Piassa, Addis Ababa"
              className="w-full h-full"
              loading="lazy"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${OSM_BBOX}&layer=mapnik&marker=${OSM_MARKER_LAT},${OSM_MARKER_LON}`}
            />
          </div>
          <a
            href={`https://www.openstreetmap.org/?mlat=${OSM_MARKER_LAT}&mlon=${OSM_MARKER_LON}#map=15/${OSM_MARKER_LAT}/${OSM_MARKER_LON}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-mono text-charcoal-light hover:text-tufts-blue-light mt-2 inline-block"
          >
            View Piassa, Addis Ababa on OpenStreetMap →
          </a>
        </div>
      </div>
    </div>
  );
}
