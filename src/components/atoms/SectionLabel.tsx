interface SectionLabelProps {
  children: string;
}

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p className="font-mono text-xs font-medium text-ink-500 dark:text-ink-400 uppercase tracking-[0.12em] mb-3">
      {children}
    </p>
  );
}
