# Content Inventory

This document tracks the content the site needs and what has been supplied. Enter confirmed facts only, and leave unknown fields as TBD.

**Entries marked TBD are for planning. Do not publish them or turn them into dummy cards.**

**Temporary exception (user request, 2026-12-12):** the homepage has one placeholder project preview strip below the hero content, in `src/components/ProjectStrip.astro`. It has eight image-only cards with no visible text, one per placeholder project in `src/data/projects.ts`. Each shows an abstract CSS placeholder icon with a screen-reader label, such as "Project 01, case study: placeholder icon". It contains no real names, logos, or images. Replace it with real project previews, or remove it, before launch. Until then, decide before pushing whether they may appear on the private Netlify site.

**Temporary exception (user request, 2026-12-12):** the homepage lineup has eight placeholder cards from `src/data/projects.ts`:
- **Cards 01–04:** labeled "Case study", grouped as `#case-studies`.
- **Cards 05–08:** labeled "Live project", grouped as `#live-projects`.

Each card has a placeholder name ("Project 01" and so on), the description "Details coming soon.", the tags "Placeholder", "TBD", and "Coming soon", and CSS-drawn image and logo placeholders.

Each card's Explore link opens a placeholder page at `/projects/project-01` to `/projects/project-08`. The page says the details will be added later and is marked `noindex`.

None of this content is real, so replace each entry with confirmed content, or remove it, before launch. The same pushing decision applies.

## Site content

| Item | Status |
|---|---|
| Positioning | Product Designer & Developer |
| Display name | Samuel Kelechi |
| Location shown in the header clock | Lagos, Nigeria. The time uses the IANA timezone `Africa/Lagos`. |
| Introduction and bio | Supplied (2026-12-13). The homepage "Get to know me" section (`#about`) shows the heading and the user's one-line introduction, then the "02 / Background" bar (`#background`) with the user's four-paragraph background copy, verbatim, in `src/components/About.astro`. |
| Approach | Supplied (2026-12-13): the user's five-step product cycle, shown in `#approach` with the hint "My product cycle": Understand, Question, Explore, Build, and Refine, each with a paragraph of the user's copy (updated 2026-12-13). The exact text lives in the `cycle` array in `src/components/About.astro`. |
| Principles | Supplied (2026-12-13): six principles with titles and body text, shown as flip cards in `#principles` with the hint "My torch light": 01 Think critically, always. 02 Simplicity & clarity over complexity. 03 Stay on the details. 04 Stay curious, stay teachable. 05 Purpose before polish. 06 Take ownership. Each card's back also ends with the user's closing line ("Curiosity killed the cat. Thank God I am human." and so on). The exact text lives in the `principles` array (`title`, `body`, `aside`) in `src/components/About.astro`. |
| Life away from career | TBD. The homepage has a clearly marked placeholder part for it: `#away-from-career`. |
| Contact details and social links | Contact email supplied (2026-12-14): `samuelkelechinwankwo@gmail.com`, used by the contact modal's "Email me directly" link (`CONTACT_EMAIL` in `src/components/ContactModal.astro`). Social links: TBD. |
| Résumé | TBD: content or PDF not supplied. `/resume/` shows a marked "Resume coming soon." placeholder and is `noindex`. To add a PDF, put it in `public/` and set `pdfHref` in `src/pages/resume.astro`. |
| Portrait, logo, or other identity assets | Portrait supplied (2026-12-13): `public/images/samuel-kelechi-portrait.jpeg`, a 944 × 1035 copy of the user's photo, shown uncropped in the Background part with the alt text "Portrait of Samuel Kelechi." Logo and other identity assets: TBD. |
| Hero insights | 11 facts and 9 quotes in `src/data/insights.ts`, each with its source URL, checked on 2026-12-12. Sources aren't shown on the page. Add only entries checked against a source, and keep quotes verbatim. These replace the earlier line "Take your time and explore". |
| The Playground | Planned games section. The header links to `#playground`, but the section isn't built yet. Games and their content: TBD. |

## Case Studies

Preserve the existing portfolio content. **Completeness check needed:** these four were named during planning, and the user must confirm whether there are others.

| Case study | Copy | Assets | Permission to publish |
|---|---|---|---|
| Subtrack | TBD | TBD | TBD |
| Orbit | TBD | TBD | TBD |
| Beamo | TBD | TBD | TBD |
| Polaris Design System | TBD | TBD | TBD |

- [ ] User confirms the list is complete
- [ ] User confirms the display order
- [ ] User supplies the existing copy and assets

## Live Projects

This section covers personal and client work. The number of projects is TBD. Copy the matching template for each real project.

### [PLACEHOLDER] Personal project

- **Name:** TBD
- **Type:** Personal
- **Live URL:** TBD
- **Summary:** TBD
- **User's role:** TBD
- **Tools or technology:** TBD
- **Date or status:** TBD
- **Images and alt text:** TBD
- **Ready to publish:** No

### [PLACEHOLDER] Client project

- **Name:** TBD
- **Type:** Client
- **Client name, and whether it can be shown:** TBD
- **Live URL:** TBD
- **Summary:** TBD
- **User's role:** TBD
- **Tools or technology:** TBD
- **Date or status:** TBD
- **Images and alt text:** TBD
- **Client permission to publish:** TBD
- **Ready to publish:** No
