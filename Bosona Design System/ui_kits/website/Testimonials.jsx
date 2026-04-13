function Testimonials() {
  const quotes = [
    {
      q: "Bosona shipped a streaming fraud-detection pipeline in nine weeks that our internal team had scoped at six months. The documentation alone was worth the engagement.",
      name: "Maya Chen",
      role: "VP Engineering, FinFlow",
    },
    {
      q: "Engineering-first is how they described themselves, and that's exactly what we got. No theatre, just a team that knew what they were building and why.",
      name: "David Ortiz",
      role: "CTO, HealthSync",
    },
    {
      q: "Our internal architecture review caught zero issues post-handover. That has never happened with an outside team before.",
      name: "Priya Kapoor",
      role: "Head of Platform, LogiChain",
    },
  ];

  const initials = (name) => name.split(" ").map((s) => s[0]).slice(0, 2).join("");

  return (
    <section style={{ padding: "96px 0", borderTop: "1px solid var(--border-hairline)" }}>
      <Container>
        {/* Consistent section header pattern (matches Capabilities / Process) */}
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 360px) minmax(0, 1fr)", gap: 64, marginBottom: 48 }}>
          <div>
            <Eyebrow>Testimonials</Eyebrow>
            <h2 style={{ marginTop: 12 }}>What clients say</h2>
          </div>
          <p style={{ fontSize: 17, color: "var(--fg-2)", lineHeight: 1.6, alignSelf: "end", maxWidth: 560 }}>
            Quotes from the engineering leaders we've worked with. We trade off marketing volume for technical credibility — these are the people who can vouch for that.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0,
          border: "1px solid var(--border-hairline)", borderRadius: "var(--r-md)", overflow: "hidden",
          alignItems: "stretch",
        }}>
          {quotes.map((t, i) => (
            <div key={i} style={{
              padding: "28px 28px 28px",
              borderRight: i < quotes.length - 1 ? "1px solid var(--border-hairline)" : "none",
              background: "var(--white)",
              display: "flex", flexDirection: "column",
            }}>
              {/* Big quote mark */}
              <div style={{
                fontFamily: "var(--font-sans)", fontSize: 56, lineHeight: .8,
                color: "var(--ink-200)", fontWeight: 700, marginBottom: 4,
              }}>&ldquo;</div>
              <p style={{ fontSize: 15, color: "var(--fg-1)", lineHeight: 1.55, marginBottom: 24, flex: 1, fontWeight: 400 }}>
                {t.q}
              </p>
              {/* Attribution with initials avatar */}
              <div style={{ borderTop: "1px solid var(--border-hairline)", paddingTop: 16, display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 36, height: 36, flexShrink: 0,
                  background: "var(--ink-900)", color: "var(--paper)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 500,
                  borderRadius: "var(--r-sm)", letterSpacing: ".02em",
                }}>{initials(t.name)}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--ink-900)", lineHeight: 1.2 }}>{t.name}</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--fg-3)", letterSpacing: ".06em", marginTop: 3 }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
window.Testimonials = Testimonials;
