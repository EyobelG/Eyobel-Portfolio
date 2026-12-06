import React from "react";
import { useReducedMotion } from "motion/react";

// Piassa, Addis Ababa — near the historic Lion of Judah monument.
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

function LionOfJudahMark({ className = "" }: { className?: string }) {
  // Original stylized silhouette referencing the Lion of Judah monument
  // near Piassa — not a trace of any copyrighted photograph.
  return (
    <svg
      viewBox="0 0 160 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Stylized Lion of Judah monument"
    >
      <rect x="28" y="168" width="104" height="20" rx="2" className="fill-current opacity-70" />
      <rect x="42" y="150" width="76" height="18" rx="2" className="fill-current opacity-55" />
      <path
        d="M58 146c-7-9-6-21 2-27-8-5-12-16-6-26 5-8 15-10 22-5 1-9 10-16 20-14 9 2 14 11 12 19 7 2 12 9 10 17-2 7-9 12-16 12 4 9 1 19-8 24-9 5-20 3-27-4-3 3-7 4-9 4z"
        className="fill-current opacity-90"
      />
      <line x1="118" y1="56" x2="118" y2="146" className="stroke-current" strokeWidth="3" />
      <line x1="107" y1="68" x2="129" y2="68" className="stroke-current" strokeWidth="3" />
      <line x1="118" y1="56" x2="118" y2="80" className="stroke-current" strokeWidth="3" />
    </svg>
  );
}

export default function OriginSection() {
  return (
    <div className="relative">
      <SnakeTextLoop text="እዮቤል ገብሬ ⋆ አዲስ አበባ ⋆ " />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-7 space-y-4 text-sm text-charcoal-light leading-relaxed">
          <p>
            I was born and raised in <strong>Addis Ababa, Ethiopia</strong> — a
            city built across seven hills nearly 2,400 meters above sea level,
            and the diplomatic capital of Africa. Growing up there shaped how I
            approach problems: patient, resourceful, and comfortable building
            things from first principles.
          </p>
          <p className="font-serif text-lg text-charcoal" lang="am">
            አዲስ አበባ — የትውልድ ከተማዬ።
          </p>
          <div className="pt-2">
            <LionOfJudahMark className="w-14 h-[4.5rem] text-tufts-blue-light" />
          </div>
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
