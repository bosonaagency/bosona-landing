import { Tag } from "@/components/atoms/Tag";

interface CaseCardProps {
  index: number;
  name: string;
  description: string;
  tags: readonly string[];
  metric: string;
  metricLabel: string;
}

export function CaseCard({ index, name, description, tags, metric, metricLabel }: CaseCardProps) {
  return (
    <article className="p-7 bg-white dark:bg-ink-800 hover:bg-ink-050 dark:hover:bg-ink-900 transition-colors duration-[120ms] flex flex-col">
      <div className="flex items-baseline justify-between mb-2">
        <p className="font-mono text-[11px] text-accent tracking-[0.12em] uppercase">
          Case {String(index).padStart(2, "0")}
        </p>
        <svg className="w-4 h-4 text-ink-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 17 17 7" /><path d="M7 7h10v10" />
        </svg>
      </div>
      <h3 className="text-[22px] font-semibold tracking-tight text-ink-900 dark:text-white mb-2.5">
        {name}
      </h3>
      <p className="text-sm text-ink-700 dark:text-ink-300 leading-relaxed mb-4">
        {description}
      </p>
      <div className="flex gap-1.5 flex-wrap mb-5">
        {tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      <div className="mt-auto border-t border-ink-100 dark:border-ink-700 pt-3.5 flex items-center gap-3">
        <span className="text-[26px] font-semibold tracking-tight text-ink-900 dark:text-white whitespace-nowrap">
          {metric}
        </span>
        <span className="font-mono text-[10px] text-ink-500 dark:text-ink-400 uppercase tracking-[0.1em] leading-tight">
          {metricLabel}
        </span>
      </div>
    </article>
  );
}
