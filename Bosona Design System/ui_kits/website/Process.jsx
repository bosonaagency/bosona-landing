function Process() {
  const steps = [
    { n: "01", t: "Discovery", d: "Goals, constraints, risks. We understand the system you have and the system you need before writing code." },
    { n: "02", t: "Architecture", d: "System design, stack choices, scope. Decisions documented, trade-offs explicit." },
    { n: "03", t: "Development", d: "Short, reviewable cycles. Code quality is non-negotiable; performance and reliability are measured." },
    { n: "04", t: "Delivery", d: "Handover, observability, runbooks. The system is yours to operate from day one." },
  ];
  return (
    <section style={{ padding: "96px 0", borderTop: "1px solid var(--border-hairline)" }} id="process">
      <Container>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 360px) minmax(0, 1fr)", gap: 64, marginBottom: 56 }}>
          <div>
            <Eyebrow>Process</Eyebrow>
            <h2 style={{ marginTop: 12 }}>How we engage</h2>
          </div>
          <p style={{ fontSize: 17, color: "var(--fg-2)", lineHeight: 1.6, alignSelf: "end", maxWidth: 560 }}>
            Four phases. No surprises. Every engagement follows the same structure — the specifics change, the rigor doesn't.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0 }}>
          {steps.map((s, i) => (
            <div key={s.n} style={{
              paddingRight: 24,
              borderTop: "2px solid var(--ink-900)",
              paddingTop: 18,
              position: "relative",
            }}>
              {i < steps.length - 1 && (
                <span style={{
                  position: "absolute", top: -2, right: 8,
                  width: 8, height: 8,
                  borderTop: "2px solid var(--ink-900)",
                  borderRight: "2px solid var(--ink-900)",
                  transform: "translateY(-50%) rotate(45deg)",
                }} />
              )}
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--accent)", letterSpacing: ".12em", marginBottom: 8 }}>{s.n}</div>
              <div style={{ fontSize: 20, fontWeight: 600, color: "var(--ink-900)", marginBottom: 10, letterSpacing: "-0.01em" }}>{s.t}</div>
              <div style={{ fontSize: 13, color: "var(--fg-2)", lineHeight: 1.55, maxWidth: 220 }}>{s.d}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
window.Process = Process;
