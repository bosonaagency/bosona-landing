# Bosona Design System

Bosona is a software engineering agency. This design system powers the marketing site and any future product surfaces, tools, internal docs, and sales material.

## Brand at a glance

**Positioning:** A systems-first engineering team. Bosona combines engineering execution + product thinking + system design, serving both outsourced client work and internal startup bets.

**Promise:** Reliable software, AI systems, and infrastructure for teams that value engineering excellence.

**Capabilities:**
- Full-stack software engineering
- UI/UX & product design systems
- AI & machine learning systems
- Data engineering & pipelines
- Platform & DevOps engineering
- Quality engineering (test automation)
- Product & delivery execution

**Audience:** CTOs, heads of engineering, product leaders at companies that care about engineering craft. People who have been burned by "flashy startup" agencies and want calm, structured, technically credible partners.

**North star comparables (visual & tonal):** Stripe, GitHub, Linear — but a notch more conservative. Think enterprise engineering blog, not consumer SaaS.

## Sources

No codebase, Figma, or existing brand assets were provided. The entire system was originated here from a written brief. That means:

- The logo is an original wordmark + mark designed in this project (see `assets/`).
- The type stack pairs **Inter Tight** (UI/display) with **JetBrains Mono** (code, metadata, labels) — chosen to telegraph engineering credibility without drifting into generic-SaaS territory. Both are loaded from Google Fonts.
- Color palette is an original "engineering ink" system (dark neutrals + a single confident accent) — see `colors_and_type.css`.

If the user has existing brand assets (logo, brand colors, a house serif, etc.), drop them in and this system will slot them in.

## Design principles (strict, from the brief)

1. **Clarity over decoration** — every pixel must earn its place.
2. **Structure over visuals** — grids, rules, and hierarchy do the work.
3. **Trust over engagement tricks** — no dark patterns, no dopamine bait.
4. **Engineering credibility over marketing aesthetics** — we look like a team that ships, not a team that pitches.

The 3–5 second test: a visitor must grasp *what Bosona is* in one glance.

---

## Content fundamentals

### Voice

Calm, confident, technically literate. Bosona speaks the way a senior staff engineer writes a design doc — precise, unhurried, no hype. Short declarative sentences. No exclamation marks. No emoji in product or marketing copy (ever). No "🚀" or "✨" moments.

### Person

**We** (Bosona) and **you** (the client / reader). Never "I." Never third-person ("Bosona delivers…") except in a hero lockup.

> ✅ "We design and build reliable software, AI systems, and infrastructure for teams that value engineering excellence."
> ❌ "Bosona is passionate about delivering cutting-edge solutions that empower your business."

### Casing

- **Headlines & titles:** Title Case for short titles ("Selected Work", "Engineering Capabilities"). Sentence case for long display headlines ("Building scalable software systems" is acceptable; "Building Scalable Software Systems" is the house default — pick one and stay consistent per surface; the landing uses Title Case for H1-level display).
- **Labels / eyebrows:** UPPERCASE with letter-spacing, mono or sans — used sparingly as section labels ("SYSTEMS-FIRST ENGINEERING TEAM").
- **Body:** sentence case, Oxford commas, no contractions in hero copy (prefer "we are" over "we're" in H1-adjacent copy; contractions are fine in long-form body).
- **Buttons:** Title Case, verb-led ("Work With Us", "View Projects", "Contact Us").

### Tone examples (the house voice)

| ✅ On-brand | ❌ Off-brand |
|---|---|
| "We build fast, scalable, and maintainable web and mobile applications from end to end." | "We craft delightful digital experiences that wow your users." |
| "From architecture to deployment, we focus on performance, clean code, and long-term maintainability." | "Our rockstar team ships world-class code at lightning speed." |
| "We ensure product reliability through structured testing and automation systems." | "We make sure your product never breaks — ever!" |
| "More than just development" | "Way more than just code 🚀" |

### Rules

- **No emoji.** Not in headings, not in cards, not in buttons.
- **No exclamation marks.** Confidence doesn't need punctuation.
- **No superlatives** ("world-class", "cutting-edge", "best-in-class"). Specifics only.
- **Numbers are specific.** If you cite impact, cite a real metric with units: "40% lower p95 latency," "3.2× pipeline throughput." Never "massive improvement."
- **Bullets are parallel.** Same part of speech, same tense, same length range.
- **Capitalization of tech terms:** AWS, Azure, CI/CD, API, LLM, AI, ML, QA, DevOps, UI/UX — all canonical. "JavaScript" not "Javascript." "TypeScript" not "Typescript."
- **Trust strip uses middle dots (·) or bullets (•) as separators.** One convention per surface.

---

## Visual foundations

### Colors

An "engineering ink" palette. One near-black, a calibrated neutral ramp, one confident accent (**Bosona Blue** — a desaturated, slightly cool blue inspired by ANSI terminal blue and print-grade technical-document blue), and a minimal semantic set. No gradients except one optional very subtle neutral wash on section dividers.

See `colors_and_type.css` for tokens. Key roles:

- `--ink-900` (#0B0D10) — primary text, logo
- `--ink-700` (#2A2F36) — secondary text
- `--ink-500` (#5C636D) — tertiary text, captions
- `--ink-300` (#B8BEC6) — borders, rules
- `--ink-100` (#ECEEF1) — hairline borders, card backgrounds
- `--paper` (#FAFAF8) — page background (warm off-white, not pure white — reads as paper, not screen)
- `--white` (#FFFFFF) — surfaces above paper
- `--accent` (#1E4DD8) — Bosona Blue, the single action color
- `--accent-ink` (#0F2E8A) — pressed / active accent

Semantic: `--success` (#1F7A3A), `--warn` (#B5740E), `--danger` (#B42318). Used only in product UI, never in marketing.

### Typography

- **Display / UI:** `Inter Tight` — 400, 500, 600, 700. Tight tracking on display sizes. Open tracking on eyebrows.
- **Mono:** `JetBrains Mono` — 400, 500. Used for labels, file paths, metrics, code, and anywhere "this is a real engineering artifact" should register.
- **No serif.** The system is deliberately sans + mono only; a serif would drift toward editorial.

Type scale is a modular 1.25 ratio anchored at 16px body. Display sizes use tight line-height (1.05–1.1); body uses 1.6.

### Spacing

8px base grid. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Layout columns: 12-col with 24px gutter on desktop; content max-width **1200px**. Section vertical rhythm: 96px / 128px.

### Backgrounds & surfaces

- **Page background:** `--paper` (#FAFAF8). Never pure white at the page level — pure white reads sterile.
- **Cards & raised surfaces:** `--white` (#FFFFFF) on paper. 1px `--ink-100` border. No shadow by default. Optional "whisper" shadow for menus/popovers only.
- **No full-bleed hero imagery.** No stock photos. No gradients behind headlines.
- **Optional motif:** a thin 1px grid rule (`--ink-100`) at section breaks — a literal "grid," which reinforces the systems-thinking story. Used sparingly: one per section, never decorative lattices.
- **No textures, no noise, no grain.** This is a clean enterprise sheet.

### Borders & rules

- **Hairline:** 1px `--ink-100` — card borders, dividers.
- **Standard:** 1px `--ink-300` — input borders, visible dividers.
- **Emphasis:** 2px `--ink-900` — focus rings, selected states (always paired with `outline-offset: 2px`).

Corner radii are **small and consistent**:
- `--r-sm` 4px — inputs, small chips
- `--r-md` 6px — buttons, cards (default)
- `--r-lg` 10px — large cards, modal panels
- `--r-pill` 999px — reserved for badges/tags only

No rounded-12px+ cards. No "soft UI." This is a drafting-table aesthetic.

### Shadows

Minimal. Three levels only.
- `--shadow-none` — default, no shadow.
- `--shadow-whisper` — `0 1px 2px rgba(11,13,16,.04), 0 1px 1px rgba(11,13,16,.03)` — menu/popover only.
- `--shadow-lift` — `0 8px 24px -12px rgba(11,13,16,.10), 0 2px 6px -3px rgba(11,13,16,.06)` — modals/dialogs.

No colored shadows. No glows.

### Animation

Minimal, functional, never decorative.

- **Easing:** `cubic-bezier(0.2, 0, 0, 1)` (a calm "ease-out-expo" lite) for all enters; `cubic-bezier(0.4, 0, 1, 1)` (ease-in) for exits.
- **Durations:** 120ms for micro (hover), 200ms for standard (menu/modal open), 320ms for larger choreography. Never more than 400ms.
- **No bounces, no springs, no overshoot.**
- **No on-scroll reveal / parallax / fade-in-on-scroll.** Content appears instantly on load. This is deliberate: trust is signaled by content that's ready to be read, not content that performs itself into existence.
- **No auto-playing marquees** except the capabilities trust strip, which is a static separator line (not animated).

### Interaction states

- **Hover (buttons, links):** darken background by ~8% (primary) or drop underline (links go from no underline to 1px underline on hover, with current color).
- **Hover (cards):** border shifts from `--ink-100` to `--ink-300`. No transform, no scale, no shadow appearing.
- **Press (buttons):** background shifts to `--accent-ink` (primary) or `--ink-100` fill (secondary). No scale-down transform — presses stay in place.
- **Focus:** 2px `--ink-900` ring, 2px offset, on all interactive elements. Never rely on browser-default blue outline — but never remove it without replacement either.
- **Disabled:** 40% opacity, `cursor: not-allowed`, no hover response.

### Transparency & blur

Not part of the default system. No frosted glass, no `backdrop-filter`. The sticky nav is opaque `--paper` with a 1px bottom border when scrolled — period.

### Imagery & illustration

- **Preferred:** technical diagrams — architecture sketches, data-flow arrows, minimal isometric-free line art in `--ink-900` on `--paper`. If used, they must look like they came from an RFC, not a landing-page generator.
- **Acceptable:** black-and-white or desaturated photography of people at work — only if real, never stock. Until real photos exist, use `--ink-100` blocks as placeholders labeled "Photo pending."
- **Forbidden:** gradient orbs, 3D blobs, AI-generated abstract renders, emoji, flat-illustration characters, glass morphism.

### Layout rules

- 12-column grid, 24px gutter, 1200px max content width, 80px side padding on desktop / 24px on mobile.
- **Sticky nav:** opaque, 64px tall, 1px bottom border appears on scroll.
- **Section padding:** 96px top/bottom on desktop, 64px on tablet, 48px on mobile.
- **Left-align by default.** Center alignment only for the final CTA and occasional section eyebrows.
- **Text column:** never wider than 68ch for long-form body.

---

## Iconography

**System:** **Lucide** icons, loaded from CDN (`lucide@latest`), stroke-width **1.5**, size **16px** or **20px** in UI, **24px** in marketing. Lucide was chosen because:

1. It's the GitHub/Linear-adjacent stroke style — line-based, not filled, not chunky.
2. It's open-source, generous coverage, consistent stroke weight.
3. No vendor lock-in and trivially swappable.

**Substitution flag:** No codebase icon set existed, so Lucide is the default from day one — not a fallback. If the user later adopts a different set (Phosphor, Heroicons, Tabler), swap globally in `colors_and_type.css` via icon-size tokens; stroke weight may need re-tuning.

**Usage rules:**
- Stroke width: **1.5** (Lucide's default is 2 — we explicitly override to 1.5 for a lighter, more editorial feel).
- Color: inherit from text color (`currentColor`), never hardcoded.
- **Never** pair an icon with a word when the word is sufficient (e.g. buttons). Icons accompany navigation items, status indicators, and metadata — not primary CTAs.
- **No emoji, ever.** Not as icons, not as bullets, not as decoration.
- **No unicode symbols as icons** (no ✓ ✗ → etc). Use Lucide equivalents (`check`, `x`, `arrow-right`).

**Logo & mark:** an original Bosona wordmark + mark (a tight monogram "B" formed from stacked rules — a literal "system") lives in `assets/`. SVG-only; never rasterized above 2x.

---

## File index

```
README.md                  — this file
SKILL.md                   — agent-skill manifest for Claude Code compatibility
colors_and_type.css        — all CSS tokens (color, type, spacing, radii, shadows, motion)
assets/
  logo-wordmark.svg        — full Bosona wordmark (primary)
  logo-mark.svg            — square mark (favicon, avatar, small spaces)
  logo-wordmark-inverse.svg — for use on dark surfaces
preview/
  (HTML cards that populate the Design System tab)
ui_kits/
  website/
    README.md
    index.html             — full landing-page recreation, interactive
    Nav.jsx, Hero.jsx, TrustStrip.jsx, Capabilities.jsx,
    About.jsx, SelectedWork.jsx, Process.jsx, Testimonials.jsx,
    FinalCTA.jsx, Footer.jsx, primitives.jsx
```

## How to use this system

1. Read this README top to bottom.
2. Link `colors_and_type.css` in every HTML file.
3. Pull components from `ui_kits/website/` rather than rebuilding.
4. When in doubt, remove — don't add.
