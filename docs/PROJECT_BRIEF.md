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
- Use a hybrid visual direction: the ArtCraft reference combined with the user's own identity. See [DESIGN_REFERENCE.md](DESIGN_REFERENCE.md).
- Use only the user's own content and assets.
- Host on Netlify, with guided setup in a later phase.

## Out of scope

- The old site's URL, domain migration, and redirects
- Importing Framer files or code
- ArtCraft branding, copy, or product assets

## Open decisions

| Decision | Status | Needed before |
|---|---|---|
| Primary audience and main visitor action | TBD | Page structure and copy |
| Final page breakdown | TBD | Building pages |
| Complete case study list | TBD: four known, needs a completeness check | Building Case Studies |
| Live Projects names and details | TBD | Building Live Projects |
| Project copy and assets | TBD | Building project content |
| User's identity elements (logo, colors, voice) | TBD | Final design system |
| Final fonts | TBD: candidates listed in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | Final design system |
| Final palette and motion approach | TBD | Final design system |
| Styling approach | TBD: provisional default in [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) | Building components |
| Content format or CMS | TBD: provisional default in [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) | Entering project content |
| Package manager | TBD: provisional default in [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) | Astro initialization |
| Contact form | TBD | Building contact features |
| Analytics | TBD | Launch |
| Domain for the new site | TBD | Launch |
