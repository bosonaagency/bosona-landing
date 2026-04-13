interface TagProps {
  children: string;
}

export function Tag({ children }: TagProps) {
  return (
    <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-ink-100 dark:bg-ink-700 text-ink-700 dark:text-ink-300 tracking-[0.04em]">
      {children}
    </span>
  );
}
