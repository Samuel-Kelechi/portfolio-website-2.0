# Project Brief

This document owns project scope and the list of open decisions.

**Status labels used across the docs**

- **Decided:** confirmed by the user.
- **Provisional:** a proposed default, not yet approved.
- **TBD:** no decision or information yet.

## Summary

Portfolio 2.0 is a fresh Astro rebuild of the user's previous portfolio, which was built in Framer. It presents the user as a **Product Designer & Developer**.

## Decided

- Build a new site with Astro and TypeScript.
- Preserve the existing portfolio content in a **Case Studies** section.
- Add a separate **Live Projects** section for personal and client work.
- Closely reproduce ArtCraft's typography, colors, spacing, borders, layout language, and motion, replacing its product content and brand assets with the user's own. See [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).
- Use only the user's own content and assets.
- Host on Netlify. The project is connected to Netlify and deploys from GitHub to `https://samuel-kelechi.netlify.app`, which is publicly reachable. The deploy of commit `8092dac` is published (confirmed 2026-12-14). Build settings have not been verified; see [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md).

## Out of scope

- The old site's URL, domain migration, and redirects
- Importing Framer files or code
- ArtCraft's name, logo, copy, imagery, product assets, font files, and source code

## Open decisions

| Decision | Status | Needed before |
|---|---|---|
| Primary audience and main visitor action | TBD | Page structure and copy |
| Final page breakdown | TBD | Building pages |
| Complete case study list | TBD: four known, needs a completeness check | Building Case Studies |
| Live Projects names and details | TBD | Building Live Projects |
| Page addresses | Decided (2026-12-29): every project and game page is named after its current name, from one `slug` in its data, and former addresses redirect permanently (see [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md#routes-and-redirects)) | — |
| Project copy and assets | TBD. Beamo (Project 01, case study), Subtrack (Project 02, case study), Orbit (Project 03, case study; designed solo, 2026-12-30), Bonsai (Project 04, live project), MacroFactor (Project 05, live project; landing page and onboarding, 2026-12-30), and The Athletic (Project 06, live project; minor layout arrangements and web copy, 2026-12-30) have their details, images, and draft case studies (2026-12-29 onwards), with open questions listed in [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md). The placeholder Projects 04 and 08 were removed and the six projects renumbered 01–06 (2026-12-30). | Building project content |
| The Playground (games section) contents | First game built (2026-12-23): Easy Teasy (first called The Nine), at `/playground/easy-teasy/` (formerly `/playground/the-nine/`, which redirects), listed on `/playground/`. Second game built (2026-12-23): Word Craft, at `/playground/word-craft/`. Third game built (2026-12-26): Cluez, at `/playground/cluez/`. Fourth game built (2026-12-27): X & O (Tic-Tac-Toe), at `/playground/x-and-o/`. Fifth game built (2026-12-28): Scrabool (first built as Bible Scrabble, changed the same day to general English words with definitions as Scrabble, then renamed Scrabool and given saved, pausable matches), at `/playground/scrabool/`. Sixth game built (2026-12-28): Bible Rebus (typed-answer picture puzzles, 85 in the bank since the 2026-12-29 difficulty update), at `/playground/bible-rebus/`. Any further games: TBD; see [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md). | Adding more games |
| User's brand assets to replace ArtCraft's (logo, imagery, voice) | TBD. The header wordmark is decided: the name "Samuel Kelechi" set in Archivo. So is the favicon: an "SK" monogram in Archivo (2026-12-31, see [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)). | Final design system |
| Final fonts | Decided: Archivo, Inter, Geist Mono, and Instrument Serif. Open: official sourcing and license check. | Adding fonts |
| Final palette and motion approach | Decided: reference values in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md). Open: low-contrast tokens, focus indicator, and motion libraries. | Final design system |
| Styling approach | TBD: provisional default in [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) | Building components |
| Content format or CMS | TBD: provisional default in [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) | Entering project content |
| Package manager | Decided: npm | Astro initialization |
| Contact form | Decided: a contact modal opened by every "Let's talk" button, with its fields and layout in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md). Send submits through Netlify Forms (form `portfolio-contact`, setup in [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md)), and "Email me directly" opens a `mailto:` draft. Open: the Netlify email notification to the user's address must be added in the Netlify dashboard. | Launch |
| Analytics | TBD | Launch |
| Domain for the new site | TBD | Launch; full canonical URLs and a sitemap (see [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md#routes-and-redirects)) |
