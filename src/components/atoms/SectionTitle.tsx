import { type ReactNode } from "react";

interface SectionTitleProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
}

export function SectionTitle({ children, as: Tag = "h2" }: SectionTitleProps) {
  return (
    <Tag className="text-[32px] leading-snug font-semibold tracking-tight text-ink-900 dark:text-white">
      {children}
    </Tag>
  );
}
