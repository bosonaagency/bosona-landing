function Hero() {
  const section = { padding: "80px 0 96px 0" };
  const grid = {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 340px",
    gap: 64, alignItems: "start",
  };
  // Tasteful, plausible engineering metadata
  const ticketRows = [
    { k: "host",   v: "bosona.engineering" },
    { k: "status", v: <><span className="status-dot"></span>accepting · 2 slots Q3</>, vColor: "var(--ink-900)" },
    { k: "focus",  v: "systems · ai · platform" },
    { k: "stack",  v: "ts · py · go · rust" },
    { k: "since",  v: "2025 · tallinn · estonia" },
    { k: "build",  v: "v1.0.4 · a3f2c19", mono: true },
  ];
  return (
    <section style={section} id="top">
      <Container>
        <div style={grid}>
          <div>
            <Eyebrow style={{ marginBottom: 24 }}>Systems-First Engineering Team</Eyebrow>
            <h1 style={{
              fontSize: 76, lineHeight: 1.02, letterSpacing: "-0.03em",
              fontWeight: 600, color: "var(--ink-900)", margin: "0 0 24px",
              maxWidth: 840,
            }}>
              Building Scalable Software Systems
            </h1>
            <p style={{ fontSize: 20, lineHeight: 1.55, color: "var(--fg-2)", maxWidth: 620, marginBottom: 40 }}>
              We design and build reliable software, AI systems, and infrastructure for teams that value engineering excellence.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <Button variant="accent" size="lg" className="nudge-host">
                Work With Us
                <span className="nudge-target" style={{ display: "inline-flex" }}>
                  <Icon name="arrow-right" size={16} />
                </span>
              </Button>
              <Button variant="secondary" size="lg">View Projects</Button>
            </div>
          </div>

          {/* Meta ticket — committed engineering-doc artifact */}
          <div style={{
            border: "1px solid var(--border-hairline)",
            borderRadius: "var(--r-md)",
            background: "var(--white)",
            fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--fg-1)",
            lineHeight: 1.7, marginTop: 12, overflow: "hidden",
          }}>
            {/* Card header — looks like a file tab */}
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "10px 14px",
              borderBottom: "1px solid var(--border-hairline)",
              background: "var(--paper)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: ".12em", fontSize: 10 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: "var(--ink-900)", display: "inline-block" }} />
                bosona.meta
              </div>
              <div style={{ display: "flex", gap: 4 }}>
                <span style={{ width: 6, height: 6, borderRadius: 99, background: "var(--ink-200)" }} />
                <span style={{ width: 6, height: 6, borderRadius: 99, background: "var(--ink-200)" }} />
                <span style={{ width: 6, height: 6, borderRadius: 99, background: "var(--ink-200)" }} />
              </div>
            </div>
            {/* Rows */}
            <div style={{ padding: "12px 14px" }}>
              {ticketRows.map((r) => (
                <div key={r.k} style={{ display: "grid", gridTemplateColumns: "56px 1fr", gap: 0, padding: "3px 0" }}>
                  <span style={{ color: "var(--fg-3)" }}>{r.k}</span>
                  <span style={{ color: r.vColor || "var(--fg-1)" }}>{r.v}</span>
                </div>
              ))}
            </div>
            {/* Footer line — looks like a status bar */}
            <div style={{
              borderTop: "1px solid var(--border-hairline)",
              padding: "8px 14px",
              fontSize: 10,
              color: "var(--fg-3)",
              letterSpacing: ".08em",
              display: "flex", justifyContent: "space-between",
              background: "var(--paper)",
            }}>
              <span>READ · main</span>
              <span>last deploy · 14 May 2026</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
window.Hero = Hero;
