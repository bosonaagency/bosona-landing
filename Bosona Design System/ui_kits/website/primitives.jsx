// Bosona UI Kit — shared primitives
// Works with React 18 + Babel standalone. Exports to window.

const { useState, useEffect, useRef } = React;

function Icon({ name, size = 20, stroke = 1.5, className = "", style = {} }) {
  // Minimal inline Lucide-style icons, stroke currentColor
  const common = {
    width: size, height: size, viewBox: "0 0 24 24",
    fill: "none", stroke: "currentColor",
    strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round",
    className, style
  };
  const paths = {
    "arrow-right": <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
    "arrow-up-right": <><path d="M7 17 17 7"/><path d="M7 7h10v10"/></>,
    "check": <path d="M20 6 9 17l-5-5"/>,
    "chevron-right": <path d="m9 18 6-6-6-6"/>,
    "code": <><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></>,
    "layers": <><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/></>,
    "cpu": <><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M9 2v2M15 20v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2"/></>,
    "cloud": <path d="M17.5 18A5.5 5.5 0 0 0 18 7.02A7 7 0 0 0 4 8a5 5 0 0 0 1 9.9Z"/>,
    "shield-check": <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
    "git-branch": <><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></>,
    "sparkles": <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/></>,
    "menu": <><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></>,
    "x": <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
  };
  return <svg {...common}>{paths[name] || null}</svg>;
}

function Button({ variant = "primary", size = "md", children, onClick, style = {}, href, className = "" }) {
  const base = {
    fontFamily: "var(--font-sans)", fontWeight: 500,
    borderRadius: "var(--r-md)", border: "1px solid transparent",
    cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8,
    transition: "all var(--dur-micro) var(--ease-out)", lineHeight: 1,
    textDecoration: "none", whiteSpace: "nowrap",
  };
  const sizes = {
    sm: { fontSize: 13, padding: "8px 12px" },
    md: { fontSize: 14, padding: "12px 18px" },
    lg: { fontSize: 15, padding: "14px 22px" },
  };
  const variants = {
    primary: { background: "var(--ink-900)", color: "var(--paper)" },
    secondary: { background: "transparent", color: "var(--ink-900)", borderColor: "var(--ink-300)" },
    ghost: { background: "transparent", color: "var(--ink-700)" },
    accent: { background: "var(--accent)", color: "#fff" },
  };
  const [hover, setHover] = useState(false);
  const hoverStyles = {
    primary: { background: "var(--ink-800)" },
    secondary: { background: "var(--ink-050)", borderColor: "var(--ink-400)" },
    ghost: { color: "var(--ink-900)", background: "var(--ink-050)" },
    accent: { background: "var(--accent-ink)" },
  };
  const Comp = href ? "a" : "button";
  return (
    <Comp href={href} onClick={onClick} className={className}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ ...base, ...sizes[size], ...variants[variant], ...(hover ? hoverStyles[variant] : {}), ...style }}>
      {children}
    </Comp>
  );
}

function Eyebrow({ children, style = {} }) {
  return <div className="eyebrow" style={style}>{children}</div>;
}

function Tag({ children, tone = "n" }) {
  const tones = {
    n: { background: "var(--ink-100)", color: "var(--ink-700)" },
    o: { background: "transparent", color: "var(--ink-700)", border: "1px solid var(--ink-300)" },
    a: { background: "var(--accent-soft)", color: "var(--accent-ink)" },
  };
  return (
    <span style={{
      fontFamily: "var(--font-mono)", fontSize: 11, padding: "4px 10px",
      borderRadius: "var(--r-pill)", letterSpacing: ".04em",
      ...tones[tone]
    }}>{children}</span>
  );
}

function Container({ children, style = {} }) {
  return <div className="container" style={style}>{children}</div>;
}

function SectionRule() {
  return <div style={{ borderTop: "1px solid var(--border-hairline)" }} />;
}

Object.assign(window, { Icon, Button, Eyebrow, Tag, Container, SectionRule });
