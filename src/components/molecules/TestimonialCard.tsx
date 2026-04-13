import { Avatar } from "@/components/atoms/Avatar";

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  className?: string;
}

export function TestimonialCard({ quote, name, role, className = "" }: TestimonialCardProps) {
  return (
    <blockquote className={`p-7 bg-white dark:bg-ink-800 flex flex-col ${className}`}>
      <div className="flex-1">
        <span className="text-[56px] leading-[0.8] text-ink-200 dark:text-ink-600 font-bold select-none block" aria-hidden="true">
          &ldquo;
        </span>
        <p className="text-[15px] text-ink-900 dark:text-ink-100 leading-relaxed mt-3">
          {quote}
        </p>
      </div>
      <footer className="border-t border-ink-100 dark:border-ink-700 pt-5 mt-8 flex items-center gap-3">
        <Avatar name={name} />
        <div className="min-w-0">
          <div className="text-sm font-semibold text-ink-900 dark:text-white leading-tight truncate">
            {name}
          </div>
          <div className="font-mono text-[11px] text-ink-500 dark:text-ink-400 tracking-[0.06em] mt-0.5 truncate">
            {role}
          </div>
        </div>
      </footer>
    </blockquote>
  );
}
