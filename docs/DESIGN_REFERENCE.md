# Design Reference

This document records what is known about the ArtCraft reference site (getartcraft.com). It holds the evidence. The values adopted for this site, and any open questions about them, belong in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

## Direction

The portfolio closely reproduces ArtCraft's typography, colors, spacing, borders, layout language, and motion. The user's own work, content, and brand assets replace ArtCraft's.

## Sources

Each finding below is labeled with its source.

- **Browser:** an earlier inspection of the rendered site in a browser, made during planning before this repository existed. It recorded impressions, not exact values.
- **Code:** the public homepage HTML, stylesheet, and scripts, downloaded and read on 2026-12-11. These give exact values, but the site was not viewed rendered at that time.

The site is built with Next.js and styled with Tailwind CSS v4 (source: code). It may change after these dates.

## Browser observations

| Area | Observed |
|---|---|
| Color | Dark charcoal and warm off-white |
| Lines | Fine borders |
| Headings | Bold sans-serif |
| Labels | Compact and monospaced |
| Hero | Animated orbiting composition rendered on canvas |
| Desktop navigation | Chapter navigation with scroll progress |
| Mobile | Menu, with stacked detailed project cards |

## Code findings

### Fonts

All four are self-hosted variable fonts, each with a size-adjusted fallback font.

| Font | Use in the code | Settings found |
|---|---|---|
| Archivo | Display text (`--font-display`, `.font-display`) and the hero logotype | Weight range 100–900, width range 62–125%. `.font-display` sets weight 620 and width 118%. The logotype uses weight 750 and width 125%. |
| Inter | Body text (`body`) | Weight range 100–900 |
| Geist Mono | Labels and other mono text (`--font-mono`) | Weight range 100–900 |
| Instrument Serif | Occasional accent (`--font-serif`) | Weight 400, regular and italic. One use on the homepage. |

Headings also carry Tailwind's `font-medium` (500) class alongside `.font-display` (620). Which weight actually renders was not verified.

### Color tokens

Set on `:root`, switched with a `data-theme` attribute on `<html>`.

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#f2f1ee` | `#121316` |
| `--bg-raised` | `#faf9f7` | `#101014` |
| `--bg-sunken` | `#e9e8e4` | `#060607` |
| `--ink` | `#101014` | `#f2f1ee` |
| `--ink-strong` | `#000` | `#fff` |
| `--muted` | `#1010149e` | `#f2f1ee99` |
| `--faint` | `#1010146b` | `#f2f1ee61` |
| `--line` | `#10101429` | `#f2f1ee26` |
| `--line-strong` | `#10101466` | `#f2f1ee66` |
| `--accent` | `#2d81ff` | `#2d81ff` |
| `--accent-ink` | `#1659c4` | `#74aaff` |
| `--invert-bg` | `#101014` | `#fff` |
| `--invert-fg` | `#f2f1ee` | `#0b0b0c` |
| `--danger` | `#b3261e` | `#ff6259` |

The browser's `theme-color` is `#f2f1ee` in light mode and `#0b0b0c` in dark mode. Per-product colors (`.app-*` and `.plan-*` classes) are ArtCraft branding and are not recorded.

### Themes

- The theme follows the system's light or dark setting by default.
- A toggle overrides it and saves the choice in `localStorage`.
- A script in `<head>` applies the saved theme before the page renders.
- Theme changes transition every color token over `.4s`.

### Spacing, type, and layout

- **Spacing:** Tailwind's default 4px base (`--spacing: .25rem`).
- **Type scale:** Tailwind defaults, `.75rem` to `4.5rem`.
- **Headings:** line height between `0.98` and `1.05`, letter spacing between `-0.03em` and `-0.04em`.
- **Content width:** `max-w-[1280px]`, with side padding `px-6` that becomes `md:px-10`.
- **Block padding:** `py-14`, then `md:py-20`, on two homepage blocks. Not confirmed as a general section rule.
- **Breakpoints:** `40rem`, `48rem`, `64rem`, `80rem`, and `96rem`.
- **Hero:** at least the full viewport height minus the navigation bar (`100svh - 3rem`).

### Borders and labels

- **Borders:** 1px `var(--line)` throughout, with `--line-strong` used sparingly.
- **Corners:** square. No radii are used except `rounded-full` and `rounded-none`.
- **Shadows:** none used.
- **`.hud-label`:** mono, uppercase, `.6875rem`, weight 500, letter spacing `.15em`.
- **`.tick`:** an 11px crosshair mark drawn in `--line-strong`.

### Navigation

- **Top bar:**
  - Sticky and 48px tall.
  - Bottom border.
  - Background at 95% opacity with a small backdrop blur.
- **Menu items:** `.hud-label` text. On hover, and for the current page, the item's colors invert in a solid block.
- **Breakpoints:**
  - The full menu appears from `64rem` (`lg`).
  - Below that, a button opens a scrollable panel.
  - The button is labeled "Open main menu" or "Close main menu" and controls `#mobile-nav`.
- **Scroll progress:** a "ruler" rail on the right edge of the viewport.
  - Default settings: 60px wide, a tick every 1% of the page, and a label every 5%.
  - It shows section headings and counts with rolling digits (`transform .28s cubic-bezier(.2,.9,.2,1)`).

### Hover and transitions

- Hover styles apply only on devices that support hover, using `@media (hover:hover)`.
- `.invert-block` swaps background and text colors over `.12s linear`.
- The default transition is `.15s cubic-bezier(.4,0,.2,1)`. Other durations found are `.2s`, `.3s`, and `.5s`.
- Easing values found: `cubic-bezier(0,0,.2,1)`, `cubic-bezier(.4,0,.2,1)`, and `cubic-bezier(.2,.9,.2,1)`.

### Scroll reveals

These run through GSAP ScrollTrigger, only when the user hasn't requested reduced motion, and each plays once.

- **Single elements (`[data-reveal]`):** move from 28px lower with an 8px blur to full opacity and focus. They take `0.9s` with `power3.out` easing and start when the element's top is 85% down the viewport.
- **Sections (`[data-choreo]`):** start when the section's top is 88% down the viewport.
  1. A rule draws in over `0.7s` with `power2.out` easing.
  2. The eyebrow label reveals at `0.15s`.
  3. Ticks scale in at `0.35s`, taking `0.35s` each with a `0.06s` stagger.

### Loading intro

| Step | Starts at | Details |
|---|---|---|
| Logotype letters | `0.35s` | Animate over `0.85s` |
| Navigation items | `0.7s` | Fade down 6px over `0.5s`, `0.08s` stagger |
| Hero cards | `1s` | |
| Hero copy | `1.05s` | |

- Returning visitors are remembered in `localStorage`.
- A key press speeds the intro up 4×.
- Reduced motion skips the intro.

### Reduced motion

- When reduced motion is requested, a global CSS rule cuts transitions and animations to `.01ms` and turns off smooth scrolling.
- The scripts skip the intro, scroll reveals, and smooth scrolling in the same case.

### Libraries

| Library | Use |
|---|---|
| GSAP with ScrollTrigger | Scroll reveals and intro timelines |
| Lenis | Smooth scrolling (`lerp: .12`), turned off for reduced motion |
| Three.js (WebGL) | The hero |

The hero is a spiral of "cards" on curved arms, rendered with WebGL rather than a 2D canvas. Its defaults are 6 arms and 64 cards, reduced to 3 arms and 14 cards on small screens. It rotates slowly, reacts to the pointer, and runs pulses along its lines.

## Unknown

- **Rendered appearance:** how colors, type, and images look in context. The code was not viewed rendered.
- **Layout across breakpoints:** including the mobile layout, and the "stacked detailed project cards" from the browser inspection. They weren't found in the homepage HTML.
- **Hover visuals:** what the hover states look like beyond the CSS rules listed above.
- **Focus styles:** not inspected.
- **Navigation:** whether the "chapter navigation" from the browser inspection is the ruler, and when the ruler is active.
- **Other pages:** only the homepage was inspected.
- **Font licensing:** not checked for any of the four fonts.

## Boundaries

- Don't use ArtCraft's name, logo, copy, imagery, or product assets.
- Don't copy its source code, font files, or other assets. Reimplement the design values in this project.
- Build pages around the user's own content, not ArtCraft's.

## Still needed from the user

- Brand assets to replace ArtCraft's, such as a logo and imagery: TBD. The header wordmark is the name "Samuel Kelechi"; see [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).
