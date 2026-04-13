import { STATS } from "@/lib/constants";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { StatCard } from "@/components/molecules/StatCard";

export function About() {
  return (
    <section className="py-section-y border-t border-ink-100 dark:border-ink-700" id="about" aria-label="About Bosona">
      <div className="container-page">
        {/* Header */}
        <div className="grid lg:grid-cols-[360px_1fr] gap-16 mb-14">
          <div>
            <p className="font-mono text-xs font-medium text-ink-500 dark:text-ink-400 uppercase tracking-[0.12em] mb-3">
              About
            </p>
            <h2 className="text-[32px] leading-snug font-semibold tracking-tight text-ink-900 dark:text-white">
              More than just development
            </h2>
          </div>
          <div className="max-w-[600px] self-end">
            <p className="text-[19px] leading-relaxed text-ink-900 dark:text-white mb-5">
              Bosona is built around strong engineering execution and systems thinking.
            </p>
            <p className="text-base leading-relaxed text-ink-700 dark:text-ink-300">
              We design software with scalability, reliability, and maintainability at its core — from architecture to deployment. We focus on building systems that perform under real-world scale and evolve over time.
            </p>
          </div>
        </div>

        {/* Photo + Stats */}
        <div className="grid lg:grid-cols-[1fr_320px] gap-8 items-stretch">
          <div className="bg-ink-100 dark:bg-ink-800 rounded-md border border-ink-100 dark:border-ink-700 min-h-[320px] flex flex-col items-center justify-center gap-2.5">
            <svg className="w-8 h-8 text-ink-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
              <circle cx="12" cy="13" r="3" />
            </svg>
            <p className="font-mono text-[11px] text-ink-400 uppercase tracking-[0.12em] text-center leading-relaxed">
              Team photo pending<br />
              <span className="opacity-70">Real &middot; desaturated &middot; no stock</span>
            </p>
          </div>

          <div className="flex flex-col justify-between p-7 bg-white dark:bg-ink-800 border border-ink-100 dark:border-ink-700 rounded-md">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`${i < STATS.length - 1 ? "pb-6 border-b border-ink-100 dark:border-ink-700 mb-6" : ""}`}
              >
                <StatCard value={stat.value} label={stat.label} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
