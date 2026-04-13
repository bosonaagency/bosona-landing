import { CAPABILITIES } from "@/lib/constants";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { CapabilityCard } from "@/components/molecules/CapabilityCard";

export function Capabilities() {
  return (
    <section className="py-section-y" id="services" aria-label="Engineering Capabilities">
      <div className="container-page">
        <SectionHeader
          label="Engineering Capabilities"
          title="What we build"
          description="Seven disciplines, one team. We own the full path from architecture to production — so the system you ship is the system we designed."
        />

        <div className="grid md:grid-cols-2 border border-ink-100 dark:border-ink-700 rounded-md overflow-hidden">
          {CAPABILITIES.map((cap, idx) => {
            const isLeft = idx % 2 === 0;
            const isLastRow = idx >= CAPABILITIES.length - 2;
            return (
              <div
                key={cap.n}
                className={[
                  "flex",
                  isLeft && "md:border-r border-ink-100 dark:border-ink-700",
                  !isLastRow && "border-b border-ink-100 dark:border-ink-700",
                  idx === CAPABILITIES.length - 2 && "border-b md:border-b-0",
                ].filter(Boolean).join(" ")}
              >
                <CapabilityCard
                  n={cap.n}
                  title={cap.title}
                  description={cap.description}
                  focus={cap.focus}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
