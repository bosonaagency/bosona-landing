function About() {
  return (
    <section style={{ padding: "96px 0", borderTop: "1px solid var(--border-hairline)" }} id="about">
      <Container>
        {/* Top row: label + headline left, lead copy right */}
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 360px) minmax(0, 1fr)", gap: 64, marginBottom: 56 }}>
          <div>
            <Eyebrow>About</Eyebrow>
            <h2 style={{ marginTop: 12 }}>More than just development</h2>
          </div>
          <div style={{ maxWidth: 600, alignSelf: "end" }}>
            <p style={{ fontSize: 19, lineHeight: 1.55, color: "var(--fg-1)", marginBottom: 20, fontWeight: 400 }}>
              Bosona is built around strong engineering execution and systems thinking.
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--fg-2)", marginBottom: 0 }}>
              We design software with scalability, reliability, and maintainability at its core — from architecture to deployment. We focus on building systems that perform under real-world scale and evolve over time.
            </p>
          </div>
        </div>

        {/* Photo + stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 320px", gap: 32, alignItems: "stretch" }}>
          {/* Team photo placeholder */}
          <div style={{
            background: "var(--ink-100)",
            borderRadius: "var(--r-md)",
            border: "1px solid var(--border-hairline)",
            minHeight: 320,
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            gap: 10,
          }}>
            {/* Camera icon placeholder */}
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--ink-400)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
              <circle cx="12" cy="13" r="3"/>
            </svg>
            <div style={{
              fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-400)",
              textTransform: "uppercase", letterSpacing: ".12em", textAlign: "center", lineHeight: 1.6,
            }}>
              Team photo pending<br/>
              <span style={{ opacity: .7 }}>Real · desaturated · no stock</span>
            </div>
          </div>

          {/* Stats column */}
          <div style={{
            display: "flex", flexDirection: "column", justifyContent: "space-between",
            padding: "32px 28px",
            background: "var(--white)",
            border: "1px solid var(--border-hairline)",
            borderRadius: "var(--r-md)",
          }}>
            {[
              { k: "40+", l: "Systems shipped" },
              { k: "7", l: "Disciplines" },
              { k: "100%", l: "Senior engineers" },
            ].map((s, i, arr) => (
              <div key={s.l} style={{
                paddingBottom: i < arr.length - 1 ? 24 : 0,
                borderBottom: i < arr.length - 1 ? "1px solid var(--border-hairline)" : "none",
                marginBottom: i < arr.length - 1 ? 24 : 0,
              }}>
                <div style={{ fontSize: 44, fontWeight: 600, letterSpacing: "-0.03em", color: "var(--ink-900)", lineHeight: 1 }}>{s.k}</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: ".12em", marginTop: 6 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
window.About = About;
