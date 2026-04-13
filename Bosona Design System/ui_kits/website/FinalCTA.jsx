function FinalCTA() {
  return (
    <section style={{ padding: "128px 0", borderTop: "1px solid var(--border-hairline)", textAlign: "center" }} id="contact">
      <Container>
        <Eyebrow style={{ marginBottom: 20, justifyContent: "center", display: "flex" }}>Contact</Eyebrow>
        <h2 className="display-2" style={{ marginBottom: 24, maxWidth: 820, marginLeft: "auto", marginRight: "auto" }}>
          Let's build something scalable together.
        </h2>
        <p style={{ fontSize: 17, color: "var(--fg-2)", maxWidth: 560, margin: "0 auto 40px" }}>
          Tell us what you're building. We'll reply within one business day with a call or a considered next step.
        </p>
        <div style={{ display: "inline-flex", gap: 12 }}>
          <Button variant="accent" size="lg" className="nudge-host">
            Contact Us
            <span className="nudge-target" style={{ display: "inline-flex" }}>
              <Icon name="arrow-right" size={16} />
            </span>
          </Button>
          <Button variant="ghost" size="lg">hello@bosona.co</Button>
        </div>
      </Container>
    </section>
  );
}
window.FinalCTA = FinalCTA;
