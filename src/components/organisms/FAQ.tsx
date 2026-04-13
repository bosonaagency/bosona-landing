import { FAQ_ITEMS } from "@/lib/constants";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { FAQItem } from "@/components/molecules/FAQItem";

export function FAQ() {
  return (
    <section className="py-section-y border-t border-ink-100 dark:border-ink-700" id="faq" aria-label="Frequently Asked Questions">
      <div className="container-page">
        <div className="grid lg:grid-cols-[360px_1fr] gap-16">
          <div>
            <p className="font-mono text-xs font-medium text-ink-500 dark:text-ink-400 uppercase tracking-[0.12em] mb-3">
              FAQ
            </p>
            <h2 className="text-[32px] leading-snug font-semibold tracking-tight text-ink-900 dark:text-white">
              Common questions
            </h2>
          </div>
          <div className="divide-y divide-ink-100 dark:divide-ink-700 border-t border-b border-ink-100 dark:border-ink-700">
            {FAQ_ITEMS.map((item) => (
              <FAQItem key={item.q} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
