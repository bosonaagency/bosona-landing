function TrustStrip() {
  // Single mono line — concrete tagline, not a "word list"
  // Real client logos go here once available.
  return (
    <div style={{
      borderTop: "1px solid var(--border-hairline)",
      borderBottom: "1px solid var(--border-hairline)",
      padding: "18px 0",
      background: "var(--paper)",
    }}>
      <Container>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          gap: 24, flexWrap: "wrap",
        }}>
          <div style={{
            fontFamily: "var(--font-mono)", fontSize: 12,
            color: "var(--fg-2)", letterSpacing: ".06em",
          }}>
            <span style={{ color: "var(--accent)", marginRight: 10 }}>→</span>
            One team, full stack <span style={{ color: "var(--fg-3)" }}>·</span>{" "}
            <span style={{ color: "var(--fg-3)" }}>backend</span> <span style={{ color: "var(--ink-200)" }}>·</span>{" "}
            <span style={{ color: "var(--fg-3)" }}>ui/ux</span> <span style={{ color: "var(--ink-200)" }}>·</span>{" "}
            <span style={{ color: "var(--fg-3)" }}>ai</span> <span style={{ color: "var(--ink-200)" }}>·</span>{" "}
            <span style={{ color: "var(--fg-3)" }}>data</span> <span style={{ color: "var(--ink-200)" }}>·</span>{" "}
            <span style={{ color: "var(--fg-3)" }}>cloud</span> <span style={{ color: "var(--ink-200)" }}>·</span>{" "}
            <span style={{ color: "var(--fg-3)" }}>devops</span> <span style={{ color: "var(--ink-200)" }}>·</span>{" "}
            <span style={{ color: "var(--fg-3)" }}>qa</span>
          </div>
          <div style={{
            fontFamily: "var(--font-mono)", fontSize: 11,
            color: "var(--fg-3)", letterSpacing: ".12em", textTransform: "uppercase",
          }}>
            Client logos · pending
          </div>
        </div>
      </Container>
    </div>
  );
}
window.TrustStrip = TrustStrip;
