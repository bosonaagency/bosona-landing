import { type ReactNode } from "react";
import { SectionLabel } from "@/components/atoms/SectionLabel";
import { SectionTitle } from "@/components/atoms/SectionTitle";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: ReactNode;
}

export function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <div className="grid lg:grid-cols-[360px_1fr] gap-16 mb-12">
      <div>
        <SectionLabel>{label}</SectionLabel>
        <SectionTitle>{title}</SectionTitle>
      </div>
      {description && (
        <p className="text-[17px] text-ink-700 dark:text-ink-300 leading-relaxed self-end max-w-[560px]">
          {description}
        </p>
      )}
    </div>
  );
}
