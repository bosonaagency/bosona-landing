import { Button } from "@/components/atoms/Button";

export function FinalCTA() {
  return (
    <section className="py-32 border-t border-ink-100 dark:border-ink-700 text-center" id="contact" aria-label="Contact">
      <div className="container-page">
        <p className="font-mono text-xs font-medium text-ink-500 dark:text-ink-400 uppercase tracking-[0.12em] mb-5">
          Contact
        </p>
        <h2 className="text-display-2 font-semibold text-ink-900 dark:text-white mb-6 max-w-[820px] mx-auto">
          Let&apos;s build something scalable together.
        </h2>
        <p className="text-[17px] text-ink-700 dark:text-ink-300 max-w-[560px] mx-auto mb-10">
          Tell us what you are building. We will reply within one business day with a call or a considered next step.
        </p>
        <div className="inline-flex gap-3 flex-wrap justify-center">
          <Button href="mailto:hi@bosona.agency" variant="primary" arrow>
            Contact Us
          </Button>
          <Button href="mailto:hi@bosona.agency" variant="ghost">
            hi@bosona.agency
          </Button>
        </div>
      </div>
    </section>
  );
}
