function Footer() {
  const groups = [
    { h: "Services", l: ["Software Engineering", "UI/UX & Design Systems", "AI & Data", "Platform & DevOps", "Quality Engineering"] },
    { h: "Company", l: ["About", "Work", "Process", "Contact"] },
    { h: "Contact", l: ["hello@bosona.co", "Tallinn, Estonia · Remote"] },
  ];
  return (
    <footer style={{ borderTop: "1px solid var(--border-hairline)", background: "var(--paper)", padding: "64px 0 40px" }}>
      <Container>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
          <div>
            <img src="../../assets/logo-wordmark.svg" style={{ height: 24, display: "block", marginBottom: 16 }} />
            <p style={{ fontSize: 13, color: "var(--fg-2)", lineHeight: 1.6, maxWidth: 320, margin: 0 }}>
              Systems-first engineering team. We design and build reliable software, AI systems, and infrastructure.
            </p>
          </div>
          {groups.map((g) => (
            <div key={g.h}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: ".12em", marginBottom: 14 }}>{g.h}</div>
              <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                {g.l.map((it) => (
                  <li key={it} style={{ fontSize: 13, color: "var(--fg-2)", padding: "5px 0" }}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid var(--border-hairline)", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--fg-3)", letterSpacing: ".06em" }}>
          <div>© 2026 Bosona · All rights reserved</div>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span><span className="status-dot"></span>all systems · operational</span>
            <span>v1.0.4 · a3f2c19</span>
            <span>last deploy · 14 May 2026</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
window.Footer = Footer;
