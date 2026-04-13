interface ProcessStepProps {
  n: string;
  title: string;
  description: string;
  showArrow?: boolean;
}

export function ProcessStep({ n, title, description, showArrow }: ProcessStepProps) {
  return (
    <div className="border-t-2 border-ink-900 dark:border-ink-100 pt-[18px] pr-6 relative">
      {showArrow && (
        <span
          className="hidden lg:block absolute top-[-1px] right-2 w-2 h-2 border-t-2 border-r-2 border-ink-900 dark:border-ink-100 rotate-45 -translate-y-1/2"
          aria-hidden="true"
        />
      )}
      <p className="font-mono text-[11px] text-accent tracking-[0.12em] mb-2">
        {n}
      </p>
      <h3 className="text-xl font-semibold text-ink-900 dark:text-white tracking-tight mb-2.5">
        {title}
      </h3>
      <p className="text-[13px] text-ink-700 dark:text-ink-300 leading-relaxed max-w-[220px]">
        {description}
      </p>
    </div>
  );
}
