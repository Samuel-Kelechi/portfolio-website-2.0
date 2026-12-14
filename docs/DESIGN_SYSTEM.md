# Design System

This document owns design decisions for Portfolio 2.0. Status labels are defined in [PROJECT_BRIEF.md](PROJECT_BRIEF.md). The source evidence for every reference value is in [DESIGN_REFERENCE.md](DESIGN_REFERENCE.md).

This is the system for the portfolio site itself. It is unrelated to the Polaris Design System case study.

## Direction

**Decided by the user (2026-12-11):** closely reproduce ArtCraft's typography, colors, spacing, borders, layout language, and motion for this portfolio. Replace ArtCraft's product content and brand assets with the user's own.

**Still excluded:**
- ArtCraft's name, logo, copy, imagery, product assets, and font files.
- Copying ArtCraft's source code. The values below are reimplemented in this project.

Final values below come from the downloaded site code (see [DESIGN_REFERENCE.md](DESIGN_REFERENCE.md)). Anything not verified there is marked **Unverified** or **TBD**.

## Color

**Themes:** both light and dark.
- The theme follows the system setting by default.
- A toggle overrides it and saves the choice.
- The theme is applied before the page renders.
- Theme changes transition the color tokens over `.4s`.

| Role | Token | Light | Dark |
|---|---|---|---|
| Background | `--bg` | `#f2f1ee` | `#121316` |
| Raised surface | `--bg-raised` | `#faf9f7` | `#101014` |
| Sunken surface | `--bg-sunken` | `#e9e8e4` | `#060607` |
| Text | `--ink` | `#101014` | `#f2f1ee` |
| Strong text | `--ink-strong` | `#000` | `#fff` |
| Muted text | `--muted` | `#1010149e` | `#f2f1ee99` |
| Faint text | `--faint` | `#1010146b` | `#f2f1ee61` |
| Border | `--line` | `#10101429` | `#f2f1ee26` |
| Strong border | `--line-strong` | `#10101466` | `#f2f1ee66` |
| Accent | `--accent` | `#2d81ff` | `#2d81ff` |
| Accent text | `--accent-ink` | `#1659c4` | `#74aaff` |
| Inverted background | `--invert-bg` | `#101014` | `#fff` |
| Inverted text | `--invert-fg` | `#f2f1ee` | `#0b0b0c` |
| Error | `--danger` | `#b3261e` | `#ff6259` |
| Success | `--success` | `#017a54` | `#3fe6ae` |
| Focus indicator | `--focus-color` | `var(--ink)` | `var(--ink)` |

**Principle card colors (this project's choice):** six accent colors for the Principles card titles, number badges, and back-face body text, taken from the reference's lineup palette: the deeper text variants in light mode and the brighter ones in dark mode. Only the colors are borrowed. Each title is at least 5.10:1 on the card surface (`--bg-raised`). The badge number uses `--on-principle` (white in light mode, black in dark mode) and is at least 5.37:1 on its badge.

| Token | Light | Dark | Title on `--bg-raised` (light / dark) | Badge number (light / dark) |
|---|---|---|---|---|
| `--principle-blue` | `#1a5bc4` | `#7fb0ff` | 5.98 / 8.64 | 6.29 / 9.56 |
| `--principle-coral` | `#b83a24` | `#ff8a70` | 5.44 / 8.25 | 5.72 / 9.12 |
| `--principle-violet` | `#6a3fd6` | `#b69cff` | 6.06 / 8.31 | 6.37 / 9.19 |
| `--principle-amber` | `#8a5800` | `#ffc14d` | 5.74 / 11.74 | 6.04 / 12.99 |
| `--principle-magenta` | `#b0206c` | `#ff7ab8` | 6.10 / 7.89 | 6.42 / 8.73 |
| `--principle-mint` | `#017a54` | `#3fe6ae` | 5.10 / 11.88 | 5.37 / 13.14 |
| `--on-principle` | `#fff` | `#000` | | |

Browser `theme-color`: `#f2f1ee` in light mode and `#0b0b0c` in dark mode.

**Focus indicator (provisional, not from the reference):** a 2px solid outline in `--ink`, offset 2px, on `:focus-visible`. The reference's focus styles were not inspected.

**Contrast, calculated against `--bg`:**

| Token | Light | Dark | Notes |
|---|---|---|---|
| `--ink` | 16.81 | 16.45 | |
| `--muted` | 5.10 | 6.46 | |
| `--accent-ink` | 5.70 | 7.91 | |
| `--danger` | 5.79 | 6.32 | |
| `--success` | 4.75 | 11.62 | This project's choice, the principle mint; 5.10 / 11.88 on `--bg-raised` |
| `--accent` | 3.26 | 5.04 | Below 4.5:1 in light mode, so don't use it for body text there |
| `--faint` | 2.73 | 3.31 | Below 4.5:1 in both themes, so limit it to non-essential or decorative text |

How to handle these against the WCAG target below: TBD.

## Typography

| Role | Font | Settings |
|---|---|---|
| Display and headings | Archivo (variable) | `.font-display` uses weight 620 and width 118%. **Unverified:** the reference headings also set weight 500, and which weight renders is unknown. |
| Body | Inter (variable) | Weight range 100–900 |
| Labels and metadata | Geist Mono (variable) | Uppercase, `.6875rem`, weight 500, letter spacing `.15em` |
| Occasional accent | Instrument Serif | Weight 400, regular and italic |

Each font uses a size-adjusted fallback font in the reference. Fallback metrics for this project: TBD.

**Font sourcing:** never copy ArtCraft's font files. Each font must come from its official source, with its license verified, before it's added.

### Font sources and licenses

Downloaded and checked on 2026-12-11. All four are licensed under the SIL Open Font License 1.1, with no Reserved Font Names declared. Each license file is served next to its font in `public/fonts/`.

| Font | Official source | File in `public/fonts/` | License evidence |
|---|---|---|---|
| Archivo | github.com/Omnibus-Type/Archivo, commit `211127690e8f`, `fonts/variable/Archivo[wdth,wght].ttf` | `archivo/Archivo-Variable.ttf` | `OFL.txt`: "Copyright 2020 The Archivo Project Authors", OFL 1.1 |
| Inter | github.com/rsms/inter, release v4.1, `Inter-4.1.zip` → `web/InterVariable.woff2` | `inter/InterVariable.woff2` | `LICENSE.txt` (saved as `OFL.txt`): "Copyright (c) 2016 The Inter Project Authors", OFL 1.1 |
| Geist Mono | github.com/vercel/geist-font, release v1.10.0, `geist-font-v1.10.0.zip` → `GeistMono/webfonts/GeistMono[wght].woff2` | `geist-mono/GeistMono-Variable.woff2` | `OFL.txt`: "Copyright 2026 The Geist Project Authors", OFL 1.1 |
| Instrument Serif | github.com/Instrument/instrument-serif, commit `65c0ef225f38`, `fonts/webfonts/` | `instrument-serif/InstrumentSerif-Regular.woff2`, `InstrumentSerif-Italic.woff2` | `OFL.txt`: "Copyright 2022 The Instrument Serif Project Authors", OFL 1.1 |

The Google Fonts repository (github.com/google/fonts, `ofl/`) also lists all four as OFL, with the same copyright holders.

**Variable axes:** Archivo's were read from the file: weight 100–900, width 62–125. The Inter and Geist Mono weight ranges (100–900) come from each family's Google Fonts metadata, not from the specific files.

**Follow-up:** Archivo is served as a 658 KB TTF, because the official repository publishes its variable font only as TTF. Converting it to WOFF2 would need a font tool, which isn't installed.

**Type scale:**

| Step | Size | Line height |
|---|---|---|
| xs | `.75rem` | `1rem` |
| sm | `.875rem` | `1.25rem` |
| base | `1rem` | `1.5rem` |
| lg | `1.125rem` | `1.75rem` |
| xl | `1.25rem` | `1.75rem` |
| 2xl | `1.5rem` | `2rem` |
| 3xl | `1.875rem` | `2.25rem` |
| 4xl | `2.25rem` | `2.5rem` |
| 5xl | `3rem` | `1` |
| 6xl | `3.75rem` | `1` |
| 7xl | `4.5rem` | `1` |

**Headings:** the reference pairs line height and letter spacing in three display presets:

| Preset | Line height | Letter spacing | Reference sizes |
|---|---|---|---|
| 1 | `1.05` | `-0.03em` | 3xl, then 4xl from `40rem` |
| 2 | `1.02` | `-0.035em` | 4xl, 5xl from `40rem`, 6xl from `48rem` |
| 3 | `0.98` | `-0.04em` | 5xl, 6xl from `40rem`, 7xl from `48rem` |

How the presets map to this site's heading levels: TBD.

## Layout

| Item | Value |
|---|---|
| Spacing base | 4px (`.25rem`) |
| Content width | 1280px maximum |
| Side padding | `1.5rem`, then `2.5rem` from `48rem` |
| Block padding | `3.5rem`, then `5rem` from `48rem`, as used on two homepage blocks. **Unverified** as a general section rule. |
| Breakpoints | `40rem`, `48rem`, `64rem`, `80rem`, `96rem` |
| Top bar height | 48px (`3rem`) |
| Borders | 1px `--line`, with `--line-strong` used sparingly |
| Corners | Square. The reference stylesheet also defines a fully rounded style, but no homepage element uses it. |
| Shadows | None |

**Unverified:** how layouts look and reflow at each breakpoint, including on mobile.

## Components

The visual language follows the reference. Which components exist depends on the final page breakdown, which is TBD.

| Component | Reference behavior to reproduce |
|---|---|
| Top navigation | Sticky, 48px tall, bottom border, background at 95% opacity with a small blur. Label-style items that invert colors on hover. **This site's current page:** a 2px underline in `--ink`, offset `0.45em` below the text, with no fill. This replaces the reference's inverted fill at the user's request (2026-12-12). **This site's link layout:** Home, Work, Get to know me, and Resume form one group with no borders between the items. A single vertical divider follows the group, then "The Playground".<br>**Dropdowns:** Work is a button that opens Case studies and Live projects. Get to know me looks like one item, matching Work: a single chip with the same spacing, a 6px gap from label to chevron, and one inverted hover and open state. Inside the chip, the label is a link to `#about` and the chevron is a separate button labeled "Get to know me sections", which opens Background, Approach, Principles, and Away from career. Each part keeps its own focus ring. Both panels attach directly below the bar, aligned to their item. Both dropdowns share one behavior: they open on click, on mouse hover, or with the Down arrow, which also focuses the first item. Up and Down arrows move between items, and Escape closes the menu and returns focus to its button.<br>**Section links:** the Work and Get to know me links, and their submenu items, scroll smoothly to their homepage sections (instant with reduced motion). From another page, they load the homepage and then scroll. Targets keep clear of the sticky header with `scroll-margin-top`.<br>**Resume** links to `/resume/` and shows the current-page underline there.<br>**Mobile menu:** lists the same links in the same order, with each dropdown's items indented below their parent.<br>**Fitting the bar:** the name and navigation never shrink, so the clock gives way first. From `64rem` to `80rem`, navigation items use `6px` side padding instead of `10px`. Below `24rem`, the icon buttons are `40px` wide, the logo cell's side padding is `12px`, and the clock's is `4px`. Measured in headless Chrome: nothing overlaps from 320px up. |
| Header clock | A live clock immediately left of the theme toggle, in its own bordered cell: "Lagos, Nigeria — 14:32" in label styling. The place is `--muted` and the time `--ink`, so it works in both themes.<br>**Time:** always Lagos time, from the fixed IANA timezone `Africa/Lagos` with `Intl.DateTimeFormat`, as 24-hour `HH:MM`. It never uses the visitor's device timezone or asks for location access. It updates just after each minute boundary and immediately when the tab becomes visible again, since background tabs delay timers. Before the script runs, the time shows `--:--`.<br>**Accessibility:** it reads as "Local time in Lagos, Nigeria: 14:32", using visually hidden text, and the time is a `<time>` element. It isn't a live region, so updates aren't announced.<br>**Responsive:** one line from `40rem` to `64rem` and from `80rem`. From `64rem` to `80rem`, where the desktop navigation shares the bar, it stacks the place over the time. Below `40rem` it stacks at `10px` with tighter letter spacing, and the place can wrap after the comma. It's the only item in the bar that shrinks. At 320px it wraps to "Lagos," / "Nigeria" / time beside the name. |
| Mobile menu | Below `64rem`, a button opens a scrollable panel. **Unverified:** its rendered layout. |
| Scroll progress | A ruler rail on the right edge: 60px wide, a tick every 1%, a label every 5%, section headings, and rolling digits. **Unverified:** when it is active, and whether it is the "chapter navigation" seen in the browser. |
| Label | `.hud-label`, described under Typography |
| Button | Geist Mono, bold (700), uppercase, `11px`, letter spacing `.12em`, square corners, `3rem` tall, `1.5rem` side padding. **Primary:** inverted colors, fading to 80% opacity on hover over `.15s`. **Secondary:** `--line-strong` border on `--bg`; on hover it inverts and the border turns transparent. In the top bar, the button fills the bar's height, with `1.25rem` side padding and a left border.<br>**Icons:** an optional decorative icon (`icon` prop on `Button.astro`) sits before the label: a `16px` stroked inline SVG in the text color, `8px` from the label (the button's gap), vertically centered, and hidden from screen readers so the label stays the accessible name. `chat`, a rounded speech bubble, is on every "Let's talk" button (header bar, mobile menu, hero). `grid`, an outlined 2×2 grid like the reference's "Explore" button, is on "Explore my work". Both are this project's own drawings. Other buttons have no icon.<br>**Element:** with `href`, `Button.astro` renders a link; without one, a `<button>` (`type` defaults to `button`) that looks the same. **Disabled** (buttons only): `--bg-sunken` fill, standard `1px` border, `--muted` text, a not-allowed cursor, and no hover change. |
| Contact modal | `ContactModal.astro`, rendered once per page from `Header.astro`. Every "Let's talk" button (header bar, mobile menu, hero) is a `<button>` with `data-contact-open` and `aria-haspopup="dialog"` that opens it; none navigates to `#contact`.<br>**Layout:** a native modal `<dialog>`, centered by the browser, up to `36rem` wide with a gutter on each side, and scrolling inside itself if the screen is short. It's `--bg-raised` with the standard `1px` border, square corners, and a soft shadow. The page behind is dimmed (black at 45%) and blurred (`--blur-sm`), and doesn't scroll (`overflow: hidden` on `html` while open, with a stable scrollbar gutter). A top bar holds the title "Let's talk" (display font, `text-2xl`, `text-3xl` from `48rem`, weight 500) and a `40px` close button (×, labeled "Close", inverting on hover), above a `1px` divider. The form below has `24px` padding (`32px` from `48rem`) and `24px` between fields.<br>**Fields:** Name/Company (text input), Your email (`type="email"`, `autocomplete="email"`), and What service(s) do you need? (a five-row textarea, vertically resizable), all required, with visible `<label>`s in `text-sm` weight 500 `--ink`. Placeholders are `--muted`. Fields are `--bg-sunken` with a `--line-strong` border; when focused they rise to `--bg` with an `--ink` border, a soft shadow, and the standard focus ring. Directly below the textarea, `8px` down, a note reads "I’ll get back to you within 48 hrs." in the shared label style (`.label`, as in the navigation and section bars: Geist Mono, `11px`, weight 500, `.15em` letter spacing, uppercase), in `--muted`.<br>**Buttons:** side by side at the bottom right, vertically centered: "Email me directly" (secondary), the word "or" in the same label style as the note, then "Send" (primary), `12px` apart. Below `40rem` they stack full width in the same order, with "or" centered. Send stays disabled until all three fields contain non-whitespace text and the browser's email validation accepts the email.<br>**Email validation:** when the visitor leaves the email field with an invalid address, its border turns `--danger`, it gets `aria-invalid="true"`, and "Enter a valid email address, like name@example.com." appears below it in `text-sm` `--danger`. The message is linked with `aria-describedby` and sits in a polite live region, so it's announced. It clears as soon as the address becomes valid or empty. There are no alerts.<br>**Behavior:** opening focuses the Name/Company field. The close button, Escape, or a click on the backdrop closes it, and focus returns to the button that opened it. Escape doesn't also close the mobile menu underneath. **Actions:** "Email me directly" is a `mailto:` link to the contact address with the subject "Portfolio inquiry" and no body, always enabled. Send submits through Netlify Forms (see [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md)). While it sends, Send is disabled. Then a message appears below the buttons, right-aligned, in `text-sm`, in a polite status region: "Thanks! Your message has been sent." in `--success` (the form is cleared), or "Your message couldn’t be sent. Please try again, or use Email me directly." in `--danger` (everything typed is kept). The message clears after 30 seconds, or sooner when the visitor edits a field or reopens the modal. |
| Logo cell | Right border, `1rem` side padding (`1.25rem` from `40rem`), fades to 70% opacity on hover. **This site:** the wordmark "Samuel Kelechi" in Archivo display styling, at `text-lg` with letter spacing `-0.03em`, in `--ink-strong`. Its accessible name is "Samuel Kelechi, home". |
| Tick mark | An 11px crosshair in `--line-strong` |
| Hero | Text-based hero built with the user's copy. Reference values used: full viewport height minus the bar, padding `9rem` (`2.5rem` from `48rem`), centered content. In the headline, "Designing" and "Building" are in `--accent`, which meets the 3:1 large-text minimum at this size; the other words keep the heading color. The supporting text is `text-lg`, line height `1.625`, in `--muted`. The reference shows its small meta line in `--faint`; this site uses `--muted` for contrast. **This site's meta line** is a rotating insight in `HeroInsight.astro`, in the same position and label style. It alternates a "Did you know?" fact with a short attributed quote and changes every 25 seconds. The timer pauses while the block is hovered or has keyboard focus (it's a single tab stop, labeled "Rotating insight"), and resumes with the time that was left when the pointer or focus leaves. The text is `--muted`; the "Did you know?" kicker and the speaker's name are `--ink`. All entries share one grid cell, so the block keeps the height of the tallest one and the hero doesn't shift. A visually hidden polite live region announces each change, but not the first entry on page load. The change is a `0.5s` crossfade, which is removed when reduced motion is on. There is no separate pause button. Content and sources: see [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md). Animated backdrop: TBD, in a separate step. The reference hero is a WebGL spiral of cards. |
| Project strip | **Temporary placeholder cards.** One full-width film-strip band below the hero content, separated from it by `3.5rem` (`5rem` from `48rem`).<br>The band has top and bottom borders, sprocket-like edge marks in `--line`, a `--bg-sunken` background, and a restrained static fade, `3rem` wide, at the left and right edges.<br>Cards are `7rem` wide and about `6.4rem` tall: about half their earlier `12rem` × `11.5rem` size. Each is an image-only bordered frame with no visible text. A 16:15 `--bg-raised` area fills the height the earlier mark and caption took, so the card size is unchanged. In it sits a placeholder project icon: a rounded square, 56% of the frame width, with a `--line-strong` border (dashed for live projects) and an abstract CSS mark. The eight icons follow the eight placeholder projects in `src/data/projects.ts`. Each icon is `role="img"` with a label such as "Project 01, case study: placeholder icon".<br>**Motion:** the cards drift left to right in a continuous, linear loop, one strip width every `60s`. Each card sits centered in an equal slot, one strip width divided by the card count, so the gaps stay even, including across the loop's join. If the cards need more room than the strip has, each slot keeps a minimum `1rem` gap and the loop is longer than the strip. A second copy of the cards, hidden from screen readers with `aria-hidden`, makes the loop seamless; the strip clips it, so the page never scrolls sideways. The movement pauses while the strip is hovered or has keyboard focus, and resumes when the pointer or focus leaves. Pure CSS, with no JavaScript or animation packages.<br>**Reduced motion:** the copy is hidden and the strip is static. Cards are spread across the full strip, with the first and last cards at the inner edges (`3rem` in, where the fade ends) and the remaining space shared evenly between them. The minimum gap is `1rem`; below that, the cards scroll horizontally within the strip, not the page.<br>These sizes are this project's choices, not reference values. |
| Homepage section order | Hero (with the project strip), then the My Works introduction, the lineup, and Get to know me. Each section starts with a full-width top border and sits in a `1280px` column with side borders. The last section closes the column with a bottom border. |
| My Works introduction | `WorksIntro.astro`, `#work`, the target of the hero's "Explore my work" button. A framed block in the reference's introduction style: the heading "My Works", then the body copy "A lineup of products I’ve designed with teams, alongside case studies still in development." in `text-lg` `--muted` at line height `1.625`, `1.5rem` below the heading, up to `36rem` wide. Padding is `3.5rem` × `1.5rem` (`5rem` × `2.5rem` from `48rem`). The heading uses display preset 2 at weight 500: `text-4xl`, `text-5xl` from `40rem`, `text-6xl` from `48rem`. |
| Lineup | The homepage project section, after the My Works introduction, in `Lineup.astro`. Layout follows the reference's lineup section, built with this project's tokens.<br>**Frame:** a top border across the page, then a content column `1280px` wide with side borders.<br>**Section bar:** label text, "01 / The lineup" on the left and "Pick a project to explore" on the right. It sticks below the header with a 60% background and a blur, and is padded `0.75rem` × `1.5rem` (`2.5rem` from `48rem`). The number uses `--ink` and the rest `--muted`; the reference's `--faint` fails contrast at label size.<br>**Grid:** two groups, case studies then live projects, separated by a border. Each group's grid draws its card borders with 1px gaps over `--line`. It has one column, two from `40rem`, and four from `64rem`. Anchors land below the sticky bar.<br>**Card:** a header row with the number in an inverted badge and the type label; a 16:10 image area in `--bg-sunken` with CSS hatching and an "Image placeholder" label; a `72px` rounded-square logo placeholder (`1rem` radius, a project choice) overlapping the image by half; the name in display type at `text-3xl`, weight 500, letter spacing `-0.03em`; a `--muted` description at line height `1.625`; tags in `10px` uppercase mono with a border and a sunken background; and an Explore link at the bottom. The Explore link covers the whole card, so the card is one click target. Card body padding is `1.5rem` (`2rem` from `48rem`).<br>**Hover** (hover-capable pointers only): a 2px `--accent` bar draws across the top, the image area scales to 1.03, the logo lifts 4px, and the link turns `--ink`. These are short transitions, reduced by the global reduced-motion rule.<br>**Content:** placeholder data in `src/data/projects.ts`; see [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md). |
| Get to know me | `About.astro`, `#about`, in four anchored parts:<br>**`#background`:** the heading "Get to know me" in the same style as My Works, then the user's one-line introduction in the My Works body style (`text-lg` `--muted`, line height `1.625`, up to `36rem` wide). Below that, a bordered block opens with the section bar "02 / Background", with the hint "All of me" at the right, like the lineup below My Works. It holds the user's background copy (four paragraphs in the same body style, `24px` apart, up to `40rem` wide) and their portrait. From `64rem` the two sit side by side, text on the left and portrait on the right, in `7fr`/`5fr` columns with a `48px` gap, aligned to the top. Below `64rem` the portrait stacks under the text, `40px` below it. The portrait is shown whole at its natural ratio (no cropping), up to `28rem` wide, with the standard `1px` border.<br>**`#approach`:** the section bar "03 / Approach" with the hint "My product cycle", then the five-step cycle (content in [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md)) as an ordered list of cards, following the layout of the reference's Principles cards. The grid is one column, two from `40rem`, and three from `64rem`; the last row isn't centered, so with three columns the last two cards sit left and the sixth slot stays empty and unbordered. Each card is a cell on `--bg` with `1px` right and bottom borders (none at the frame edge). The grid overlaps the next part's top border so lines never double. Padding is `24px`, or `32px` from `48rem`. The top row has a `40px` outlined box at the left holding a `20px` icon in `--accent-ink`, the same blue as the reference's Principles icons, and the step number ("01" to "05") in label style, `--muted`, at the right. Below it, `24px` down, comes the title (display font, `text-2xl`, weight 500, `--tracking-display-1`) as an `h4`, then the description in body text, `--muted`, line height `1.625`, `8px` below.<br>**Expanding cards:** each card shows the first three lines of its description, the third fading out, and expands to the full copy. Only one card is expanded at a time. With a mouse, hovering a card expands it and collapses any other; leaving the grid collapses it unless it was clicked open. A click, a tap, or Enter or Space expands a card and keeps it open, closing any other. Activating it again, or pressing Escape, collapses it. The title is a `<button>` with `aria-expanded` and `aria-controls` pointing to the description, so the state is announced. Its hit area covers the whole card, and it keeps the standard focus ring. Screen readers always get the full text, since collapsing only clips it visually. Only `max-height` animates (`0.3s`, `--ease-out`), to a height measured by the script, and it's instant with reduced motion. Without JavaScript, the full copy shows. An expanded card makes its whole row taller, so the row's borders stay aligned. The icons are this project's own stroked SVGs (magnifying glass, question mark, compass, code symbol `</>`, sliders). They're hidden from screen readers, as are the numbers, which the ordered list already conveys.<br>**`#principles`:** the section bar "04 / Principles" with the hint "My torch light", then six flip cards (content in [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md)) in an ordered list inside the standard section padding. The grid is one column, two from `40rem`, and three from `64rem`, with `24px` gaps (`32px` from `64rem`). Each card has playing-card proportions (`5:7`), up to `26rem` wide and centered in its column. Both faces are plain theme surfaces (`--bg-raised`, `--ink` text, standard `1px` border) with a very quiet, static texture: the page texture's four marks on its 28px tile, in `--card-texture-color` (`--ink` at 6%, against the page's 10%), drawn behind the content. Each card takes one of the six principle card colors, in order (blue, coral, violet, amber, magenta, mint), for its title and number badge only. Padding is `24px`, or `32px` from `48rem`.<br>**Front:** the title, centered horizontally and vertically, in the card's color (display font, `text-3xl`, weight 500, `--leading-display-1`, `--tracking-display-1`). The number ("01" to "06") sits at the top right in bold label style, in a badge filled with the same color, with `--on-principle` text and `4px`/`8px` padding. "Click to flip the card" is centered at the bottom in label style, `--muted`.<br>**Back:** the same number badge in the same top-right position, then the full body text in body style, centered horizontally and vertically in the space between the badge and the closing line, and center-aligned, in the card's color (the same token as the title, at least 5.10:1 on `--bg-raised`, so AA for body text). Line height is `1.625`, with `text-lg` from `80rem`. At the bottom is a closing line, centered, in Instrument Serif italic, `text-lg`, `--muted`, line height `1.3`. On cards narrower than `22rem` (a container query), the body drops to `text-sm` and the closing line to `text-base`, so everything fits the fixed card shape. The background stays the plain theme surface. Measured in headless Chrome: it fits without clipping from 320px to 1440px.<br>**Flipping:** a click, a tap, Enter, or Space turns the card 180° on its vertical axis (`0.5s`, `--ease-in-out`, `1600px` perspective), and the same again turns it back. Cards flip independently. With reduced motion the flip is instant.<br>**Hover:** on devices that can hover, the card lifts `6px`, gains a soft shadow, and its border darkens to `--line-strong` (so the cue shows in dark mode too), but doesn't flip. Keyboard focus gives the same lift.<br>**Accessibility:** a transparent `<button>` covers the whole card, so its focus ring outlines the card. It's named by the card title (`aria-labelledby`), and `aria-expanded` with `aria-controls` points to the back. The back is hidden from screen readers (`aria-hidden`) until the card is flipped. The number and the "Click to flip" text are hidden from screen readers, since the list and the button state convey them.<br>**`#away-from-career`:** a bordered block with the section bar "05 / Away from career", holding a "Placeholder" tag and "Away from career details coming soon."<br>Each part has `scroll-margin-top` equal to the header height. The last parts can't reach the top of the screen at the end of the page, but they land fully visible below the header. |
| Section bar | `SectionBar.astro`, shared by the lineup and Get to know me. It shows a number, a slash, and a title in label styling, with an optional hint on the right, and sticks below the header while its section scrolls. It's the section heading (`h2`) in the lineup, a subsection heading (`h3`) in Get to know me's parts, and plain text where the section has its own heading. |
| Surface texture | A quiet pattern of tiny, slightly elongated marks behind the whole homepage. It's two fixed layers on `<body>` (`::before` and `::after`), enabled with `<BaseLayout textured>`, so it stays behind every section as the page scrolls.<br>The marks are 2.6 × 1px rounded dashes at four angles, repeating on a 28px tile. They're drawn in `--texture-color` (`--ink` at 10%), so they follow the theme.<br>Surfaces with their own background, such as the header and project strip, cover it.<br>**Motion:** each tile's four marks are split two per layer, so the combined size, density, and contrast are unchanged. One layer drifts clockwise and the other counterclockwise, each around a 12px circle once every `14s` (`--texture-orbit-duration`), about 5.4px per second. Only `transform` is animated, which keeps it cheap on narrow screens. The layers extend 16px past the viewport so their edges never show. They ignore the pointer and don't affect scrolling.<br>**Reduced motion:** both layers stay static. These values are this project's choices, not reference values. |
| Case study card | Layout TBD |
| Live project card | Layout TBD. Shows whether the work is personal or client. |

**Unverified:** hover visuals beyond the CSS rules, and focus styles.

## Motion

| Behavior | Value |
|---|---|
| Default transition | `.15s cubic-bezier(.4,0,.2,1)` |
| Color inversion on hover | `.12s linear` |
| Other durations in the reference | `.2s`, `.3s`, `.5s` |
| Single-element reveal | From 28px lower with an 8px blur, over `0.9s` with `power3.out` easing. Starts when the element's top is 85% down the viewport and plays once. |
| Section reveal | Starts when the section's top is 88% down the viewport. The rule draws in over `0.7s`, the eyebrow label follows at `0.15s`, then ticks scale in at `0.35s`, taking `0.35s` each with a `0.06s` stagger. |
| Loading intro | The reference sequence starts the logotype at `0.35s`, navigation at `0.7s`, cards at `1s`, and copy at `1.05s`. This site's intro content: TBD. |
| Smooth scrolling | Reference uses Lenis with `lerp: .12` |

**Rules:**
- Respect `prefers-reduced-motion`. Cut transitions and animations to `.01ms`, and skip the intro, reveals, and smooth scrolling.
- Apply hover effects only on devices that support hover.
- Keep essential content and links out of canvas-only rendering.
- Pause the hero animation when it is off screen.

**Libraries (open):** the reference uses GSAP with ScrollTrigger, Lenis, and Three.js. None is installed. Each is a new dependency and needs the user's approval. Whether to use them or reimplement the same values with CSS and built-in browser features: TBD.

## Accessibility

Provisional target: WCAG 2.2 AA, including sufficient contrast, visible focus, full keyboard access, semantic headings, and useful alt text. See the contrast notes under Color.
