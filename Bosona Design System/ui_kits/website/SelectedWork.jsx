function SelectedWork() {
  const cases = [
    {
      name: "FinFlow AI",
      d: "Real-time fraud detection pipeline replacing a batch review system.",
      tags: ["Python", "Kafka", "ML", "AWS"],
      metric: "−98%",
      metricLabel: "mean time to detection",
    },
    {
      name: "HealthSync",
      d: "HIPAA-compliant patient data platform unifying 14 legacy record systems.",
      tags: ["TypeScript", "Postgres", "Azure", "FHIR"],
      metric: "3.2×",
      metricLabel: "clinician throughput",
    },
    {
      name: "LogiChain",
      d: "Event-driven logistics tracking with sub-second shipment visibility.",
      tags: ["Go", "Kafka", "Kubernetes"],
      metric: "−57%",
      metricLabel: "p95 latency",
    },
    {
      name: "TalentBridge",
      d: "LLM-assisted candidate matching integrated into an existing ATS.",
      tags: ["Next.js", "OpenAI", "Pinecone"],
      metric: "+44%",
      metricLabel: "recruiter qualified rate",
    },
  ];
  return (
    <section style={{ padding: "96px 0", borderTop: "1px solid var(--border-hairline)" }} id="work">
      <Container>
        <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", marginBottom: 40 }}>
          <div>
            <Eyebrow>Selected Work</Eyebrow>
            <h2 style={{ marginTop: 12 }}>Recent engagements</h2>
          </div>
          <a href="#" style={{ fontSize: 14, color: "var(--ink-900)", display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" }}>
            All case studies <Icon name="arrow-right" size={14} />
          </a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0,
          border: "1px solid var(--border-hairline)", borderRadius: "var(--r-md)", overflow: "hidden" }}>
          {cases.map((c, i) => <CaseCard key={c.name} c={c} idx={i} total={cases.length} />)}
        </div>
      </Container>
    </section>
  );
}

function CaseCard({ c, idx, total }) {
  const [hover, setHover] = React.useState(false);
  const isRight = idx % 2 === 1;
  const isLastRow = idx >= total - 2;
  return (
    <div
      className="lift-host"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        padding: 0,
        borderRight: isRight ? "none" : "1px solid var(--border-hairline)",
        borderBottom: isLastRow ? "none" : "1px solid var(--border-hairline)",
        background: hover ? "var(--ink-050)" : "var(--white)",
        transition: "background var(--dur-micro) var(--ease-out)",
        cursor: "pointer", display: "flex", flexDirection: "column",
      }}
    >
      {/* Visual slab — engineering blueprint feel, no stock imagery */}
      <div style={{ height: 160, background: "var(--paper)", borderBottom: "1px solid var(--border-hairline)", position: "relative", overflow: "hidden" }}>
        <BlueprintVisual idx={idx} />
      </div>
      <div style={{ padding: "24px 28px 28px", display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 8 }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--accent)", letterSpacing: ".12em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
            Case {String(idx + 1).padStart(2, "0")}
          </div>
          <Icon name="arrow-up-right" size={16} className="lift-target" style={{ color: hover ? "var(--ink-900)" : "var(--ink-400)" }} />
        </div>
        <h3 style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.01em", marginBottom: 10 }}>{c.name}</h3>
        <p style={{ fontSize: 14, color: "var(--fg-2)", lineHeight: 1.55, marginBottom: 16 }}>{c.d}</p>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
          {c.tags.map((t) => <Tag key={t}>{t}</Tag>)}
        </div>
        <div style={{ marginTop: "auto", borderTop: "1px solid var(--border-hairline)", paddingTop: 14, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.02em", color: "var(--ink-900)", whiteSpace: "nowrap" }}>{c.metric}</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: ".1em", lineHeight: 1.3 }}>{c.metricLabel}</div>
        </div>
      </div>
    </div>
  );
}

function BlueprintVisual({ idx }) {
  // Four different minimal technical visuals for each case
  const stroke = "var(--ink-300)";
  const accent = "var(--ink-700)";
  const common = { position: "absolute", inset: 0, width: "100%", height: "100%" };
  if (idx === 0) {
    // Pipeline / streaming
    return (
      <svg viewBox="0 0 400 160" style={common} fill="none" stroke={stroke} strokeWidth="1">
        <line x1="0" y1="80" x2="400" y2="80" />
        <line x1="0" y1="40" x2="400" y2="40" strokeDasharray="3 4" />
        <line x1="0" y1="120" x2="400" y2="120" strokeDasharray="3 4" />
        {[60, 140, 220, 300].map((x, i) => (
          <g key={i}>
            <rect x={x} y={60} width={40} height={40} stroke={accent} />
            <line x1={x + 40} y1={80} x2={x + 80} y2={80} stroke={accent} />
          </g>
        ))}
        <circle cx="30" cy="80" r="4" fill={accent} stroke="none" />
        <circle cx="380" cy="80" r="4" fill={accent} stroke="none" />
      </svg>
    );
  }
  if (idx === 1) {
    // Data nodes / graph
    return (
      <svg viewBox="0 0 400 160" style={common} fill="none" stroke={stroke} strokeWidth="1">
        <circle cx="200" cy="80" r="22" stroke={accent} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          const x = 200 + Math.cos(a) * 80, y = 80 + Math.sin(a) * 50;
          return <g key={i}>
            <line x1="200" y1="80" x2={x} y2={y} />
            <circle cx={x} cy={y} r="10" fill="var(--paper)" stroke={accent} />
          </g>;
        })}
      </svg>
    );
  }
  if (idx === 2) {
    // Latency chart
    return (
      <svg viewBox="0 0 400 160" style={common} fill="none" stroke={stroke} strokeWidth="1">
        {[40, 80, 120].map((y) => <line key={y} x1="0" y1={y} x2="400" y2={y} strokeDasharray="3 4" />)}
        <polyline points="0,60 40,65 80,72 120,110 160,70 200,50 240,45 280,42 320,40 360,38 400,36" stroke={accent} strokeWidth="1.5" />
        <polyline points="0,80 40,78 80,76 120,130 160,78 200,72 240,70 280,68 320,66 360,64 400,62" strokeDasharray="2 3" />
      </svg>
    );
  }
  // idx 3 — matching / ranking
  return (
    <svg viewBox="0 0 400 160" style={common} fill="none" stroke={stroke} strokeWidth="1">
      {[0, 1, 2, 3, 4].map((i) => {
        const y = 30 + i * 22;
        return <g key={i}>
          <rect x="40" y={y} width="120" height="14" />
          <rect x="240" y={y} width="120" height="14" />
          <line x1="160" y1={y + 7} x2="240" y2={y + 7 + (i % 3 - 1) * 6} stroke={i === 1 ? accent : stroke} strokeWidth={i === 1 ? 1.5 : 1} />
        </g>;
      })}
    </svg>
  );
}

window.SelectedWork = SelectedWork;
