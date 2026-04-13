interface StatCardProps {
  value: string;
  label: string;
}

export function StatCard({ value, label }: StatCardProps) {
  return (
    <div>
      <div className="text-[44px] font-semibold tracking-tight text-ink-900 dark:text-white leading-none">
        {value}
      </div>
      <div className="font-mono text-[11px] text-ink-500 dark:text-ink-400 uppercase tracking-[0.12em] mt-1.5">
        {label}
      </div>
    </div>
  );
}
