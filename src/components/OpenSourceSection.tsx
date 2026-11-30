import React, { useState } from "react";
import { OPEN_SOURCE_DATA } from "../data";
import { GitMerge, GitPullRequest, ExternalLink, CheckCircle2, SearchCode } from "lucide-react";
import { motion } from "motion/react";

export default function OpenSourceSection() {
  const [selectedStack, setSelectedStack] = useState<string>("All");

  const allStacks = ["All", "Node.js", "Rust", "R7RS Scheme"];

  const filtered =
    selectedStack === "All"
      ? OPEN_SOURCE_DATA
      : OPEN_SOURCE_DATA.filter((item) => item.stack.includes(selectedStack));

  const totalPRs = OPEN_SOURCE_DATA.reduce((sum, item) => sum + item.prs.length, 0);

  return (
    <div className="space-y-8" id="opensource-container">
      {/* Header + Stats Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <p className="text-sm text-charcoal-light max-w-2xl leading-relaxed">
          Merged upstream pull requests and triaged issues across production developer tools, Apache Spark/Arrow native execution, and language documentation.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <GitMerge className="w-3.5 h-3.5" />
            <span>{totalPRs} Merged PRs</span>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-cream-border bg-cream-card/70 px-3 py-1 font-mono text-xs text-charcoal-light">
            <span>{OPEN_SOURCE_DATA.length} Repositories</span>
          </div>
        </div>
      </div>

      {/* Stack Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {allStacks.map((stack) => {
          const active = selectedStack === stack;
          return (
            <button
              key={stack}
              type="button"
              onClick={() => setSelectedStack(stack)}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs transition cursor-pointer border ${
                active
                  ? "bg-tufts-blue text-white border-tufts-blue shadow-sm"
                  : "bg-cream-card/60 text-charcoal-light border-cream-border hover:border-tufts-blue/40 hover:text-charcoal"
              }`}
            >
              {stack}
            </button>
          );
        })}
      </div>

      {/* Contribution Cards */}
      <div className="grid grid-cols-1 gap-5">
        {filtered.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            className="group relative rounded-2xl border border-cream-border bg-cream-card/70 backdrop-blur-md p-6 transition-all hover:border-emerald-500/40 hover:shadow-[0_10px_30px_rgba(16,185,129,0.08)]"
          >
            {/* Top Row: Logo + Repo + Status + PR Links */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                {item.logo ? (
                  <a
                    href={item.siteUrl || item.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 mt-0.5"
                    title={item.project}
                  >
                    <img
                      src={item.logo}
                      alt={`${item.project} logo`}
                      className="w-10 h-10 rounded-xl border border-cream-border shadow-sm object-cover"
                    />
                  </a>
                ) : (
                  <div className="w-10 h-10 rounded-xl border border-cream-border bg-cream-bg/70 flex items-center justify-center shrink-0 mt-0.5 text-emerald-500">
                    <GitMerge className="w-5 h-5" />
                  </div>
                )}

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={item.siteUrl || item.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-serif text-xl font-semibold text-charcoal hover:text-tufts-blue transition inline-flex items-center gap-1.5"
                    >
                      {item.project}
                      <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                    </a>
                    {item.prs.length > 0 ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                        <GitMerge className="w-3 h-3" />
                        Merged · {item.date}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-tufts-blue/30 bg-tufts-blue/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-tufts-blue">
                        <SearchCode className="w-3 h-3" />
                        Issue Filed · {item.date}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-charcoal-light">
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-charcoal transition"
                    >
                      {item.repo}
                    </a>
                    {item.siteUrl && (
                      <>
                        <span>•</span>
                        <a
                          href={item.siteUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-tufts-blue hover:underline inline-flex items-center gap-1"
                        >
                          {item.siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </>
                    )}
                    <span>•</span>
                    <span className="text-williams-purple dark:text-williams-gold font-medium">
                      {item.highlight}
                    </span>
                  </div>
                </div>
              </div>

              {/* PR Badges */}
              <div className="flex flex-wrap gap-2 shrink-0">
                {item.prs.map((pr) => (
                  <a
                    key={pr.number}
                    href={pr.url}
                    target="_blank"
                    rel="noreferrer"
                    title={`${pr.title} (Merged ${pr.mergedDate})`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-cream-border bg-cream-bg/70 px-3 py-1.5 font-mono text-xs font-medium text-charcoal hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-300 transition"
                  >
                    <GitPullRequest className="w-3.5 h-3.5 text-emerald-500" />
                    <span>PR {pr.number}</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                ))}
                {item.issues?.map((issue) => (
                  <a
                    key={issue.number}
                    href={issue.url}
                    target="_blank"
                    rel="noreferrer"
                    title={`${issue.title} (${issue.status})`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-cream-border bg-cream-bg/70 px-3 py-1.5 font-mono text-xs font-medium text-charcoal hover:border-tufts-blue/50 hover:text-tufts-blue transition"
                  >
                    <SearchCode className="w-3.5 h-3.5 text-tufts-blue" />
                    <span>Issue {issue.number}</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                ))}
              </div>
            </div>

            {/* Summary */}
            <p className="mt-4 text-sm text-charcoal-light leading-relaxed">
              {item.summary}
            </p>

            {/* Technical Details */}
            <ul className="mt-3 space-y-1.5">
              {item.details.map((detail, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-xs text-charcoal-light leading-relaxed"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            {/* Stack Tags */}
            <div className="mt-4 pt-3 border-t border-cream-border/60 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-cream-border bg-cream-bg/50 px-2.5 py-0.5 font-mono text-[11px] text-charcoal-light"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <span className="font-mono text-[11px] text-charcoal-light">
                {item.prs.length > 0
                  ? item.prs.map((p) => p.mergedDate).join(" · ")
                  : item.issues?.map((i) => i.status).join(" · ")}
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
