import React from "react";
import { useReducedMotion } from "motion/react";

// Piassa, Addis Ababa (near the historic Lion of Judah monument).
const OSM_BBOX = "38.738,9.028,38.768,9.048";
const OSM_MARKER_LAT = 9.0358;
const OSM_MARKER_LON = 38.7526;

const JEWEL_STARS = ["#1E7F4F", "#D99B26", "#C83E3B"] as const;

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

function EthiopicMarqueeStrip() {
  const segments = Array.from({ length: 6 }, (_, i) => i);

  const renderPass = (keyPrefix: string) => (
    <div className="flex items-center shrink-0" aria-hidden={keyPrefix === "b" ? "true" : undefined}>
      {segments.map((idx) => {
        const starA = JEWEL_STARS[idx % JEWEL_STARS.length];
        const starB = JEWEL_STARS[(idx + 1) % JEWEL_STARS.length];
        return (
          <span key={`${keyPrefix}-${idx}`} className="inline-flex items-center gap-3 pr-3">
            <span className="font-ethiopic text-sm tracking-wide text-[#E5B95C]/70 group-hover:text-[#E5B95C] transition-colors">
              እዮቤል ገብሬ
            </span>
            <span style={{ color: starA }} className="text-sm leading-none" aria-hidden="true">
              ⋆
            </span>
            <span className="font-ethiopic text-sm tracking-wide text-[#E5B95C]/70 group-hover:text-[#E5B95C] transition-colors">
              አዲስ አበባ
            </span>
            <span style={{ color: starB }} className="text-sm leading-none" aria-hidden="true">
              ⋆
            </span>
          </span>
        );
      })}
    </div>
  );

  return (
    <div
      className="ethiopic-marquee-container group overflow-hidden ethiopic-marquee-mask rounded-xl border border-cream-border/70 bg-cream-card/55 py-2.5 px-2 select-none"
      title="Hover to pause"
    >
      <div className="ethiopic-marquee-track">
        {renderPass("a")}
        {renderPass("b")}
      </div>
    </div>
  );
}

export default function OriginSection() {
  return (
    <div className="space-y-6">
      <EthiopicMarqueeStrip />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-7 space-y-5 text-sm text-charcoal-light leading-relaxed">
          <p>
            I was born and raised in <strong>Addis Ababa, Ethiopia</strong>, a
            city built across seven hills nearly 2,400 meters above sea level,
            and the diplomatic capital of Africa, before moving to the U.S. and
            settling in <strong>Medford, MA</strong>. Growing up in Addis shaped
            how I approach problems: patient, resourceful, and comfortable
            building things from first principles.
          </p>

          {/* Editorial Amharic pull-quote callout */}
          <blockquote className="relative flex items-stretch gap-4 rounded-2xl border border-cream-border bg-cream-card/75 px-4 py-3.5 shadow-sm">
            <div className="flex flex-col w-1 shrink-0 rounded-full overflow-hidden" aria-hidden="true">
              <span className="flex-1 bg-[#1E7F4F]" />
              <span className="flex-1 bg-[#D99B26]" />
              <span className="flex-1 bg-[#C83E3B]" />
            </div>
            <div className="space-y-1">
              <p className="font-ethiopic text-lg sm:text-xl font-semibold tracking-wide text-[#E5B95C] [.light-theme_&]:text-[#9A6B12]" lang="am">
                አዲስ አበባ: የትውልድ ከተማዬ።
              </p>
              <footer className="font-mono text-[10px] uppercase tracking-widest text-charcoal-light/85">
                ADDIS ABABA: MY HOMETOWN • 9.03° N, 38.74° E
              </footer>
            </div>
          </blockquote>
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
            rel="noreferrer"
            className="text-[11px] font-mono text-charcoal-light hover:text-tufts-blue-light mt-2 inline-block"
          >
            View Piassa, Addis Ababa on OpenStreetMap →
          </a>
        </div>
      </div>
    </div>
  );
}
