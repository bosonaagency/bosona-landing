"use client";

import { useState } from "react";

interface FAQItemProps {
  question: string;
  answer: string;
}

export function FAQItem({ question, answer }: FAQItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group"
        aria-expanded={open}
      >
        <span className="text-[15px] font-medium text-ink-900 dark:text-white pr-4 group-hover:text-accent transition-colors duration-[120ms]">
          {question}
        </span>
        <svg
          className={`w-4 h-4 text-ink-400 flex-shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${open ? "max-h-96 pb-5" : "max-h-0"}`}
        role="region"
      >
        <p className="text-sm text-ink-700 dark:text-ink-300 leading-relaxed max-w-[640px]">
          {answer}
        </p>
      </div>
    </div>
  );
}
