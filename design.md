# Tiblings Studio — Design (Atmos theme)

Dark, space-themed single-page landing site for Tiblings Studio (Teddy Burtonburger) — custom AI agents and business automation. Web only. Structure follows the Fiverr-focused landing page; visual language follows the Atmos theme with a violet accent instead of blue. Visual direction: near-black canvas, drifting starfield, deep electric-blue glow rising from the bottom of each section, glassy hairline cards, techy mono eyebrows, oversized chamfered wordmark.

## Colors (CSS vars in `packages/web/src/web/styles.css`)

| Token | Value | Use |
|-------|-------|-----|
| --ink | #000000 | page background |
| --blue-core | #7c4dff | glow core, primary accent (violet) |
| --blue-deep | #250a55 | mid glow |
| --blue-soft | #c4a6ff | eyebrow text, links, small accents |
| --cyan | #ff9ae6 | wordmark gradient highlight (magenta) |
| --text | #ffffff | headings |
| --muted | rgba(255,255,255,.58) | body copy |
| --faint | rgba(255,255,255,.36) | labels, footnotes |
| --line | rgba(255,255,255,.09) | hairlines, card borders |
| --surface | rgba(255,255,255,.035) | cards, pills |

Glow recipe: `radial-gradient(115% 78% at 50% 122%, #8b5cf6 0%, #5b21b6 26%, #1d0a44 52%, transparent 76%)` layered under a star canvas.

## Typography

- Display / headings: **Inter Tight** 400–500, tracking -0.03em, line-height 1.08
- Body: **Inter** 400, 15–18px, line-height 1.55, tracking -0.02em
- Eyebrows / data labels: **JetBrains Mono** 400, 11–12px, uppercase, tracking 0.12em
- Wordmark + logo: **Chakra Petch** 700 (chamfered, techy), gradient fill blue→cyan

## Sections (`packages/web/src/web/pages/index.tsx` + `components/site/*`)

All copy lives in `components/site/content.tsx`; every CTA points at the Fiverr profile.

1. Nav — sticky pill nav (Services / How it works / Proof / FAQ) + persistent Fiverr CTA
2. Hero — status pill with live clock, tagline, CTA, giant TIBLINGS wordmark over the violet glow
3. Statement — word-by-word scroll reveal of the studio positioning
4. Problem — sticky heading + 7 numbered pain points
5. Agent flow — macOS window mockup of a run: request in → research → AI assist → human review → action done, tagged logged / retryable / auditable
6. Services — one wide feature card (custom AI agents, with a run log) + 4 supporting cards
7. Outcomes — three outcome tiles + signal rows
8. Process — 4-step timeline with gradient rail
9. Proof — three dashed empty slots (no invented results) + Fiverr trust signal
10. Best fit — good fit / not a fit two-column
11. FAQ — accordion + "still unsure" contact card
12. CTA — closing panel with three commitments
13. Footer — link columns, wordmark, proof disclaimer

## Motion

CSS-driven starfield drift, IntersectionObserver reveal utility (`useReveal`), Motion (`motion/react`) for the scroll-linked word reveal and accordion height. One staggered reveal per section, no scattered micro-interactions.
