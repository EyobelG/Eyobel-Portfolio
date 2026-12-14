import React, { useEffect, useState } from "react";

interface DistanceResponse {
  distanceMiles: number | null;
}

/**
 * Renders a minimal inline telemetry line showing the visitor's great-circle
 * distance from Medford, MA when Vercel edge geo headers are present.
 * Gracefully hides itself when coordinates are unavailable.
 */
export default function VisitorDistance() {
  const [distanceMiles, setDistanceMiles] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/distance", { signal: controller.signal })
      .then((res) => (res.ok ? (res.json() as Promise<DistanceResponse>) : null))
      .then((data) => {
        if (data && typeof data.distanceMiles === "number" && Number.isFinite(data.distanceMiles)) {
          setDistanceMiles(data.distanceMiles);
        }
      })
      .catch(() => {
        // Gracefully hide telemetry on abort or network errors.
      });

    return () => controller.abort();
  }, []);

  if (distanceMiles === null) {
    return null;
  }

  const label =
    distanceMiles === 0
      ? "You are < 1 mile away from me"
      : `You are ${distanceMiles.toLocaleString()} ${distanceMiles === 1 ? "mile" : "miles"} away from me`;

  return (
    <div
      className="flex items-center space-x-2 text-[11px] font-mono text-zinc-500 dark:text-zinc-400/90"
      aria-live="polite"
    >
      <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
      </span>
      <span>{label}</span>
    </div>
  );
}
