# Technical Architecture

This document owns technical choices. Status labels are defined in [PROJECT_BRIEF.md](PROJECT_BRIEF.md).

## Current state

Last updated 2026-12-11.

| Item | State |
|---|---|
| Astro | Initialized from the official minimal starter (`create-astro` 5.3.3). `package.json` requires `astro ^7.5.0`, and 7.5.0 is installed. |
| TypeScript | `tsconfig.json` extends `astro/tsconfigs/strict` |
| Output | Static: `astro.config.mjs` is empty, and static is Astro's default |
| Dependencies | Installed with npm, with `package-lock.json` present. `astro` is the only direct dependency. |
| Node | `package.json` requires `>=22.23.4`. Node 24.18.1 and npm 11.16.0 were used locally. |
| Local checks | Dev server run, and it served the starter page at `http://localhost:4321`. Production build not yet run locally. |
| Known audit findings | 4 moderate, through `css-what` via `svgo` in Astro. npm's only fix downgrades Astro, so they were left in place. Recheck when Astro updates. |
| Git | `main` branch, first commit `1c7e675` (`chore: initialize Astro portfolio project`) |
| GitHub | `origin` was confirmed empty before the first push. `main` is pushed and tracks `origin/main`. |
| Netlify | Connected to the GitHub repository and deploying from it, as reported by the user on 2026-12-11. Site: `portfolio-website-2-0.netlify.app`. The dashboard shows "Online, privately"; exactly who can access it has not been verified. Build settings have not been verified. There is no `netlify.toml` in the repository. |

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
| Contact form | Netlify Forms, form `portfolio-contact` in `ContactModal.astro` (details below) | Decided |
| Analytics | TBD | TBD |

## Provisional structure

These paths exist so far:
- `public/`: default favicons, `fonts/` with the self-hosted fonts and their licenses, and `images/` with the user's portrait
- `src/pages/design-preview.astro`: a temporary page for reviewing the foundation, marked `noindex`. Remove it before launch.
- `src/layouts/BaseLayout.astro`: the shared page shell. The `textured` option adds the surface texture, and the homepage uses it.
- `src/components/`: `Header.astro` (name wordmark, navigation, Work menu, Lagos clock, theme toggle, mobile menu), `Hero.astro`, `HeroInsight.astro` (the rotating fact or quote below the hero buttons), `Button.astro`, and `ProjectStrip.astro` (temporary placeholder project previews)
- `src/components/ContactModal.astro`: the "Let's talk" contact modal (native `<dialog>`), rendered once from `Header.astro`. Its buttons aren't wired and it sends nothing.
- `src/components/WorksIntro.astro`: the framed "My Works" introduction (`#work`)
- `src/components/Lineup.astro`: the homepage project lineup, with `#case-studies` on its first group of cards and `#live-projects` on its second
- `src/components/About.astro`: the "Get to know me" section (`#about`), with parts `#background`, `#approach`, `#principles`, and `#away-from-career`. Background holds the user's copy and portrait, and Approach holds the product-cycle cards (data in the component's `cycle` array), and Principles holds the flip cards (data in the `principles` array, colors from the `--principle-*` tokens in `tokens.css`). Away from career is a placeholder.
- `src/components/SectionBar.astro`: the shared sticky numbered label bar, such as "01 / The lineup"
- `src/pages/resume.astro`: the `/resume/` page, a `noindex` placeholder until the resume is supplied. It's ready for a PDF (`pdfHref`) or written sections.
- `src/pages/index.astro`: the homepage. Section order: header, hero (with the project strip), My Works introduction, lineup, Get to know me.
- `src/pages/projects/[slug].astro`: the placeholder project-detail template. It builds one page per entry in `src/data/projects.ts`, at `/projects/project-01` to `/projects/project-08`. The pages are marked `noindex`.
- `src/data/projects.ts`: temporary placeholder project data for the lineup and the detail pages
- `src/styles/`: `fonts.css`, `tokens.css`, and `global.css`
- `src/data/insights.ts`: the hero insight facts and quotes, with their sources

The other paths don't exist yet.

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

## Contact form (Netlify Forms)

- `ContactModal.astro` renders one static `<form name="portfolio-contact" method="POST" data-netlify="true" netlify-honeypot="bot-field">` on every page with a header. Netlify detects it in the built HTML at deploy, once form detection is enabled for the site.
- Fields, in order: hidden `form-name` (`portfolio-contact`), hidden `subject` ("New portfolio inquiry", the notification email's subject), `name`, `email`, `services`, then the hidden honeypot `bot-field`. Netlify uses the field named `email` as the notification's Reply-To.
- The browser script posts the form URL-encoded to `/` with `fetch`. Any non-2xx response or network error shows the failure message and keeps the visitor's input. No credentials, API keys, or client-side email services are involved.
- Notification recipient: set in the Netlify dashboard (Forms → Submission notifications), not in the code.
- Local development: `astro dev` answers the POST with 200, so Send shows the success message, but nothing is stored or sent. Real submissions only work on a Netlify deploy.
