import { CASES } from "@/lib/constants";
import { CaseCard } from "@/components/molecules/CaseCard";

export function SelectedWork() {
  return (
    <section className="py-section-y border-t border-ink-100 dark:border-ink-700" id="work" aria-label="Selected Work">
      <div className="container-page">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="font-mono text-xs font-medium text-ink-500 dark:text-ink-400 uppercase tracking-[0.12em] mb-3">
              Selected Work
            </p>
            <h2 className="text-[32px] leading-snug font-semibold tracking-tight text-ink-900 dark:text-white">
              Recent engagements
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 border border-ink-100 dark:border-ink-700 rounded-md overflow-hidden">
          {CASES.map((c, idx) => {
            const isRight = idx % 2 === 1;
            const isLastRow = idx >= CASES.length - 2;
            return (
              <div
                key={c.name}
                className={`${
                  !isRight ? "md:border-r border-ink-100 dark:border-ink-700" : ""
                } ${!isLastRow ? "border-b border-ink-100 dark:border-ink-700" : ""} ${
                  idx === CASES.length - 2 ? "border-b md:border-b-0 border-ink-100 dark:border-ink-700" : ""
                }`}
              >
                <CaseCard
                  index={idx + 1}
                  name={c.name}
                  description={c.description}
                  tags={c.tags}
                  metric={c.metric}
                  metricLabel={c.metricLabel}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
