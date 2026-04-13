interface LogoProps {
  size?: "sm" | "md";
  showText?: boolean;
}

export function Logo({ size = "md", showText = true }: LogoProps) {
  const dim = size === "sm" ? "w-5 h-5" : "w-6 h-6";

  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 32 32" className={`${dim} text-ink-900 dark:text-ink-100`} fill="currentColor" aria-hidden="true">
        <rect x="6" y="6" width="3" height="20" />
        <rect x="9" y="6" width="11" height="3" />
        <rect x="9" y="14.5" width="11" height="3" />
        <rect x="9" y="23" width="11" height="3" />
        <rect x="20" y="9" width="3" height="5.5" />
        <rect x="20" y="17.5" width="3" height="5.5" />
      </svg>
      {showText && (
        <span className={`font-semibold tracking-tight text-ink-900 dark:text-ink-100 ${size === "sm" ? "text-sm" : "text-[15px]"}`}>
          Bosona
        </span>
      )}
    </span>
  );
}
