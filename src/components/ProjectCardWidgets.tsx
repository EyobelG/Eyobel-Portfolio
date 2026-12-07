import React, { useMemo, useState } from "react";

const ASSETS = [
  { ticker: "QQQ", color: "#8b5cf6", ret: 0.148, vol: 0.215, aggr: 0.44, cons: 0.10 },
  { ticker: "SPY", color: "#3b82f6", ret: 0.112, vol: 0.155, aggr: 0.34, cons: 0.26 },
  { ticker: "TLT", color: "#10b981", ret: 0.054, vol: 0.115, aggr: 0.12, cons: 0.44 },
  { ticker: "GLD", color: "#f59e0b", ret: 0.068, vol: 0.130, aggr: 0.10, cons: 0.20 },
];

/**
 * Slim interactive Black-Litterman / Efficient Frontier mini-widget
 * embedded directly inside the QuantFolio project card.
 */
export function QuantFolioMiniWidget() {
  // Risk-aversion lambda: 0.5 (Aggressive) -> 5.0 (Conservative)
  const [lambda, setLambda] = useState<number>(2.0);

  const portfolio = useMemo(() => {
    // Smooth interpolation along the efficient frontier from aggressive (t=0) to conservative (t=1)
    const t = Math.min(1, Math.max(0, (lambda - 0.5) / 4.5));
    const weights = ASSETS.map((a) => ({
      ...a,
      weight: a.aggr * (1 - t) + a.cons * t,
    }));

    const expReturn = weights.reduce((acc, w) => acc + w.weight * w.ret, 0);
    // Diversified portfolio vol (accounting for imperfect equity/bond correlation)
    const rawVol = weights.reduce((acc, w) => acc + w.weight * w.vol, 0);
    const portfolioVol = rawVol * (0.82 - 0.08 * t);
    const rf = 0.042;
    const sharpe = (expReturn - rf) / portfolioVol;
    const sortino = sharpe * 1.38;

    return { t, weights, expReturn, portfolioVol, sharpe, sortino };
  }, [lambda]);

  // SVG Efficient Frontier curve coordinates (vol: 8%..20% -> x: 8..112, ret: 5%..15% -> y: 42..6)
  const frontierX = 14 + (1 - portfolio.t) * 92;
  const frontierY = 38 - Math.pow(1 - portfolio.t, 0.72) * 30;

  return (
    <div
      className="mt-4 p-3 rounded-xl border border-williams-purple/25 bg-cream-card/80 space-y-2.5"
      onClick={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-williams-gold font-semibold">
          Black-Litterman Frontier
        </span>
        <span className="font-mono text-[10px] text-charcoal-light">
          Sharpe <strong className="text-emerald-400">{portfolio.sharpe.toFixed(2)}</strong> · Sortino{" "}
          <strong className="text-tufts-blue-light">{portfolio.sortino.toFixed(2)}</strong>
        </span>
      </div>

      {/* Slim Efficient Frontier SVG + Live Point */}
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 120 46" className="w-28 h-11 shrink-0 overflow-visible" aria-label="Efficient frontier curve">
          <path
            d="M 14,38 Q 48,14 106,8"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <path d="M 14,38 Q 48,14 106,8" fill="none" stroke="#8b5cf6" strokeWidth="1.75" strokeOpacity="0.7" />
          <circle cx={frontierX} cy={frontierY} r="4" fill="#f59e0b" />
          <circle cx={frontierX} cy={frontierY} r="7.5" fill="#f59e0b" fillOpacity="0.22" />
        </svg>

        {/* Live Weight Bars */}
        <div className="flex-1 grid grid-cols-2 gap-x-2.5 gap-y-1">
          {portfolio.weights.map((w) => (
            <div key={w.ticker} className="space-y-0.5">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-charcoal font-semibold">{w.ticker}</span>
                <span className="text-charcoal-light">{Math.round(w.weight * 100)}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-cream-card-sub overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-150"
                  style={{ width: `${Math.round(w.weight * 100)}%`, backgroundColor: w.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Risk-Aversion Slider */}
      <div className="flex items-center gap-2">
        <label htmlFor="qf-risk-slider" className="font-mono text-[10px] text-charcoal-light whitespace-nowrap">
          λ={lambda.toFixed(1)}
        </label>
        <input
          id="qf-risk-slider"
          type="range"
          min="0.5"
          max="5.0"
          step="0.1"
          value={lambda}
          onChange={(e) => setLambda(parseFloat(e.target.value))}
          className="w-full accent-williams-gold h-1 cursor-pointer"
          aria-label="Risk aversion slider"
        />
        <span className="font-mono text-[10px] text-charcoal-light whitespace-nowrap">
          {(portfolio.expReturn * 100).toFixed(1)}% / {(portfolio.portfolioVol * 100).toFixed(1)}%
        </span>
      </div>
    </div>
  );
}

const AI_PHRASES = [
  "furthermore",
  "moreover",
  "delve",
  "testament",
  "tapestry",
  "crucial",
  "in conclusion",
  "comprehensive",
  "leverage",
  "landscape",
  "underscore",
  "multifaceted",
];

/**
 * Tiny interactive stylometric & lexical variance probe inside the Provenance Guard card.
 */
export function ProvenanceGuardMiniWidget() {
  const [text, setText] = useState(
    "I debugged the O(N*M) bottleneck in the memory graph, benchmarked a 79x speedup, and shipped the fix."
  );

  const analysis = useMemo(() => {
    const trimmed = text.trim();
    if (!trimmed) {
      return null;
    }

    const words: string[] = trimmed.toLowerCase().match(/[a-z0-9']+/g) ?? [];
    const sentences = trimmed
      .split(/[.!?]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const uniqueRatio = words.length ? new Set(words).size / words.length : 0;
    const avgWordLen = words.length ? words.reduce<number>((a, w) => a + w.length, 0) / words.length : 0;

    // Sentence length variance (burstiness)
    const sentLens = sentences.map((s) => (s.match(/[a-z0-9']+/gi) || []).length);
    const meanLen = sentLens.length ? sentLens.reduce((a, b) => a + b, 0) / sentLens.length : 0;
    const variance =
      sentLens.length > 1
        ? sentLens.reduce((acc, l) => acc + Math.pow(l - meanLen, 2), 0) / sentLens.length
        : 0;
    const stdDev = Math.sqrt(variance);

    // Signal 1: Stylometric uniformity (low burstiness + low TTR -> higher AI score)
    const styloScore = Math.min(1, Math.max(0, 0.72 - stdDev * 0.04 - (uniqueRatio - 0.55) * 0.6));
    // Signal 2: Lexical / template distance (AI cliché density + long formal word avg)
    const lower = trimmed.toLowerCase();
    const clichéHits = AI_PHRASES.filter((p) => lower.includes(p)).length;
    const lexicalScore = Math.min(1, Math.max(0, 0.25 + clichéHits * 0.22 + Math.max(0, avgWordLen - 5.2) * 0.14));

    const combined = 0.52 * styloScore + 0.48 * lexicalScore;
    const disagreement = Math.abs(styloScore - lexicalScore);

    let verdict = "Unsure (signals split)";
    let badgeClass = "text-amber-400 border-amber-500/30 bg-amber-500/10";
    if (disagreement < 0.28) {
      if (combined < 0.42) {
        verdict = "Human-Likely";
        badgeClass = "text-emerald-400 border-emerald-500/30 bg-emerald-500/10";
      } else if (combined > 0.62) {
        verdict = "AI-Likely";
        badgeClass = "text-rose-400 border-rose-500/30 bg-rose-500/10";
      }
    }

    return {
      ttr: uniqueRatio,
      stdDev,
      styloScore,
      lexicalScore,
      combined,
      verdict,
      badgeClass,
    };
  }, [text]);

  return (
    <div
      className="mt-4 p-3 rounded-xl border border-emerald-500/25 bg-cream-card/80 space-y-2"
      onClick={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 font-semibold">
          Live Stylometric Probe
        </span>
        {analysis && (
          <span className={`px-2 py-0.5 rounded-full border font-mono text-[10px] font-semibold ${analysis.badgeClass}`}>
            {analysis.verdict} ({Math.round(analysis.combined * 100)}%)
          </span>
        )}
      </div>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste a sentence to test variance & lexical score..."
        className="w-full px-2.5 py-1.5 rounded-lg border border-cream-border bg-cream-card-sub/70 text-[11px] font-mono text-charcoal placeholder:text-charcoal-light/60 focus:outline-none focus:border-williams-gold/60"
        aria-label="Test sentence for stylometric variance and lexical score"
      />

      {analysis && (
        <div className="flex items-center justify-between text-[10px] font-mono text-charcoal-light">
          <span>TTR: {(analysis.ttr * 100).toFixed(0)}%</span>
          <span>Stylo: {analysis.styloScore.toFixed(2)}</span>
          <span>Lexical: {analysis.lexicalScore.toFixed(2)}</span>
        </div>
      )}
    </div>
  );
}
