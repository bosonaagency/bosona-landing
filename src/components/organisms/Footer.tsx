import { Logo } from "@/components/atoms/Logo";
import { StatusDot } from "@/components/atoms/StatusDot";

export function Footer() {
  const groups = [
    { heading: "Services", items: ["Software Engineering", "UI/UX & Design Systems", "AI & Data", "Platform & DevOps", "Quality Engineering"] },
    { heading: "Company", items: ["About", "Work", "Process", "Contact"] },
    { heading: "Contact", items: ["hi@bosona.agency", "Tallinn, Estonia · Remote"] },
  ];

  return (
    <footer className="border-t border-ink-100 dark:border-ink-700 bg-paper dark:bg-ink-900 pt-16 pb-10" role="contentinfo">
      <div className="container-page">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-12">
          <div>
            <div className="mb-4">
              <Logo size="sm" />
            </div>
            <p className="text-[13px] text-ink-700 dark:text-ink-300 leading-relaxed max-w-[320px]">
              Systems-first engineering team. We design and build reliable software, AI systems, and infrastructure.
            </p>
          </div>

          {groups.map((g) => (
            <div key={g.heading}>
              <h3 className="font-mono text-[11px] text-ink-500 dark:text-ink-400 uppercase tracking-[0.12em] mb-3.5">
                {g.heading}
              </h3>
              <ul className="space-y-2.5">
                {g.items.map((item) => (
                  <li key={item} className="text-[13px] text-ink-700 dark:text-ink-300">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-ink-100 dark:border-ink-700 pt-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 font-mono text-[11px] text-ink-500 dark:text-ink-400 tracking-[0.06em]">
          <span>&copy; 2026 Bosona &middot; All rights reserved</span>
          <div className="flex items-center gap-4 flex-wrap">
            <span>
              <StatusDot />
              all systems &middot; operational
            </span>
            <span>v1.0.4 &middot; a3f2c19</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
