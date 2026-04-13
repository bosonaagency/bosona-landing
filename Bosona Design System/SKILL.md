---
name: bosona-design
description: Use this skill to generate well-branded interfaces and assets for Bosona, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick map

- `README.md` — brand context, content fundamentals, visual foundations, iconography, file index.
- `colors_and_type.css` — every token (color, type, spacing, radii, shadow, motion). Link this in every HTML artifact.
- `assets/` — logo wordmark, inverse, and square mark (SVG).
- `preview/` — design-system cards (tokens + components as small HTML).
- `ui_kits/website/` — full landing-page recreation in React + Babel. Use components from here rather than rebuilding.

## Non-negotiables

- No emoji. No exclamation marks. No superlatives.
- Paper background (#FAFAF8), not pure white.
- Bosona Blue (#1E4DD8) is the only accent color — use sparingly.
- Lucide icons, stroke 1.5, currentColor.
- Small radii (4–10px). Minimal shadows.
- No on-scroll reveal animations.
