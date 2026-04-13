import { type ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  arrow?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white hover:bg-accent-ink",
  secondary:
    "border border-ink-300 dark:border-ink-600 text-ink-900 dark:text-ink-100 hover:bg-ink-050 dark:hover:bg-ink-800",
  ghost:
    "text-ink-700 dark:text-ink-300 hover:bg-ink-050 dark:hover:bg-ink-800",
};

export function Button({ children, href, variant = "primary", className = "", arrow }: ButtonProps) {
  const base = `group inline-flex items-center gap-2 px-5 py-3.5 text-[15px] font-medium rounded-md transition-colors duration-[120ms] ${variants[variant]} ${className}`;

  return (
    <a href={href} className={base}>
      {children}
      {arrow && (
        <svg
          className="w-4 h-4 transition-transform duration-[120ms] group-hover:translate-x-[3px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      )}
    </a>
  );
}
