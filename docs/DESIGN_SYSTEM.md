# Design System

This document owns design decisions for Portfolio 2.0. **No visual values are final yet.** Status labels are defined in [PROJECT_BRIEF.md](PROJECT_BRIEF.md), and the source observations are in [DESIGN_REFERENCE.md](DESIGN_REFERENCE.md).

This is the system for the portfolio site itself. It is unrelated to the Polaris Design System case study.

## Color

Provisional direction: dark charcoal and warm off-white. All values are TBD.

| Role | Value |
|---|---|
| Background | TBD |
| Surface | TBD |
| Text | TBD |
| Muted text | TBD |
| Border | TBD |
| Accent | TBD |
| Focus indicator | TBD |

Whether the site has one theme or both light and dark: TBD.

## Typography

| Role | Provisional style | Font |
|---|---|---|
| Headings | Bold sans-serif | TBD |
| Body | Readable sans-serif | TBD |
| Labels and metadata | Compact monospaced | TBD |

Candidates only, taken from the reference: Archivo, Geist Mono, Inter. Other fonts may be chosen. Type scale: TBD.

## Layout

- Spacing scale, grid, breakpoints, and corner radius: TBD
- Fine borders to separate content: provisional

## Component candidates

All are provisional and depend on the final page breakdown.

- Desktop navigation, possibly with chapters and scroll progress
- Mobile menu
- Hero, possibly with an animated canvas
- Case study card
- Live project card, showing whether the work is personal or client
- Metadata label

## Motion

Approach: TBD. If motion is used, the provisional rules are:

- Respect `prefers-reduced-motion` and provide a static alternative.
- Keep essential content and links out of canvas-only rendering.
- Pause the hero animation when it is off screen.

## Accessibility

Provisional target: WCAG 2.2 AA, including sufficient contrast, visible focus, full keyboard access, semantic headings, and useful alt text.
