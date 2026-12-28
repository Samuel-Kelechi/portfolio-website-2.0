# Content Inventory

This document tracks the content the site needs and what has been supplied. Enter confirmed facts only, and leave unknown fields as TBD.

**Entries marked TBD are for planning. Do not publish them or turn them into dummy cards.**

**Temporary exception (user request, 2026-12-12):** the homepage has one placeholder project preview strip below the hero content, in `src/components/ProjectStrip.astro`. It has eight image-only cards with no visible text, one per placeholder project in `src/data/projects.ts`. Each shows the project's logo, or an abstract CSS placeholder icon until it has one, with a screen-reader label such as "Project 01, case study: placeholder icon". Only Project 05 (Bonsai) has a real logo and name so far. Replace it with real project previews, or remove it, before launch. Until then, decide before pushing whether they may appear on the private Netlify site.

**Temporary exception (user request, 2026-12-12):** the homepage lineup has eight placeholder cards from `src/data/projects.ts`:
- **Cards 01–04:** labeled "Case study", grouped as `#case-studies`.
- **Cards 05–08:** labeled "Live project", grouped as `#live-projects`.

Except for Project 05 (below), each card has a placeholder name ("Project 01" and so on), the description "Details coming soon.", the tags "Placeholder", "TBD", and "Coming soon", and CSS-drawn image and logo placeholders.

Each card's Explore link opens a placeholder page at `/projects/project-01` to `/projects/project-08`. All eight pages share one layout (2026-12-19) and, except for Project 05 (below), show only placeholders: the name and description above, a logo placeholder, "TBD" for every information field, one framed image placeholder headed "Placeholder image heading" and captioned "Caption coming soon.", and information columns and summary paragraphs that start with "Placeholder". They're marked `noindex`.

**Project 05, Bonsai (supplied 2026-12-20):**
- **Name and description:** "Bonsai", "A unified platform for service businesses".
- **Logo:** `public/images/projects/project-05/bonsai-logo.png`, the user's unmodified 128 × 128 transparent PNG, used in both themes.
- **Information row:** Role: Designer, one of the team; Team: 6 designers, 4 developers; Scope: Businesses; Platforms: Web; Years: 2024.
- **Card tags:** In use, Web, 2024.
- **Card image:** the new homepage screenshot, `01-new.png` (below).
- **Live link:** "Visit: hellobonsai.com", to `https://hellobonsai.com`.
- **Accent:** `#22ad01`, the logo's green, with `#062b00` on top of it (5.2:1). Text uses `#146b00` in light mode (5.5:1 or more) and `#2fc70a` in dark mode (8.2:1 or more).
- **Information columns (figures and sources supplied by the user):** 5000+, Agencies and consultancies, Source: Bonsai database; 4.5 / 5, Ratings on G2 and Capterra, Source: Crunchbase; 406,900+, Monthly web visits, Source: Crunchbase. No source URLs supplied.
- **Image 01, Old / New comparison:** `01-old.png` (1920 × 1200) and `01-new.png` (2942 × 2014) in `public/images/projects/project-05/`, the user's unmodified screenshots of the old and new Bonsai homepage. The alt texts describe what each shows.
- **Summary:** the four paragraphs supplied by the user, in `summary` in `src/data/projects.ts`.

Its URL stays `/projects/project-05`. Its image heading and caption are still placeholders, so `isPlaceholder` stays `true`.

**Replacing a project's placeholders:** edit its entry in `src/data/projects.ts`; no component changes are needed.

| Field | Content | Status, all except Project 05 |
|---|---|---|
| `logo` | Logo file, with an optional dark-theme version | TBD |
| `name` | Project name | TBD |
| `description` | What the product is. Also shown on the homepage card | TBD |
| `cardImage` | Optional image for the homepage card, shown at 16:10 from its top edge | TBD |
| `role`, `team`, `scope`, `platforms`, `years` | The information row | TBD |
| `liveUrl` | Address of the live product, live projects (05–08) only. Opens in a new tab; until supplied, the page shows "Live product link coming soon" without a link | TBD |
| `liveLabel` | Optional text for the live link; otherwise it reads "View live product" | TBD |
| `accent` | Optional project colors for light and dark mode, each with `fill` (card hover line, and behind the number and logo), `onFill` (the number and logo on it), and `text` (card tags and the live link on hover). Without it, the site's colors are used. The card redraws the logo's shape in `onFill`, so the logo file needs a transparent background | TBD |
| `images` | Ordered list of screenshots, about eight to ten at most. Each has `src` (ideally at least 2400px wide), `alt` (description for screen readers), an optional `note` (text above the image), `heading` (a short title), and `caption` (below the heading: what it shows or what problem it solves). Numbers come from the order. For an Old / New comparison, `comparison` replaces `src` and `alt`, with an `old` and a `new` version that each have their own; the pair shares the heading and caption | TBD: one placeholder each |
| `highlights` | The three information columns, left to right. Each has a `heading`, `text` (a sentence or two), and a short `label` | TBD: marked placeholders |
| `summary` | One paragraph per entry under "To cut the long story short": `problem`, `whatWeBuilt`, `myPart`, `result`. The lead line and the four headings are the user's wording (2026-12-19) and fixed in the layout | TBD: marked placeholders |

Put files in `public/images/projects/<slug>/`. When an entry is fully confirmed, set `isPlaceholder` to `false`, which removes "(placeholder)" from the page title and lets search engines index the page.

Apart from the Bonsai details above, none of this content is real, so replace each entry with confirmed content, or remove it, before launch. The same pushing decision applies.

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
| Tools | Introduction supplied (2026-12-16): the heading "The things I tinker with" and its body copy (replaced by the user 2026-12-20), verbatim, in `src/components/Tools.astro` (`#tools`). The nine tools (2026-12-16) are listed under [Tools](#tools). |
| Contact details and social links | Contact email supplied (2026-12-14): `samuelkelechinwankwo@gmail.com`, used by the contact modal's "Email me directly" link and the footer email, which share one link with the subject "Portfolio inquiry" (`CONTACT_EMAIL` and `CONTACT_MAILTO` in `src/data/contact.ts`). Footer supporting line (2026-12-17): "Product Designer and Developer". Social links: LinkedIn, GitHub, Instagram, X, Substack and Facebook profile URLs are TBD. The footer shows the icons without links until they're supplied; add them as `href` in `socialProfiles` in `src/data/contact.ts`. Icon sources, all official (2026-12-17), in `public/images/social/` unless noted: LinkedIn, the unmodified black and white [in] logos from [LinkedIn's brand site](https://brand.linkedin.com/in-logo), whose rules allow them in a row of social icons; GitHub, the files in `public/images/tools/`; Instagram, the unmodified black and white glyphs from [Meta's Instagram brand pack](https://about.meta.com/brand/resources/instagram/instagram-brand/); X, the logo path from x.com's own page, as black and white SVGs (X's brand toolkit page blocks automated downloads); Facebook, the secondary (white) logo from [Meta's Facebook brand pack](https://about.meta.com/brand/resources/facebook/logo/), resized to 120px as `facebook.png`, which the footer shows black or white like the other icons (2026-12-17); Substack, the "Download logo" file from [Substack's brand page](https://substack.com/brand), cropped to the mark's edges and resized; the footer shows it black or white, like the other icons (2026-12-17). Footer bottom bar (2026-12-17): "© 2026 samuelkelechi" and "Anything is possible." |
| CV ("My CV" on the site, 2026-12-21) | Partly supplied (2026-12-21), in `src/pages/resume.astro` at `/resume/` (URL unchanged): name "Samuel Kelechi", role "Product Designer & Developer", the Summary paragraph verbatim, location "Lagos, Nigeria", and the contact email (the shared `CONTACT_MAILTO` link). Also supplied (2026-12-21): the website `samuel-kelechi.netlify.app` (links to `https://samuel-kelechi.netlify.app`), "5 years in product design (since 2021)", "Consumer fintech, health-tech, ed-tech, B2B, SaaS and other business models", Skills (one Design group of 16), and Tools in five groups (Design, Build with AI, Code, Data & Hosting, Team work). Experience (2026-12-22): five roles in the order supplied, all verbatim: "Product Designer | Freelance, Remote" (January 2024 - Present, five bullets); "Product Designer/Finance Officer | Renmoney MFB, Ikoyi, Lagos" (April - December 2023, four); "Legal Associate | Tsumba & Tsumba LP, Ikoyi, Lagos" (January - March 2023, three); "Business Analyst & Researcher | Silknotton Ltd, Remote" (January 2022 - December 2024, three); "Jnr. Product Designer | PayFlux Technologies, Remote" (November 2021 - August 2022, four). Education (2026-12-22): four entries in the order supplied, verbatim: Nigerian Law School, Port -Harcourt, Nigeria, (B.L) Law, February 2024 - November 2024, (Second-Class Upper); University of Calabar, Calabar, Nigeria, (LL.B) Law, September 2017 - January 2023, (Second-Class Upper); Google Product Design (UI/UX), Remote, Google Certified, September 2021 - January 2022; Beryl Comprehensive College, Port -Harcourt, Nigeria, SSCE, September 2009 - June 2015. Languages (2026-12-21): English, Native & very fluent; Igbo, Native & very fluent; Dutch, Writing, reading & basic speaking. The contact rows, experience, skills, tools, languages, and education are listed in `src/data/cv.ts`. LinkedIn: shown as plain text until the profile URL is supplied; it reads the LinkedIn entry in `src/data/contact.ts`, shared with the footer. Other sections: TBD. Intro (2026-12-22), below the heading, verbatim: "Yes, I have a CV too. Apparently, building cool things isn't enough. You need documentation." PDF (2026-12-22): "Download PDF" downloads `Samuel-Kelechi-CV.pdf`, printed from the page itself, so it carries the same content (see `docs/TECHNICAL_ARCHITECTURE.md`, CV PDF). The page stays `noindex` until the CV is complete. |
| Portrait, logo, or other identity assets | Portrait supplied (2026-12-13): `public/images/samuel-kelechi-portrait.jpeg`, a 944 × 1035 copy of the user's photo, shown uncropped in the Background part with the alt text "Portrait of Samuel Kelechi." Logo and other identity assets: TBD. |
| Hero insights | 11 facts and 9 quotes in `src/data/insights.ts`, each with its source URL, checked on 2026-12-12. Sources aren't shown on the page. Add only entries checked against a source, and keep quotes verbatim. These replace the earlier line "Take your time and explore". |
| The Playground | Built 2026-12-23 at `/playground/` (header, mobile menu, and footer link there). Games are listed in `src/data/games.ts`; only playable games get a card. The Playground intro is the user's copy (supplied 2026-12-23, replaced 2026-12-27), verbatim in `src/pages/playground/index.astro`. **Easy Teasy** (game 01, `/playground/the-nine/`): title from the user (renamed from "The Nine" on 2026-12-23; the URL keeps the first name so existing links work). The streak rule is the user's (2026-12-28: a wrong answer no longer resets the streak; only losing the last life does), and so is the 20-minute refill time (2026-12-28; it was nine minutes). Easy Teasy's card summary and facts, its instructions (including the sentence about the 60-second clock, added 2026-12-27, the streak wording, revised 2026-12-28, and the refill sentences, revised the same day), and its in-game messages were written by Claude from the user's rules and can be reworded. Question bank: 60 original brain teasers written by Claude and checked by hand and by build-time validation, 12 in each category (logic, patterns, wordplay, numbers, lateral thinking), in `src/games/the-nine/bank/`. The format allows up to 1,000. **Word Craft** (game 02, `/playground/word-craft/`; built 2026-12-23 as Word Shuffle, renamed 2026-12-26): title, rules, and scoring from the user. The seven numbered rules on its page follow the user's list, with small additions by Claude (three-letter minimum, when the clock starts, what happens when it runs out, points). Its card summary and facts, intro line, and in-game messages were written by Claude and can be reworded. Base words: 85 chosen by Claude, in `src/games/word-craft/bank.ts` (add more there; rules in [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md#word-craft)). Answers are checked against the public-domain ENABLE word list. **Cluez** (game 03, `/playground/cluez/`; built 2026-12-26 as Cluezy and renamed by the user the same day): title, the five numbered rules on its page, the closing line "What do you think it is?", and scoring from the user. Its intro line, card summary and facts, start-panel text, and in-game messages were written by Claude and can be reworded. Results headings (2026-12-26, in `src/games/cluez/messages.ts`): the user's six examples, used verbatim and sorted into groups by result, plus more written by Claude in the same tone. Question bank: 105 original description questions written by Claude from facts that can be checked, 15 in each subject (animals, the human body, space, nature, science, objects, everyday life), each with four options and a short explanation, in `src/games/cluez/bank/` (add more there; format in `src/games/cluez/types.ts`). **X & O** (game 04, `/playground/x-and-o/`; built 2026-12-27): title, rules, scoring (100 points a win), and the X and O colors' role from the user. Its intro line, the five numbered rules on its page, card summary and facts, panel text, and result messages were written by Claude from the user's requirements and can be reworded; the messages are in `src/games/x-and-o/messages.ts`. **Scrabool** (game 05, `/playground/scrabool/`; built 2026-12-28 as Bible Scrabble, renamed Scrabble by the user the same day, when the Bible-only words and verse references were replaced by general English words with definitions, then renamed Scrabool by the user, also that day): title, rules (board, turns, timer, scoring, end of match), the English word rule, showing a definition for each word, the computer's "Thinking…" pause (20–50 seconds, set by the user later on 2026-12-28), the latest-play highlight, showing only the latest play in the side panel, saving and pausing with the Resume game and Start new game choices, and encouraging result messages from the user. The tile distribution and values are the standard SCRABBLE® ones, attributed in `src/games/scrabool/tiles.ts`. The words (ENABLE, public domain) and definitions (Princeton WordNet 3.1, used under its license, with its credit on the page) come from published datasets, not from Claude; sources and counts in `src/games/scrabool/dictionary/README.md`. The page intro, start-screen rules and controls (including the line on the computer's 20 to 50 seconds), card summary and facts, the credit line, the Paused box text, and in-game messages were written by Claude and can be reworded. Result headlines and the line on how the visitor played (2026-12-28, in `src/games/scrabool/messages.ts`) were written by Claude from the user's brief; the rules for choosing them are in [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md#scrabool). **Bible Rebus** (game 06, `/playground/bible-rebus/`; built 2026-12-28): title, the four start-screen rules (the user's wording, with a sentence on Show answer and Skip added to the third by Claude), typed answers with no options, hints, skipping after a hint or Show answer, shuffled runs without repeats, the completion message, and the three example clues (a briefcase for Job, a check mark for Mark, a mountain + SIN + AI for Mount Sinai, with the user's Mount Sinai hint, "Where Moses went to speak with God.") from the user. The other puzzles, every clue composition, the 51 drawings, hints, explanations, accepted alternates, accolades and encouraging messages, the page intro, card summary and facts, and the panel text were written by Claude and can be reworded. They're original: not from any published puzzle collection, and none of the messages is presented as a Bible quotation. Puzzle bank: 79 puzzles (20 books, 19 people, 12 places, 14 events, 14 other subjects) in `src/games/bible-rebus/bank/`, with the messages in `src/games/bible-rebus/messages.ts`; how to add puzzles is in [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md#bible-rebus). |

## Tools

The user's nine tools, in display order. Names, categories, and descriptions are the user's exact copy, supplied 2026-12-16; the descriptions live in `src/data/tools.ts`. Cards show only the logo and name, and the category and description are in each card's popover.

| # | Name | Category | Logo in `public/images/tools/` | Logo source |
|---|---|---|---|---|
| 1 | Figma | Design & Product | `figma.svg` | Asset pack on [Figma's brand page](https://www.figma.com/using-the-figma-brand/) |
| 2 | FigJam | Design & Product | `figjam.svg` | The FigJam icon in the product menu on [figma.com](https://www.figma.com/figjam/). Figma's asset pack has no FigJam logo. |
| 3 | Astro | Development & Engineering | `astro-on-light.svg`, `astro-on-dark.svg` | [Astro press page](https://astro.build/press/) |
| 4 | VS Code | Development & Engineering | `vscode.svg` | [VS Code brand page](https://code.visualstudio.com/brand) |
| 5 | Claude Code | Development & Engineering | `claude.svg` | The Claude symbol from [Anthropic's press kit](https://www.anthropic.com/press-kit). The kit's Claude Code logo is this symbol with the name beside it, with no icon of its own. |
| 6 | Github | Development & Engineering | `github-on-light.svg`, `github-on-dark.svg` | [GitHub brand page](https://brand.github.com/foundations/logo) |
| 7 | Netlify | Development & Engineering | `netlify-on-light.svg`, `netlify-on-dark.svg` | [Netlify brand assets](https://www.netlify.com/about/#brand-assets) |
| 8 | ChatGPT | AI & Automation | `chatgpt-on-light.svg`, `chatgpt-on-dark.svg` | The OpenAI Blossom from [OpenAI's brand page](https://openai.com/brand/). The ChatGPT pack only has the symbol with the name beside it. |
| 9 | n8n | AI & Automation | `n8n.svg` | [n8n brand guidelines](https://guidelines.n8n.design/) |

The logos are trademarks of their owners, used unmodified to identify the tools. Keep them that way: don't recolor, crop, or redraw them. OpenAI's file includes required clear space.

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
