# Development Roadmap

**Current phase: 3.** Finish and review each phase before starting the next. Open decisions are tracked in [PROJECT_BRIEF.md](PROJECT_BRIEF.md).

## Phase 1: Documentation and project settings

- [x] Draft `CLAUDE.md` and the project docs
- [x] Set the project's default permission mode to Manual
- [ ] User reviews the docs and corrects anything inaccurate

## Phase 2: Astro initialization (complete)

- [x] Confirm npm as the package manager and check the local Node version
- [x] Preserve `CLAUDE.md`, `docs/`, and `.claude/`: the starter was scaffolded in a temporary folder and copied in without overwriting anything
- [x] Initialize Astro from the minimal starter, with strict TypeScript and static output
- [x] Install dependencies with npm
- [x] Confirm `.gitignore` covers dependencies, build output, and environment files
- [x] Record versions and settings in [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md)

Customize the starter `README.md` for this project later.

## Phase 3: Guided GitHub and Netlify setup

The user wants step-by-step guidance, including actions they take in each dashboard.

- [x] Run the dev server locally
- [ ] Run a production build locally
- [x] Verify that `origin` points to the intended repository and check its contents
- [x] Resolve any existing remote history before pushing (none: the remote was empty)
- [x] Review, commit, and push the initial project
- [x] Connect the repository to Netlify (reported by the user)
- [x] Deploy from GitHub through Netlify (reported by the user)
- [x] Record the site address: `https://samuel-kelechi.netlify.app` (the deploy of `8092dac` is published)
- [ ] Confirm the build command, publish directory, and Node version
- [ ] Decide who can view the site while it is unfinished
- [ ] Verify the deployed site

## Phase 4: Content and design decisions

This work can begin earlier, alongside setup.

- [ ] Confirm audience, main visitor action, and page breakdown
- [ ] Complete [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md)
- [ ] Finalize [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)
- [ ] Confirm the styling approach and content format
- [ ] Decide on the contact form and analytics

## Phase 5: Build

- [ ] Design tokens, base layout, and navigation
- [ ] Case Studies
- [ ] Live Projects, using confirmed content only
- [ ] Hero and remaining approved pages
- [ ] Responsive behavior and motion

## Phase 6: Review and launch

- [x] Replace or remove the placeholder project strip below the hero (removed 2026-12-30)
- [ ] After January 31, 2027, delete the seasonal snow (`src/components/Snow.astro` and its line in `src/pages/index.astro`); it already stops showing on February 1
- [x] Replace or remove the placeholder lineup cards and pages (Projects 04 and 08 removed, and the rest renumbered 01–06, 2026-12-30)
- [x] Replace the Away from career placeholder (the user's photo gallery, 2026-12-30)
- [ ] Answer each project's open questions, then set `isPlaceholder` to `false`
- [ ] Check content accuracy, links, and permission to show client work
- [ ] Check accessibility, performance, and major browsers
- [ ] Check page metadata and social previews
- [ ] Confirm the domain
- [ ] Get final approval and launch
