interface AvatarProps {
  name: string;
}

export function Avatar({ name }: AvatarProps) {
  const initials = name
    .split(" ")
    .map((s) => s[0])
    .join("");

  return (
    <div className="w-9 h-9 flex-shrink-0 bg-ink-900 dark:bg-ink-100 text-paper dark:text-ink-900 flex items-center justify-center font-mono text-xs font-medium rounded-sm tracking-[0.02em]">
      {initials}
    </div>
  );
}
