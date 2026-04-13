import { TESTIMONIALS } from "@/lib/constants";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { TestimonialCard } from "@/components/molecules/TestimonialCard";

export function Testimonials() {
  return (
    <section className="py-section-y border-t border-ink-100 dark:border-ink-700" aria-label="Testimonials">
      <div className="container-page">
        <SectionHeader
          label="Testimonials"
          title="What clients say"
          description="Quotes from the engineering leaders we have worked with."
        />

        <div className="border border-ink-100 dark:border-ink-700 rounded-md overflow-hidden flex flex-col md:flex-row">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard
              key={t.name}
              quote={t.quote}
              name={t.name}
              role={t.role}
              className={`flex-1 ${
                i < TESTIMONIALS.length - 1 ? "md:border-r border-ink-100 dark:border-ink-700" : ""
              } ${i > 0 ? "border-t md:border-t-0 border-ink-100 dark:border-ink-700" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
