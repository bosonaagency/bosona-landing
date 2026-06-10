import { SITE } from "@/lib/constants";
import { Button } from "@/components/atoms/Button";
import { StatusDot } from "@/components/atoms/StatusDot";

export function Hero() {
  return (
    <section className="py-20 lg:py-24" id="top">
      <div className="container-page">
        <div className="grid lg:grid-cols-[1fr_340px] gap-16 items-start">
          {/* Left */}
          <div>
            <p className="font-mono text-xs font-medium text-ink-500 dark:text-ink-400 uppercase tracking-[0.12em] mb-6">
              Systems-First Engineering Team
            </p>
            <h1 className="text-display-1 font-semibold text-ink-900 dark:text-white mb-6 max-w-[840px]">
              Building Scalable Software Systems
            </h1>
            <p className="text-xl leading-relaxed text-ink-700 dark:text-ink-300 max-w-[620px] mb-10">
              {SITE.description}
            </p>
            <div className="flex gap-3">
              <Button href="#contact" variant="primary" arrow>
                Work With Us
              </Button>
              <Button href="#work" variant="secondary">
                View Projects
              </Button>
            </div>
          </div>

          {/* Right — Meta ticket */}
          <div className="hidden lg:block border border-ink-100 dark:border-ink-700 rounded-md bg-white dark:bg-ink-800 font-mono text-xs text-ink-900 dark:text-ink-100 leading-[1.7] overflow-hidden mt-3">
            <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-ink-100 dark:border-ink-700 bg-paper dark:bg-ink-900">
              <div className="flex items-center gap-2 text-ink-500 dark:text-ink-400 uppercase tracking-[0.12em] text-[10px]">
                <span className="w-2 h-2 rounded-sm bg-ink-900 dark:bg-ink-100 inline-block" />
                bosona.meta
              </div>
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-ink-200 dark:bg-ink-600" />
                <span className="w-1.5 h-1.5 rounded-full bg-ink-200 dark:bg-ink-600" />
                <span className="w-1.5 h-1.5 rounded-full bg-ink-200 dark:bg-ink-600" />
              </div>
            </div>
            <div className="px-3.5 py-3">
              {[
                { k: "host", v: "bosona.engineering" },
                { k: "status", v: "accepting \u00b7 2 slots Q3", dot: true },
                { k: "focus", v: "systems \u00b7 ai \u00b7 platform" },
                { k: "stack", v: "ts \u00b7 py \u00b7 c# \u00b7 scala" },
                { k: "since", v: "2025 \u00b7 tallinn \u00b7 estonia" },
                { k: "build", v: "v1.0.4 \u00b7 a3f2c19" },
              ].map((row) => (
                <div key={row.k} className="grid grid-cols-[56px_1fr] py-[3px]">
                  <span className="text-ink-500 dark:text-ink-400">{row.k}</span>
                  <span className="text-ink-900 dark:text-ink-100">
                    {row.dot && <StatusDot />}
                    {row.v}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between px-3.5 py-2 border-t border-ink-100 dark:border-ink-700 bg-paper dark:bg-ink-900 text-[10px] text-ink-500 dark:text-ink-400 tracking-[0.08em]">
              <span>READ &middot; main</span>
              <span>last deploy &middot; 14 May 2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
