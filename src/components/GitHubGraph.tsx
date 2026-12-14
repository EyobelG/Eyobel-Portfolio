import React, { useEffect, useMemo, useState } from "react";
import { Palette, ExternalLink, Activity } from "lucide-react";

type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

interface ContributionDay {
  contributionCount: number;
  contributionLevel: ContributionLevel;
  date: string;
}

interface ContributionWeek {
  contributionDays: ContributionDay[];
}

interface ContributionCalendar {
  totalContributions: number;
  weeks: ContributionWeek[];
}

interface PaletteTheme {
  id: string;
  label: string;
  swatch: string;
  levels: Record<ContributionLevel, string>;
}

const PALETTES: PaletteTheme[] = [
  {
    id: "nebula",
    label: "Nebula",
    swatch: "from-violet-500 via-cyan-400 to-amber-400",
    levels: {
      NONE: "bg-zinc-200/75 dark:bg-white/[0.05] border border-black/[0.04] dark:border-white/[0.05]",
      FIRST_QUARTILE: "bg-violet-600/80 dark:bg-violet-500/75",
      SECOND_QUARTILE: "bg-cyan-500/85 dark:bg-cyan-400/80",
      THIRD_QUARTILE: "bg-emerald-500 dark:bg-emerald-400",
      FOURTH_QUARTILE:
        "bg-amber-400 dark:bg-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.75)]",
    },
  },
  {
    id: "aurora",
    label: "Aurora",
    swatch: "from-indigo-500 via-teal-400 to-cyan-300",
    levels: {
      NONE: "bg-zinc-200/75 dark:bg-white/[0.05] border border-black/[0.04] dark:border-white/[0.05]",
      FIRST_QUARTILE: "bg-indigo-500/80 dark:bg-indigo-500/75",
      SECOND_QUARTILE: "bg-teal-500/85 dark:bg-teal-400/80",
      THIRD_QUARTILE: "bg-lime-500 dark:bg-lime-400",
      FOURTH_QUARTILE:
        "bg-cyan-400 dark:bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.75)]",
    },
  },
  {
    id: "solar",
    label: "Solar",
    swatch: "from-fuchsia-600 via-rose-500 to-yellow-300",
    levels: {
      NONE: "bg-zinc-200/75 dark:bg-white/[0.05] border border-black/[0.04] dark:border-white/[0.05]",
      FIRST_QUARTILE: "bg-fuchsia-600/80 dark:bg-fuchsia-500/75",
      SECOND_QUARTILE: "bg-rose-500/85 dark:bg-rose-400/85",
      THIRD_QUARTILE: "bg-orange-400 dark:bg-orange-400",
      FOURTH_QUARTILE:
        "bg-yellow-300 dark:bg-yellow-300 shadow-[0_0_8px_rgba(253,224,71,0.75)]",
    },
  },
];

const YEARS = [2025, 2026] as const;
type SupportedYear = (typeof YEARS)[number];

const LEVEL_ORDER: ContributionLevel[] = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
];

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatContributionDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return isoDate;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function GitHubGraph() {
  const [year, setYear] = useState<SupportedYear>(2026);
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [calendar, setCalendar] = useState<ContributionCalendar | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  const palette = PALETTES[paletteIndex];
  const todayIso = useMemo(() => getTodayIsoDate(), []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    setHoveredDay(null);

    const from = `${year}-01-01T00:00:00Z`;
    const to = `${year}-12-31T23:59:59Z`;

    fetch(
      `/api/github?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`,
      { signal: controller.signal }
    )
      .then(async (res) => {
        const body = (await res.json()) as ContributionCalendar & { error?: string };
        if (!res.ok) {
          throw new Error(body.error || "Unable to load GitHub contributions.");
        }
        return body;
      })
      .then((data) => {
        setCalendar(data);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Unable to load GitHub activity.");
        setLoading(false);
      });

    return () => controller.abort();
  }, [year]);

  // Compute month label positions aligned to week columns
  const monthLabels = useMemo(() => {
    if (!calendar?.weeks.length) return [];
    const labels: Array<{ weekIndex: number; label: string }> = [];
    let lastMonth = -1;

    calendar.weeks.forEach((week, weekIndex) => {
      const firstDay = week.contributionDays[0];
      if (!firstDay) return;
      const month = Number(firstDay.date.slice(5, 7)) - 1;
      if (month !== lastMonth && month >= 0 && month < 12) {
        // Avoid colliding with previous label if first week is only 1-2 days
        const prev = labels[labels.length - 1];
        if (!prev || weekIndex - prev.weekIndex >= 2) {
          labels.push({ weekIndex, label: MONTH_NAMES[month] });
          lastMonth = month;
        }
      }
    });

    return labels;
  }, [calendar]);

  const cyclePalette = () => {
    setPaletteIndex((prev) => (prev + 1) % PALETTES.length);
  };

  return (
    <div className="rounded-2xl border border-cream-border bg-cream-card/70 backdrop-blur-md p-5 sm:p-6 space-y-4">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-williams-purple-light" />
            <a
              href="https://github.com/EyobelG"
              target="_blank"
              rel="noreferrer"
              className="font-serif text-lg font-semibold text-charcoal hover:text-tufts-blue transition inline-flex items-center gap-1.5"
            >
              <span>@EyobelG</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
            {calendar && !loading && (
              <span className="font-mono text-xs text-charcoal-light">
                · {calendar.totalContributions.toLocaleString()} contributions in {year}
              </span>
            )}
          </div>

          {/* Live Hover Status Readout */}
          <p className="font-mono text-xs text-charcoal-light min-h-[1.25rem]" aria-live="polite">
            {hoveredDay ? (
              <>
                <span className="font-semibold text-charcoal">
                  {hoveredDay.contributionCount}{" "}
                  {hoveredDay.contributionCount === 1 ? "contribution" : "contributions"}
                </span>{" "}
                on {formatContributionDate(hoveredDay.date)}
              </>
            ) : (
              <span>Hover any square to inspect daily commit activity</span>
            )}
          </p>
        </div>

        {/* Controls: Palette Toggle + Year Switcher */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={cyclePalette}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-cream-border bg-cream-bg/70 hover:border-williams-purple-light/50 font-mono text-xs text-charcoal-light hover:text-charcoal transition cursor-pointer"
            title={`Switch color theme (current: ${palette.label})`}
          >
            <span
              className={`w-2.5 h-2.5 rounded-full bg-gradient-to-tr ${palette.swatch}`}
              aria-hidden="true"
            />
            <Palette className="w-3.5 h-3.5 opacity-75" />
            <span>{palette.label}</span>
          </button>

          <div
            className="inline-flex items-center rounded-xl border border-cream-border bg-cream-bg/70 p-0.5"
            role="group"
            aria-label="Select contribution year"
          >
            {YEARS.map((y) => {
              const active = year === y;
              return (
                <button
                  key={y}
                  type="button"
                  onClick={() => setYear(y)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-xs transition cursor-pointer ${
                    active
                      ? "bg-tufts-blue text-white shadow-sm"
                      : "text-charcoal-light hover:text-charcoal"
                  }`}
                >
                  {y}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Grid / Loading / Error */}
      {loading ? (
        <div className="overflow-x-auto pb-1">
          <div className="inline-flex gap-[3px] min-w-max animate-pulse">
            {Array.from({ length: 53 }).map((_, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[3px]">
                {Array.from({ length: 7 }).map((__, dIdx) => (
                  <div
                    key={dIdx}
                    className="w-[11px] h-[11px] rounded-[2px] bg-zinc-200/60 dark:bg-white/[0.06]"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : error || !calendar ? (
        <div className="rounded-xl border border-cream-border bg-cream-bg/60 px-4 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="font-mono text-xs text-charcoal-light">
            Live contribution telemetry is temporarily unavailable.
          </p>
          <a
            href="https://github.com/EyobelG"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-tufts-blue hover:underline shrink-0"
          >
            <span>View profile on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      ) : (
        <div className="space-y-2.5">
          <div className="overflow-x-auto pb-1">
            <div className="inline-block min-w-max">
              {/* Month Labels */}
              <div className="relative h-4 mb-1 ml-7 font-mono text-[10px] text-charcoal-light/80 select-none">
                {monthLabels.map(({ weekIndex, label }) => (
                  <span
                    key={`${label}-${weekIndex}`}
                    className="absolute top-0"
                    style={{ left: `${weekIndex * 14}px` }}
                  >
                    {label}
                  </span>
                ))}
              </div>

              {/* Day Labels + 52-week Grid */}
              <div className="flex items-start gap-2">
                <div className="grid grid-rows-7 gap-[3px] font-mono text-[10px] text-charcoal-light/70 select-none w-5 shrink-0">
                  <span className="h-[11px] leading-[11px]" />
                  <span className="h-[11px] leading-[11px]">Mon</span>
                  <span className="h-[11px] leading-[11px]" />
                  <span className="h-[11px] leading-[11px]">Wed</span>
                  <span className="h-[11px] leading-[11px]" />
                  <span className="h-[11px] leading-[11px]">Fri</span>
                  <span className="h-[11px] leading-[11px]" />
                </div>

                <div
                  key={`${year}-${palette.id}`}
                  className="grid grid-flow-col auto-cols-max gap-[3px]"
                  onMouseLeave={() => setHoveredDay(null)}
                >
                  {calendar.weeks.map((week, weekIdx) => {
                    const padTop =
                      weekIdx === 0 ? Math.max(0, 7 - week.contributionDays.length) : 0;

                    return (
                      <div key={weekIdx} className="grid grid-rows-7 gap-[3px]">
                        {Array.from({ length: padTop }).map((_, padIdx) => (
                          <div key={`pad-${padIdx}`} className="w-[11px] h-[11px]" />
                        ))}
                        {week.contributionDays.map((day, dayIdx) => {
                          const isToday = day.date === todayIso && day.contributionCount > 0;
                          const colorClass = palette.levels[day.contributionLevel];

                          return (
                            <button
                              key={day.date}
                              type="button"
                              aria-label={`${day.contributionCount} contributions on ${formatContributionDate(day.date)}`}
                              onMouseEnter={() => setHoveredDay(day)}
                              onFocus={() => setHoveredDay(day)}
                              style={{
                                animationDelay: `${(weekIdx + dayIdx) * 12}ms`,
                              }}
                              className={`gh-cell-animate w-[11px] h-[11px] rounded-[2px] transition-transform duration-150 hover:scale-125 hover:z-10 focus:outline-none focus:ring-1 focus:ring-tufts-blue cursor-pointer ${colorClass} ${
                                isToday ? "animate-pulse ring-1 ring-white/80 dark:ring-white/90" : ""
                              }`}
                            />
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-end gap-1.5 font-mono text-[10px] text-charcoal-light/80 select-none">
            <span>Less</span>
            {LEVEL_ORDER.map((lvl) => (
              <span
                key={lvl}
                className={`w-[10px] h-[10px] rounded-[2px] ${palette.levels[lvl]}`}
                aria-hidden="true"
              />
            ))}
            <span>More</span>
          </div>
        </div>
      )}
    </div>
  );
}
