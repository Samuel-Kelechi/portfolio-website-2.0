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
| Netlify | Connected to the GitHub repository and deploying from it, as reported by the user on 2026-12-11. Site: `https://samuel-kelechi.netlify.app`, renamed from `portfolio-website-2-0.netlify.app`, which no longer serves the site. The production deploy of `main` at commit `8092dac` is published, as confirmed by the user in the Netlify dashboard on 2026-12-14. The homepage loads there without signing in (HTTP 200, checked 2026-12-14), so the site is publicly reachable. Build settings have not been verified. There is no `netlify.toml` in the repository. |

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
- `src/components/ContactModal.astro`: the "Let's talk" contact modal (native `<dialog>`), rendered once from `Header.astro`. Send submits to Netlify Forms and "Email me directly" is a `mailto:` link (details below).
- `src/components/Footer.astro`: the footer on the homepage and project detail pages, with the name, supporting line, social icons, email, and Navigation and Projects lists
- `src/data/contact.ts`: the contact email, the shared `mailto:` link (`CONTACT_MAILTO`), and the social profiles, used by the contact modal and the footer. Social icons are in `public/images/social/`, except GitHub's, in `public/images/tools/`.
- `src/components/WorksIntro.astro`: the framed "My Works" introduction (`#work`)
- `src/components/SectionRail.astro`: the homepage's fixed right-edge section navigator and scroll ruler: in full on very wide screens, as a compact ruler that opens on hover or focus from 1408px, hidden below that. Its entries (every section and subsection, by element ID: `home`, `work`, `lineup`, `about`, `background-details`, `approach`, `principles`, `away-from-career`, `tools`, `my-tools`) are listed in the component; its links use the header's `data-section-link` handling
- `src/components/Lineup.astro`: the homepage project lineup, with `#case-studies` on its first group of cards and `#live-projects` on its second
- `src/components/About.astro`: the "Get to know me" section (`#about`), with parts `#background`, `#approach`, `#principles`, and `#away-from-career`. Background holds the user's copy and portrait, and Approach holds the product-cycle cards (data in the component's `cycle` array), and Principles holds the flip cards (data in the `principles` array, colors from the `--principle-*` tokens in `tokens.css`). Away from career is a placeholder.
- `src/components/Tools.astro`: the Tools section (`#tools`), with its introduction, the "06 / My tools" bar, and the scrolling strip of compact tool cards, each with a popover anchored to its card
- `src/data/tools.ts`: the tools shown in the strip, one entry each (nine), in display order. Logos are local files in `public/images/tools/`.
- `src/components/SectionBar.astro`: the shared sticky numbered label bar, such as "01 / The lineup"
- `src/data/cv.ts`: the My CV page's contact rows, experience (one entry per role), skills, tool groups, languages, and education (one entry per qualification), in display order
- `src/pages/resume.astro`: the "My CV" page at `/resume/` (the URL keeps its original name): a sticky heading row with "Download PDF", the intro line, then two columns with the name, role, Summary, and Experience, and the contact details, Skills, Tools, Languages, and Education. Its `@media print` rules define the PDF. `noindex` until the CV is complete.
- `scripts/build-cv-pdf.mjs` and `scripts/cv-pdf.hash`: make `public/Samuel-Kelechi-CV.pdf`, the file behind "Download PDF" (details below).
- `src/pages/index.astro`: the homepage. Section order: header, section rail (fixed, from 1408px wide), hero (`#home`, with the project strip), My Works introduction, lineup, Get to know me, Tools, then the footer.
- `src/pages/projects/[slug].astro`: the shared project detail page. It builds one page per entry in `src/data/projects.ts`, at `/projects/project-01` to `/projects/project-08`. The introduction, images, information columns, and summary are built. A page is marked `noindex` while its entry has `isPlaceholder: true`.
- `src/components/ProjectLogo.astro`: a project's logo with its optional dark version, or the "Logo" placeholder. Used by the introduction, and for real logos on the lineup cards and film strip.
- `src/components/ProjectIntro.astro`: the detail page's introduction (logo, name, description, information row, and the live product link for entries of type `live-project`)
- `src/components/ProjectImages.astro`: the detail page's images, one frame per entry in the project's `images` list, and the viewer they share
- `src/components/ProjectImageFrame.astro`: the reusable frame for one image, with optional text above and its number, heading, and caption below
- `src/components/ProjectImageViewer.astro`: the larger viewer (native `<dialog>`) that opens from the frames, one per page, with previous/next controls, a counter, and arrow keys
- `src/components/ProjectImageVersions.astro`: the picture inside the frame and viewer: one image, or an Old / New pair when the entry has `comparison`
- `src/components/ProjectImageToggle.astro`: the Old / New toggle for a comparison, keeping the frame and viewer on the same version
- `src/components/ProjectImagePlaceholder.astro`: the hatched placeholder shown in the frame and viewer when an image has no file yet
- `src/components/ProjectHighlights.astro`: the detail page's three information columns, from the project's `highlights`
- `src/components/ProjectSummary.astro`: the detail page's "To cut the long story short" section. The four headings are fixed here; the paragraphs come from the project's `summary`
- `src/data/projects.ts`: the project data for the lineup, footer, and detail pages, one entry per project (mostly placeholders for now). Fields are documented in the file and in [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md).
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

## CV PDF

- `npm run build` runs `astro build`, then `node scripts/build-cv-pdf.mjs`. No packages are added: the script serves `dist/` on a local port and prints `/resume/` to PDF with an installed Chrome, Chromium, or Edge over the DevTools protocol (Node's built-in `WebSocket`). Set `CHROME_PATH` if the browser isn't found.
- What the PDF shows comes from the page's `@media print` rules: A4, light theme on white, no header, heading row, or intro, the two columns kept, and no role, bullet, chip group, Languages list, or Education entry split across pages. It's printed at 72% scale, with selectable text, links, and a document outline. `tokens.css` applies the dark theme on screen only, so any printed page is light.
- The PDF is committed in `public/`, so hosts without a browser serve the committed copy. `scripts/cv-pdf.hash` is a fingerprint of the files the CV is built from (`resume.astro`, `cv.ts`, `contact.ts`, `BaseLayout.astro`, `src/styles/`, `public/fonts/`, and the script). If it matches, nothing is printed. If not, the PDF is printed again, or, with no browser, the build fails so an outdated PDF isn't deployed (`CV_PDF_ALLOW_STALE=1` lets it through). After editing the CV, run `npm run build` locally and commit the PDF and the hash with the change.
- `npm run cv:pdf` prints it again after a build, whatever the hash.
- Netlify: the build settings haven't been verified (see above). If the build command is `npm run build`, the check runs there; if it's `astro build`, the committed PDF is deployed without the check.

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
