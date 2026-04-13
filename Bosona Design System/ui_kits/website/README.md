# Website UI Kit — Bosona

A pixel-accurate React (Babel-standalone) recreation of the Bosona marketing site landing page, per the brief in the root `README.md`.

## Files

- `index.html` — the composed landing page. Open this.
- `primitives.jsx` — shared atoms: `Icon`, `Button`, `Eyebrow`, `Tag`, `Container`, `SectionRule`.
- `Nav.jsx` — sticky top navigation with logo + link row + contact CTA.
- `Hero.jsx` — eyebrow + display headline + sub + two buttons + engineering "ticket" card.
- `TrustStrip.jsx` — horizontal capabilities strip under hero (Backend · UI/UX · AI · Data · Cloud · DevOps · QA).
- `Capabilities.jsx` — 2-column grid, 6 capability cards (title + description + focus areas).
- `About.jsx` — "More than just development" plus three stat counters.
- `SelectedWork.jsx` — 4 case cards with engineering-blueprint visuals (no stock photos), tags, impact metric.
- `Process.jsx` — 4-step horizontal flow (Discovery → Architecture → Development → Delivery).
- `Testimonials.jsx` — 3 quotes, name + role.
- `FinalCTA.jsx` — centered "Let's build something scalable together".
- `Footer.jsx` — four-column footer + legal row.

## Design references

- Engineering-first minimal aesthetic — Stripe / GitHub / Linear, more conservative.
- Paper (#FAFAF8) page background, ink-900 type, hairline borders, Bosona Blue used sparingly.
- 12-col 1200px container, 80px desktop side padding.
- All copy matches the brief verbatim where provided; metrics and names in Selected Work are representative examples.

## Known shortcuts

- Case-study visuals are generated SVG blueprints (pipelines, graphs, latency chart, matching). Replace with real project imagery once available.
- Stats in About ("40+", "7", "100%") are placeholders — flag for user.
- Testimonial quotes are representative. Replace with real client quotes.

## Running

Open `index.html` in a browser (served or via the project preview). React, ReactDOM and Babel load from unpkg with pinned integrity hashes.
