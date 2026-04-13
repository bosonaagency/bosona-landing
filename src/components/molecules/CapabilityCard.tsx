interface CapabilityCardProps {
  n: string;
  title: string;
  description: string;
  focus: readonly string[];
}

export function CapabilityCard({ n, title, description, focus }: CapabilityCardProps) {
  return (
    <div className="w-full p-8 bg-white dark:bg-ink-800 hover:bg-ink-050 dark:hover:bg-ink-900 transition-colors duration-[120ms]">
      <p className="font-mono text-[11px] text-accent tracking-[0.12em] mb-4">
        {n} &middot; Capability
      </p>
      <h3 className="text-[22px] font-semibold tracking-tight text-ink-900 dark:text-white mb-3">
        {title}
      </h3>
      <p className="text-sm text-ink-700 dark:text-ink-300 leading-relaxed mb-5 max-w-[440px]">
        {description}
      </p>
      <div className="border-t border-ink-100 dark:border-ink-700 pt-3.5">
        <p className="font-mono text-[10px] text-ink-500 dark:text-ink-400 uppercase tracking-[0.12em] mb-2.5">
          Focus areas
        </p>
        <ul className="space-y-1.5">
          {focus.map((f) => (
            <li key={f} className="flex items-center gap-2.5 text-[13px] text-ink-700 dark:text-ink-300">
              <span className="w-1 h-1 rounded-full bg-ink-400 flex-shrink-0" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
