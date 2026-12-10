# Technical Architecture

This document owns technical choices. Status labels are defined in [PROJECT_BRIEF.md](PROJECT_BRIEF.md).

## Current state

Last checked against the project files after Astro initialization.

| Item | State |
|---|---|
| Astro | Initialized from the official minimal starter (`create-astro` 5.3.3). `package.json` requires `astro ^7.5.0`, and 7.5.0 is installed. |
| TypeScript | `tsconfig.json` extends `astro/tsconfigs/strict` |
| Output | Static: `astro.config.mjs` is empty, and static is Astro's default |
| Dependencies | Installed with npm, with `package-lock.json` present. `astro` is the only direct dependency. |
| Node | `package.json` requires `>=22.23.4`. Node 24.18.1 and npm 11.16.0 were used locally. |
| Local checks | Dev server and production build not yet run |
| Known audit findings | 4 moderate, through `css-what` via `svgo` in Astro. npm's only fix downgrades Astro, so they were left in place. Recheck when Astro updates. |
| Git | Local `main` branch, no commits |
| GitHub | `origin` configured locally, remote contents not verified |
| Netlify | Not connected, deployment not configured |

Update this table as setup steps are completed and verified.

## Choices

| Area | Choice | Status |
|---|---|---|
| Framework | Astro | Decided |
| Language | TypeScript | Decided |
| Hosting | Netlify | Decided |
| TypeScript strictness | Astro's `strict` preset | Decided |
| Rendering | Static output | Decided |
| Package manager | npm | Decided |
| Styling | Astro scoped styles with CSS custom properties for tokens | Provisional |
| Content | Markdown or MDX in Astro content collections, no CMS | Provisional |
| Interactivity | Small client scripts, no UI framework unless needed | Provisional |
| Contact form | TBD | TBD |
| Analytics | TBD | TBD |

## Provisional structure

The starter created `public/` (default favicons) and `src/pages/index.astro` (a placeholder page). The other paths don't exist yet.

```text
public/            Static files served as-is
src/
  assets/          Images processed by Astro
  components/      Reusable UI
  content/
    case-studies/
    live-projects/
  layouts/         Page shells
  pages/           Routes, pending the final page breakdown
  styles/          Tokens and global styles
```

Case Studies and Live Projects stay separate because they are distinct sections. Their fields will be defined once the content format is approved and real content is available.

## Principles

- Ship as little client-side JavaScript as the design allows.
- Add a dependency only when it has a clear need and the user approves.
- Keep secrets in untracked environment files and in Netlify's settings, never in the repository.
