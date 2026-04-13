// Bosona site — Nav
function Nav() {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const wrap = {
    position: "sticky", top: 0, zIndex: 100,
    height: 64, display: "flex", alignItems: "center",
    background: "var(--paper)",
    borderBottom: `1px solid ${scrolled ? "var(--border-hairline)" : "transparent"}`,
    transition: "border-color var(--dur-standard) var(--ease-out)",
  };
  const inner = {
    width: "100%", maxWidth: "var(--content-max)", margin: "0 auto",
    padding: "0 var(--content-pad-desktop)",
    display: "flex", alignItems: "center", justifyContent: "space-between",
  };
  const linkRow = { display: "flex", alignItems: "center", gap: 28 };
  const linkStyle = (active) => ({
    fontSize: 14, color: active ? "var(--ink-900)" : "var(--ink-700)",
    borderBottom: "1px solid transparent", padding: "4px 0", cursor: "pointer",
    textDecoration: "none",
  });
  const links = ["Services", "Work", "About", "Process"];
  return (
    <nav style={wrap}>
      <div style={inner}>
        <a href="#top" style={{ display: "flex", alignItems: "center" }}>
          <img src="../../assets/logo-wordmark.svg" style={{ height: 22, display: "block" }} alt="Bosona" />
        </a>
        <div style={linkRow}>
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} style={linkStyle(false)}
              onMouseEnter={(e) => e.currentTarget.style.color = "var(--ink-900)"}
              onMouseLeave={(e) => e.currentTarget.style.color = "var(--ink-700)"}
            >{l}</a>
          ))}
          <Button variant="primary" size="sm" href="#contact" style={{ background: "var(--accent)", color: "#fff" }}>Contact</Button>
        </div>
      </div>
    </nav>
  );
}
window.Nav = Nav;
