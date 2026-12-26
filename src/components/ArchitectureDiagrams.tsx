import React from "react";

/**
 * Each diagram draws one mechanism from a real project, not its component tree:
 * the decision the architecture actually turns on.
 */

function Diagram({
  viewBox,
  label,
  caption,
  children
}: {
  viewBox: string;
  label: string;
  caption: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <figure className="rounded-2xl border border-cream-border bg-zinc-500/[0.03] dark:bg-white/[0.03] p-4 sm:p-5">
      <svg viewBox={viewBox} role="img" aria-label={label} className="w-full h-auto text-charcoal">
        {children}
      </svg>
      <figcaption className="text-[13px] leading-relaxed text-charcoal-light pt-3 mt-3 border-t border-dashed border-cream-border">
        {caption}
      </figcaption>
    </figure>
  );
}

const arrow = (
  <defs>
    <marker id="arch-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
    </marker>
  </defs>
);

function InboundDiagram() {
  return (
    <Diagram
      viewBox="0 0 760 460"
      label="Browser splits into an authenticated data path, verified by Firebase and enforced by 22 Postgres row-level-security policies, and a public map-tile path that bypasses the backend entirely."
      caption={
        <>
          <b className="text-charcoal font-semibold">Inbound.</b> Authorization is enforced at the database, not in
          application code - 22 RLS policies evaluate every query inside the boundary, so a forgotten check in one
          route can't leak a row. Map tiles carry no user data, so they skip the backend entirely for latency.
        </>
      }
    >
      {arrow}
      <rect x="280" y="10" width="200" height="44" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="380" y="37" textAnchor="middle" fontSize="13" fontWeight={600} fill="currentColor">Browser</text>

      <line x1="340" y1="54" x2="210" y2="96" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
      <line x1="420" y1="54" x2="560" y2="96" stroke="currentColor" className="text-tufts-blue" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />

      <rect x="100" y="98" width="220" height="46" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="210" y="125" textAnchor="middle" fontSize="12.5" fontWeight={600} fill="currentColor">Next.js server</text>

      <line x1="210" y1="144" x2="210" y2="182" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
      <text x="222" y="168" fontSize="10" fill="currentColor" opacity={0.65}>verifies ID token</text>
      <rect x="100" y="184" width="220" height="40" rx="8" fill="none" strokeDasharray="3 3" stroke="currentColor" strokeWidth="1.5" />
      <text x="210" y="208" textAnchor="middle" fontSize="11" fill="currentColor">Firebase Auth</text>

      <line x1="210" y1="224" x2="210" y2="262" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
      <text x="222" y="248" fontSize="10" fill="currentColor" opacity={0.65}>withUser(uid) opens txn</text>

      <rect x="40" y="320" width="340" height="120" rx="10" className="text-tufts-blue" fill="currentColor" fillOpacity={0.08} stroke="currentColor" strokeWidth="1.6" />
      <text x="58" y="342" fontSize="10" fontWeight={700} className="text-tufts-blue" fill="currentColor" letterSpacing="0.06em">RLS BOUNDARY</text>
      <text x="210" y="368" textAnchor="middle" fontSize="12.5" fontWeight={600} fill="currentColor">Cloud SQL - Postgres + PostGIS</text>
      <text x="210" y="388" textAnchor="middle" fontSize="10.5" fill="currentColor" opacity={0.65}>22 RLS policies · 11 tables · GiST indexes</text>
      <text x="210" y="420" textAnchor="middle" fontSize="10" className="text-tufts-blue" fill="currentColor">a row you don't own simply isn't returned</text>
      <line x1="210" y1="264" x2="210" y2="318" className="text-tufts-blue" stroke="currentColor" strokeWidth="2" markerEnd="url(#arch-arrow)" />

      <rect x="460" y="98" width="220" height="46" rx="8" fill="none" className="text-tufts-blue" stroke="currentColor" strokeWidth="1.5" />
      <text x="570" y="125" textAnchor="middle" fontSize="12.5" fontWeight={600} fill="currentColor">MapLibre GL</text>
      <line x1="570" y1="144" x2="570" y2="182" className="text-tufts-blue" stroke="currentColor" strokeDasharray="4 3" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
      <rect x="460" y="184" width="220" height="40" rx="8" fill="none" className="text-tufts-blue" strokeDasharray="3 3" stroke="currentColor" strokeWidth="1.5" />
      <text x="570" y="208" textAnchor="middle" fontSize="11" fill="currentColor">OpenFreeMap tile CDN</text>
      <line x1="570" y1="224" x2="570" y2="438" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" opacity={0.4} />
      <text x="584" y="330" fontSize="9.5" fill="currentColor" opacity={0.55}>never touches the</text>
      <text x="584" y="344" fontSize="9.5" fill="currentColor" opacity={0.55}>RLS boundary</text>
    </Diagram>
  );
}

function ShardPilotDiagram() {
  return (
    <Diagram
      viewBox="0 0 760 430"
      label="A router writes to both source and target shards during migration using a version derived from the current fencing token; cutover is a compare-and-swap on that token, so a stalled coordinator holding a stale token is rejected instead of corrupting the live routing table."
      caption={
        <>
          <b className="text-charcoal font-semibold">ShardPilot.</b> Cutover isn't a flag flip - it's a compare-and-swap
          on a monotonic fencing token. A coordinator that stalls past its lease and wakes up still holding the old
          token gets rejected instead of overwriting whichever coordinator already won, which is what actually
          prevents split-brain during a live migration.
        </>
      }
    >
      {arrow}
      <rect x="280" y="10" width="200" height="40" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="380" y="35" textAnchor="middle" fontSize="12.5" fontWeight={600} fill="currentColor">Put(key, value)</text>

      <line x1="380" y1="50" x2="380" y2="84" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
      <rect x="210" y="86" width="340" height="46" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="380" y="106" textAnchor="middle" fontSize="11.5" fontWeight={600} fill="currentColor">Router</text>
      <text x="380" y="123" textAnchor="middle" fontSize="10" fill="currentColor" opacity={0.65}>writeVer = (fencingToken &lt;&lt; 32) | seq</text>

      <line x1="320" y1="132" x2="200" y2="172" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
      <line x1="440" y1="132" x2="560" y2="172" className="text-tufts-blue" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />

      <rect x="40" y="174" width="680" height="110" rx="10" className="text-tufts-blue" fill="currentColor" fillOpacity={0.06} stroke="currentColor" strokeDasharray="3 4" strokeWidth="1.2" />
      <text x="58" y="194" fontSize="9.5" letterSpacing="0.06em" className="text-tufts-blue" fill="currentColor">DUAL_WRITE</text>

      <rect x="80" y="210" width="240" height="56" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="200" y="232" textAnchor="middle" fontSize="11.5" fontWeight={600} fill="currentColor">Source shard</text>
      <text x="200" y="250" textAnchor="middle" fontSize="10" fill="currentColor" opacity={0.65}>accepts writeVer &gt;= local version</text>

      <rect x="440" y="210" width="240" height="56" rx="8" className="text-tufts-blue" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="560" y="232" textAnchor="middle" fontSize="11.5" fontWeight={600} fill="currentColor">Target shard</text>
      <text x="560" y="250" textAnchor="middle" fontSize="10" fill="currentColor" opacity={0.65}>backfill + live writes converge</text>

      <line x1="380" y1="284" x2="380" y2="304" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
      <rect x="210" y="306" width="340" height="42" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="380" y="332" textAnchor="middle" fontSize="11" fontWeight={600} fill="currentColor">VERIFY: row count + CRC32 match</text>

      <line x1="320" y1="348" x2="200" y2="366" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
      <line x1="440" y1="348" x2="560" y2="366" className="text-tufts-blue" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />

      <rect x="60" y="368" width="280" height="54" rx="8" fill="none" strokeDasharray="3 3" stroke="currentColor" strokeWidth="1.3" opacity={0.65} />
      <text x="200" y="390" textAnchor="middle" fontSize="10.5" fontWeight={600} fill="currentColor" opacity={0.75}>CAS(token=N) from a stale coordinator</text>
      <text x="200" y="408" textAnchor="middle" fontSize="9.5" fill="currentColor" opacity={0.6}>token already N+1 &rarr; rejected, no-op</text>

      <rect x="420" y="368" width="280" height="54" rx="8" className="text-tufts-blue" fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth="1.8" />
      <text x="560" y="390" textAnchor="middle" fontSize="10.5" fontWeight={700} fill="currentColor">CAS(token=N &rarr; N+1) wins</text>
      <text x="560" y="408" textAnchor="middle" fontSize="9.5" fill="currentColor" opacity={0.75}>primary flips to target, atomically</text>
    </Diagram>
  );
}

function QuantFolioDiagram() {
  return (
    <Diagram
      viewBox="0 0 760 290"
      label="Historical backtest data stays entirely offline and never writes an order; only a diff engine, which reads real Alpaca positions and compares them to the backtest's target weights, has write access, and it only ever writes the gap."
      caption={
        <>
          <b className="text-charcoal font-semibold">QuantFolio.</b> The backtest engine produces an opinion across
          six allocation rules; it never gets a write path. The <b className="text-charcoal font-semibold">diff engine</b> is
          the one component with access to place a real Alpaca order - and it only ever writes the gap between target
          and live positions, never the raw model output.
        </>
      }
    >
      {arrow}
      <rect x="15" y="15" width="330" height="175" rx="10" fill="none" stroke="currentColor" strokeDasharray="3 4" strokeWidth="1.1" opacity={0.5} />
      <text x="30" y="34" fontSize="9.5" letterSpacing="0.06em" fill="currentColor" opacity={0.55}>OFFLINE - HISTORICAL ONLY</text>

      <rect x="34" y="50" width="135" height="44" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="101" y="76" textAnchor="middle" fontSize="11.5" fontWeight={600} fill="currentColor">Market data</text>
      <line x1="169" y1="72" x2="216" y2="72" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
      <rect x="218" y="50" width="105" height="44" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="270" y="76" textAnchor="middle" fontSize="11.5" fontWeight={600} fill="currentColor">Backtest</text>

      <line x1="270" y1="94" x2="270" y2="134" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
      <rect x="55" y="136" width="240" height="34" rx="8" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <text x="175" y="157" textAnchor="middle" fontSize="10" fill="currentColor">target weights (best Sharpe)</text>

      <line x1="296" y1="153" x2="400" y2="153" className="text-tufts-blue" stroke="currentColor" strokeWidth="2" markerEnd="url(#arch-arrow)" />

      <rect x="402" y="15" width="340" height="175" rx="10" className="text-tufts-blue" fill="currentColor" fillOpacity={0.07} stroke="currentColor" strokeWidth="1.5" />
      <text x="418" y="34" fontSize="9.5" letterSpacing="0.06em" className="text-tufts-blue" fill="currentColor">LIVE - TOUCHES REAL ACCOUNT</text>

      <rect x="570" y="50" width="150" height="44" rx="8" fill="none" className="text-tufts-blue" stroke="currentColor" strokeWidth="1.5" />
      <text x="645" y="76" textAnchor="middle" fontSize="11.5" fontWeight={600} fill="currentColor">Alpaca account</text>
      <line x1="570" y1="72" x2="535" y2="72" className="text-tufts-blue" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />

      <rect x="420" y="128" width="210" height="44" rx="8" className="text-tufts-blue" fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth="2" />
      <text x="525" y="154" textAnchor="middle" fontSize="12" fontWeight={700} fill="currentColor">Diff engine</text>
      <line x1="630" y1="150" x2="672" y2="136" className="text-tufts-blue" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#arch-arrow)" />
      <text x="700" y="124" textAnchor="middle" fontSize="9" className="text-tufts-blue" fill="currentColor">order</text>

      <text x="34" y="225" fontSize="10" fill="currentColor" opacity={0.6}>Nothing offline can place an order - the diff engine is</text>
      <text x="34" y="242" fontSize="10" fill="currentColor" opacity={0.6}>the only write path, and it only ever writes the gap.</text>
    </Diagram>
  );
}

function CoReadDiagram() {
  return (
    <Diagram
      viewBox="0 0 760 250"
      label="An untrusted EPUB file is parsed client-side inside a boundary enforcing zip-bomb and path-traversal limits before sanitized content reaches the reading room; room access is governed separately by row-level security and a race-safe database trigger."
      caption={
        <>
          <b className="text-charcoal font-semibold">CoRead.</b> The trust boundary is the file parser, not the
          server - an EPUB is attacker-controlled XML inside a ZIP, sanitized client-side before anything reaches the
          DOM. Room access is a separate concern: RLS decides who can read, and a race-safe DB trigger (not an
          app-code check) stops two simultaneous joins from overshooting the plan limit.
        </>
      }
    >
      {arrow}
      <rect x="20" y="25" width="140" height="44" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="90" y="52" textAnchor="middle" fontSize="11.5" fontWeight={600} fill="currentColor">EPUB upload</text>
      <line x1="160" y1="47" x2="204" y2="47" className="text-tufts-blue" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#arch-arrow)" />

      <rect x="206" y="10" width="250" height="84" rx="10" className="text-tufts-blue" fill="currentColor" fillOpacity={0.08} stroke="currentColor" strokeWidth="1.6" />
      <text x="222" y="28" fontSize="9" letterSpacing="0.05em" className="text-tufts-blue" fill="currentColor">PARSE BOUNDARY (client-side)</text>
      <text x="331" y="50" textAnchor="middle" fontSize="10" fill="currentColor">zip-bomb limit</text>
      <text x="331" y="66" textAnchor="middle" fontSize="10" fill="currentColor">path-traversal check</text>
      <text x="331" y="82" textAnchor="middle" fontSize="10" fill="currentColor">XHTML sanitize</text>

      <line x1="456" y1="52" x2="498" y2="52" className="text-tufts-blue" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#arch-arrow)" />
      <rect x="500" y="30" width="220" height="44" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="610" y="57" textAnchor="middle" fontSize="11.5" fontWeight={600} fill="currentColor">Reading room</text>

      <text x="20" y="130" fontSize="10" letterSpacing="0.06em" fill="currentColor" opacity={0.55}>TWO INDEPENDENT ROOM GUARDS</text>
      <rect x="20" y="144" width="330" height="56" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="34" y="164" fontSize="11" fontWeight={700} fill="currentColor">Postgres RLS</text>
      <text x="34" y="182" fontSize="9.5" fill="currentColor" opacity={0.65}>who can read this room's rows</text>

      <rect x="390" y="144" width="330" height="56" rx="8" fill="none" className="text-tufts-blue" stroke="currentColor" strokeWidth="1.5" />
      <text x="404" y="164" fontSize="11" fontWeight={700} fill="currentColor">DB trigger, race-safe lock</text>
      <text x="404" y="182" fontSize="9.5" fill="currentColor" opacity={0.65}>won't admit member past the plan cap</text>
    </Diagram>
  );
}

function AgenticRagDiagram() {
  return (
    <Diagram
      viewBox="0 0 760 270"
      label="User queries route through a markdown-structure RAG retriever with a validated distance cutoff and an MCP tool-calling loop before a multi-signal guardrail scores confidence."
      caption={
        <>
          <b className="text-charcoal font-semibold">AI 201 &amp; ContextLens.</b> Retrieval chunks on document headers
          and enforces an explicit distance cutoff (0.452 in-corpus vs. 0.754 out-of-scope) before the agent invokes
          typed MCP tools, with a fallback constraint-relaxation retry and multi-signal guardrail.
        </>
      }
    >
      {arrow}
      <rect x="20" y="34" width="130" height="46" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="85" y="61" textAnchor="middle" fontSize="12" fontWeight={600} fill="currentColor">Query / Context</text>

      <line x1="150" y1="57" x2="196" y2="57" className="text-tufts-blue" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#arch-arrow)" />

      <rect x="198" y="18" width="176" height="78" rx="10" className="text-tufts-blue" fill="currentColor" fillOpacity={0.08} stroke="currentColor" strokeWidth="1.6" />
      <text x="212" y="36" fontSize="9" fontWeight={700} letterSpacing="0.05em" className="text-tufts-blue" fill="currentColor">RAG + CUTOFF</text>
      <text x="286" y="56" textAnchor="middle" fontSize="11" fontWeight={600} fill="currentColor">Header Chunking</text>
      <text x="286" y="74" textAnchor="middle" fontSize="9.5" fill="currentColor" opacity={0.7}>hybrid search · dist &lt; 0.45</text>

      <line x1="374" y1="57" x2="420" y2="57" className="text-tufts-blue" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#arch-arrow)" />

      <rect x="422" y="18" width="150" height="78" rx="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="436" y="36" fontSize="9" fontWeight={700} letterSpacing="0.05em" fill="currentColor" opacity={0.6}>AGENT + MCP</text>
      <text x="497" y="56" textAnchor="middle" fontSize="11" fontWeight={600} fill="currentColor">Typed Tool Suite</text>
      <text x="497" y="74" textAnchor="middle" fontSize="9.5" fill="currentColor" opacity={0.7}>looser-retry on 0 hits</text>

      <line x1="572" y1="57" x2="612" y2="57" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#arch-arrow)" />

      <rect x="614" y="24" width="126" height="66" rx="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="677" y="52" textAnchor="middle" fontSize="11" fontWeight={600} fill="currentColor">Guardrail / Eval</text>
      <text x="677" y="70" textAnchor="middle" fontSize="9.5" fill="currentColor" opacity={0.7}>audit trail + unsure</text>

      <line x1="286" y1="96" x2="286" y2="152" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" opacity={0.5} />
      <rect x="198" y="154" width="374" height="58" rx="8" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <text x="214" y="176" fontSize="10.5" fontWeight={700} fill="currentColor">Sandboxed Verification</text>
      <text x="214" y="195" fontSize="9.5" fill="currentColor" opacity={0.65}>LLM-authored tests execute in isolation (ContextLens) · signals abstain on disagreement</text>
    </Diagram>
  );
}

function PaperworkNavigatorDiagram() {
  return (
    <Diagram
      viewBox="0 0 760 320"
      label="On-device OCR and PDF parsing feed a local Okapi BM25 RAG retriever across 12 regulatory corpora and on-device inference via Gemini Nano on Web or Apple Foundation Models on iOS; a local PII scrubber redacts sensitive identifiers before sanitized prompts reach Gemini 3.5 Flash Lite or Cloud Firestore."
      caption={
        <>
          <b className="text-charcoal font-semibold">Paperwork Navigator.</b> The privacy boundary sits on the client:
          raw documents and PII never leave the device; cloud models (<b className="text-charcoal font-semibold">Gemini
          3.5 Flash Lite</b>) and Firestore history only see redacted context after local{" "}
          <b className="text-charcoal font-semibold">Gemini Nano</b> /{" "}
          <b className="text-charcoal font-semibold">Apple Foundation Models</b> triage and 12-corpus Okapi BM25 RAG.
        </>
      }
    >
      {arrow}
      {/* On-Device Privacy Boundary */}
      <rect x="16" y="14" width="448" height="292" rx="10" className="text-tufts-blue" fill="currentColor" fillOpacity={0.08} stroke="currentColor" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="9.5" fontWeight={700} letterSpacing="0.06em" className="text-tufts-blue" fill="currentColor">ON-DEVICE PRIVACY BOUNDARY (Web + iOS)</text>

      <rect x="32" y="50" width="188" height="48" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="126" y="71" textAnchor="middle" fontSize="11" fontWeight={600} fill="currentColor">Document / Photo / PDF</text>
      <text x="126" y="87" textAnchor="middle" fontSize="9.5" fill="currentColor" opacity={0.65}>Vision OCR · PDFKit · pdfjs-dist</text>

      <line x1="126" y1="98" x2="126" y2="122" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />

      <rect x="32" y="124" width="188" height="50" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="126" y="145" textAnchor="middle" fontSize="11" fontWeight={600} fill="currentColor">Local Okapi BM25 RAG</text>
      <text x="126" y="162" textAnchor="middle" fontSize="9.5" fill="currentColor" opacity={0.65}>12 regulatory corpora</text>

      <line x1="220" y1="74" x2="246" y2="74" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
      <line x1="220" y1="149" x2="246" y2="149" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />

      <rect x="248" y="50" width="200" height="124" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="348" y="73" textAnchor="middle" fontSize="11.5" fontWeight={700} fill="currentColor">On-Device Triage</text>
      <text x="348" y="96" textAnchor="middle" fontSize="10" fill="currentColor" opacity={0.8}>Gemini Nano (Web)</text>
      <text x="348" y="114" textAnchor="middle" fontSize="10" fill="currentColor" opacity={0.8}>Apple @Generable (iOS)</text>
      <text x="348" y="132" textAnchor="middle" fontSize="9.5" fill="currentColor" opacity={0.65}>10-lang summary + TTS</text>
      <text x="348" y="156" textAnchor="middle" fontSize="9" fontWeight={600} className="text-tufts-blue" fill="currentColor">PREFER_ON_DEVICE</text>

      <line x1="348" y1="174" x2="348" y2="200" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />

      <rect x="32" y="202" width="416" height="86" rx="8" fill="none" className="text-tufts-blue" stroke="currentColor" strokeWidth="1.5" />
      <text x="240" y="224" textAnchor="middle" fontSize="11" fontWeight={700} fill="currentColor">Local PII Scrubber (PiiScrubber.swift / Web JS)</text>
      <text x="240" y="244" textAnchor="middle" fontSize="9.5" fill="currentColor" opacity={0.7}>Masks SSNs, EINs, emails, phones &amp; account/case IDs</text>
      <text x="240" y="263" textAnchor="middle" fontSize="9.5" className="text-tufts-blue" fill="currentColor">+ iOS OCR ID-region redaction · raw PII never leaves device</text>

      {/* Crossing to Cloud */}
      <path d="M 448 224 L 492 224 L 492 107 L 534 107" fill="none" className="text-tufts-blue" stroke="currentColor" strokeWidth="1.7" markerEnd="url(#arch-arrow)" />
      <line x1="448" y1="252" x2="534" y2="252" className="text-tufts-blue" stroke="currentColor" strokeWidth="1.7" markerEnd="url(#arch-arrow)" />
      <text x="492" y="276" textAnchor="middle" fontSize="9" className="text-tufts-blue" fill="currentColor">sanitized only</text>

      {/* Cloud Zone */}
      <rect x="520" y="14" width="224" height="292" rx="10" fill="none" stroke="currentColor" strokeDasharray="3 4" strokeWidth="1.2" opacity={0.7} />
      <text x="536" y="34" fontSize="9.5" letterSpacing="0.06em" fill="currentColor" opacity={0.6}>CLOUD (OPT-IN / FALLBACK)</text>

      <rect x="536" y="54" width="192" height="106" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="632" y="78" textAnchor="middle" fontSize="11.5" fontWeight={600} fill="currentColor">Gemini 3.5 Flash Lite</text>
      <text x="632" y="99" textAnchor="middle" fontSize="9.5" fill="currentColor" opacity={0.7}>ONLY_IN_CLOUD letter draft</text>
      <text x="632" y="117" textAnchor="middle" fontSize="9.5" fill="currentColor" opacity={0.65}>Remote Config gated</text>
      <text x="632" y="135" textAnchor="middle" fontSize="9.5" fill="currentColor" opacity={0.65}>or local-model fallback</text>

      <rect x="536" y="204" width="192" height="84" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="632" y="229" textAnchor="middle" fontSize="11.5" fontWeight={600} fill="currentColor">Cloud Firestore</text>
      <text x="632" y="249" textAnchor="middle" fontSize="9.5" fill="currentColor" opacity={0.7}>Anonymous Auth + App Check</text>
      <text x="632" y="267" textAnchor="middle" fontSize="9.5" fill="currentColor" opacity={0.65}>scrubbed user history</text>
    </Diagram>
  );
}

export default function ArchitectureDiagrams() {
  return (
    <div className="space-y-10">
      <PaperworkNavigatorDiagram />
      <AgenticRagDiagram />
      <ShardPilotDiagram />
      <InboundDiagram />
      <QuantFolioDiagram />
      <CoReadDiagram />
    </div>
  );
}
