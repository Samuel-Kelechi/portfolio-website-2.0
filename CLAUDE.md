# Portfolio 2.0

A fresh Astro rebuild of a personal portfolio previously built in Framer. Positioning: **Product Designer & Developer**. Two separate bodies of work: **Case Studies** (existing content, preserved) and **Live Projects** (personal and client work, details TBD).

The repository starts as documentation and settings only. Check `docs/DEVELOPMENT_ROADMAP.md` for the current phase, and check the files themselves before assuming Astro, GitHub, or Netlify is set up.

## Read before working

Read the docs relevant to the task before implementing anything.

| Task | Read |
|---|---|
| Any implementation | `docs/PROJECT_BRIEF.md` (scope, open decisions) and `docs/DEVELOPMENT_ROADMAP.md` (current phase) |
| Layout, styling, motion | `docs/DESIGN_SYSTEM.md`, then `docs/DESIGN_REFERENCE.md` for background |
| Setup, structure, dependencies, hosting | `docs/TECHNICAL_ARCHITECTURE.md` |
| Copy, projects, images | `docs/CONTENT_INVENTORY.md` |

## Rules

- **Don't invent facts.** Project names, roles, clients, metrics, dates, testimonials, and links come from the user. Leave unknowns as TBD.
- **Don't ship placeholders.** Entries marked TBD in the content inventory must not become public-facing cards or pages.
- **Reproduce the design, not the code or assets.** The site closely reproduces ArtCraft's typography, colors, spacing, borders, layout language, and motion, using the values in `docs/DESIGN_SYSTEM.md`. Never use ArtCraft's name, logo, copy, imagery, product assets, font files, or source code.
- **TBD and provisional are not decisions.** Ask before building something that depends on one.
- **The old Framer site is out of scope.** Don't assume a domain migration, redirects, or a Framer import.
- **Stay in the current phase.** Don't start later roadmap work unless asked.

## Ask for approval first

Get explicit approval before any consequential or hard-to-reverse action, including:

- Initializing Astro, or adding, removing, or upgrading dependencies
- Deleting or overwriting user content or assets
- Committing, pushing, rewriting history, or changing remotes or branches
- Connecting or configuring Netlify, deploying, or changing domains or DNS
- Adding third-party services, such as analytics, forms, or a CMS
- Changing permission settings in `.claude/`

Approval covers only the action described. Never print or commit secrets or the contents of environment files.

## Keeping docs current

When the user makes a decision, update the document that owns the topic and the open decisions table in `docs/PROJECT_BRIEF.md`. Keep each fact in one place and link to it elsewhere.
