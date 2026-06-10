function Capabilities() {
  const items = [
    {
      n: "01",
      title: "Software Engineering",
      d: "We build fast, scalable, and maintainable web and mobile applications from end to end. From architecture to deployment, we focus on performance, clean code, and long-term maintainability.",
      focus: ["Scalable system architecture", "APIs & integrations", "Web & mobile applications", "Performance optimization"],
    },
    {
      n: "02",
      title: "UI/UX & Product Design Systems",
      d: "We design structured, functional interfaces that translate directly into production-ready systems. Usability, consistency, and scalable design systems — not visual decoration.",
      focus: ["UX flows & product structure", "Design systems & UI consistency", "Wireframes & prototyping", "Developer-ready interfaces"],
    },
    {
      n: "03",
      title: "AI & Data Systems",
      d: "We build AI-powered applications and data platforms that turn information into actionable intelligence. LLM systems, machine learning, and modern data pipelines.",
      focus: ["LLM applications", "Machine learning systems", "Data pipelines", "AI integrations"],
    },
    {
      n: "04",
      title: "Platform & DevOps Engineering",
      d: "We design cloud-native infrastructure that is reliable, scalable, and production-ready.",
      focus: ["Cloud infrastructure (AWS/Azure)", "CI/CD automation", "System scalability", "Monitoring & reliability"],
    },
    {
      n: "05",
      title: "Quality Engineering",
      d: "We ensure product reliability through structured testing and automation systems.",
      focus: ["Test automation", "Performance testing", "CI-integrated QA", "Release validation"],
    },
    {
      n: "06",
      title: "Product & Delivery",
      d: "We help teams turn ideas into structured, shippable products.",
      focus: ["Product discovery", "Roadmaps", "Delivery coordination", "Technical strategy"],
    },
  ];

  return (
    <section style={{ padding: "96px 0" }} id="services">
      <Container>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 360px) minmax(0, 1fr)", gap: 64, marginBottom: 48 }}>
          <div>
            <Eyebrow>Engineering Capabilities</Eyebrow>
            <h2 style={{ marginTop: 12 }}>What we build</h2>
          </div>
          <p style={{ fontSize: 17, color: "var(--fg-2)", lineHeight: 1.6, alignSelf: "end", maxWidth: 560 }}>
            Seven disciplines, one team. We own the full path from architecture to production — so the system you ship is the system we designed.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0,
          border: "1px solid var(--border-hairline)", borderRadius: "var(--r-md)", overflow: "hidden",
          display: "grid", gridTemplateColumns: "1fr 1fr",
          alignItems: "stretch",
        }}>
          {items.map((it, idx) => (
            <CapabilityCard key={it.n} {...it} idx={idx} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function CapabilityCard({ n, title, d, focus, idx }) {
  const [hover, setHover] = React.useState(false);
  const isRight = idx % 2 === 1;
  const isLastRow = idx >= 4;
  return (
    <div
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        padding: "32px 32px 36px",
        borderRight: isRight ? "none" : "1px solid var(--border-hairline)",
        borderBottom: isLastRow ? "none" : "1px solid var(--border-hairline)",
        background: hover ? "var(--ink-050)" : "var(--white)",
        transition: "background var(--dur-micro) var(--ease-out)",
      }}
    >
      <div style={{
        fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--accent)",
        letterSpacing: ".12em", marginBottom: 16,
      }}>{n} · Capability</div>
      <h3 style={{ fontSize: 22, fontWeight: 600, marginBottom: 12, letterSpacing: "-0.01em" }}>{title}</h3>
      <p style={{ fontSize: 14, color: "var(--fg-2)", lineHeight: 1.6, marginBottom: 20, maxWidth: 440 }}>{d}</p>
      <div style={{ borderTop: "1px solid var(--border-hairline)", paddingTop: 14 }}>
        <div style={{
          fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--fg-3)",
          letterSpacing: ".12em", textTransform: "uppercase", marginBottom: 10,
        }}>Focus areas</div>
        <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
          {focus.map((f) => (
            <li key={f} style={{
              fontSize: 13, color: "var(--fg-2)", padding: "6px 0",
              display: "flex", alignItems: "center", gap: 10,
            }}>
              <span style={{ width: 4, height: 4, background: "var(--ink-400)", borderRadius: 2, flexShrink: 0 }} />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

window.Capabilities = Capabilities;
