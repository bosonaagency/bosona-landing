import { PROCESS_STEPS } from "@/lib/constants";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { ProcessStep } from "@/components/molecules/ProcessStep";

export function Process() {
  return (
    <section className="py-section-y border-t border-ink-100 dark:border-ink-700" id="process" aria-label="Our Process">
      <div className="container-page">
        <SectionHeader
          label="Process"
          title="How we engage"
          description="Four phases. No surprises. Every engagement follows the same structure — the specifics change, the rigor does not."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0">
          {PROCESS_STEPS.map((step, i) => (
            <ProcessStep
              key={step.n}
              n={step.n}
              title={step.title}
              description={step.description}
              showArrow={i < PROCESS_STEPS.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
