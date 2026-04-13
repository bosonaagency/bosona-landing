export function TrustStrip() {
  return (
    <div className="border-y border-ink-100 dark:border-ink-700 py-[18px] bg-paper dark:bg-ink-900">
      <div className="container-page">
        <div className="flex items-center justify-between gap-6 flex-wrap">
          <p className="font-mono text-xs text-ink-700 dark:text-ink-300 tracking-[0.06em]">
            <span className="text-accent mr-2.5" aria-hidden="true">&rarr;</span>
            One team, full stack{" "}
            <span className="text-ink-500 dark:text-ink-400">&middot;</span>{" "}
            {["backend", "ui/ux", "ai", "data", "cloud", "devops", "qa"].map((item, i, arr) => (
              <span key={item}>
                <span className="text-ink-500 dark:text-ink-400">{item}</span>
                {i < arr.length - 1 && (
                  <span className="text-ink-200 dark:text-ink-600"> &middot; </span>
                )}
              </span>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}
